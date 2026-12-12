import { cyclorama, studioSign, floorFinish, wallSpan, wallBottom, wallHeight } from './backdrop.js';
import * as THREE from 'three';
import { studioCamera } from './camera.js';
import { MARK_SIX, letteringSurface } from './lettering.js';
import { BALL_NUMBERS, MAIN_COUNT, ballColor } from './rules.js';
import { ARM_RADIUS, BALL_RADIUS, CHAMBER_RADIUS, FEED_CHANNELS, FEED_MOUTH_Y, FEED_RADIUS, FEED_SHELF_Y,
  FEED_TOP_Y, GUIDE_BASE, GUIDE_RADIUS, POCKET_Y, TRACK_END, TRACK_RADIUS,
  armPoints, railPosition } from './physics.js';

const pigments = { red: '#e00921', blue: '#0075c5', green: '#029045' };
const diskRatio = 0.605;

function ballTexture(number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  context.fillStyle = pigments[ballColor(number)];
  context.fillRect(0, 0, 256, 256);
  const center = canvas.width / 2;
  const diskRadius = center * diskRatio;
  context.beginPath();
  context.arc(center, center, diskRadius, 0, Math.PI * 2);
  context.fillStyle = '#fffbee';
  context.fill();
  context.textAlign = 'center';
  const label = String(number);
  context.font = '900 110px Arial, sans-serif';
  const metrics = context.measureText(label);
  context.fillStyle = '#080b0e';
  context.fillText(label, center, center + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
  if (number === 6 || number === 9) context.fillRect(center - 19, center + 50, 38, 6);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// Project the ink onto each face along its normal so a head-on disk stays circular on the sphere.
function numberedBallGeometry(segments = 16) {
  const geometry = new THREE.BoxGeometry(2, 2, 2, segments, segments, segments);
  const { position, normal, uv } = geometry.attributes;
  const direction = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    direction.fromBufferAttribute(position, i);
    const scale = 1 / direction.length();
    direction.multiplyScalar(scale);
    uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * scale, 0.5 + (uv.getY(i) - 0.5) * scale);
    normal.setXYZ(i, direction.x, direction.y, direction.z);
    position.setXYZ(i, direction.x * BALL_RADIUS, direction.y * BALL_RADIUS, direction.z * BALL_RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

function place(geometry, material, parent, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function torus(parent, radius, width, material, z = 0, arc = Math.PI * 2, rotation = 0) {
  const mesh = place(new THREE.TorusGeometry(radius, width, 10, 120, arc), material, parent, 0, 0, z);
  mesh.rotation.z = rotation;
  return mesh;
}

function cylinder(parent, top, bottom, height, material, x, y, z) {
  return place(new THREE.CylinderGeometry(top, bottom, height, 64), material, parent, x, y, z);
}

function glassMaterial() {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.055, transparent: true, opacity: 0.035, envMapIntensity: 1.05,
    depthWrite: false,
  });
  material.onBeforeCompile = shader => {
    shader.uniforms.feedCenters = { value: FEED_CHANNELS.map(p => new THREE.Vector2(p.x, p.z)) };
    shader.vertexShader = 'varying vec3 bowlPoint;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n bowlPoint = position;',
    );
    shader.fragmentShader = 'varying vec3 bowlPoint;\nuniform vec2 feedCenters[' + FEED_CHANNELS.length
      + '];\n' + shader.fragmentShader.replace('#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\n if (bowlPoint.y > 0.0) { for (int i = 0; i < '
        + FEED_CHANNELS.length + '; i++) { if (distance(bowlPoint.xz, feedCenters[i]) < '
        + (FEED_RADIUS + 0.004) + ') discard; } }');
    // One pass for thin acrylic. Keep the reflected softboxes even at low face opacity.
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', [
      'float edge = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)),0.,1.), 2.5);',
      'vec3 glints = reflectedLight.indirectSpecular + reflectedLight.directSpecular;',
      'diffuseColor.a = clamp(0.021 + edge * 0.52 + dot(glints,vec3(0.66)),0.0,0.82);',
      'outgoingLight = mix(vec3(0.36,0.62,0.98),vec3(0.89,0.96,1.0),edge) + glints;',
      '#include <opaque_fragment>',
    ].join('\n'));
  };
  return material;
}

function studioEnvironment(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x354061);
  const cards = [
    { position: [-2.95, 4.1, 4.1], size: [2.8, 0.18], color: 0xeefbff, power: 6.0 },
    { position: [0, 5.9, -1.3], size: [5.0, 1.1], color: 0xeff8ff, power: 6.2 },
    { position: [3.7, 0, -2.1], size: [0.2, 5.5], color: 0xbbdfff, power: 5.7 },
    { position: [-5.1, -1.8, 1], size: [1.8, 3.2], color: 0x88aaff, power: 1.9 },
    { position: [-3.8, 5.3, 4.2], size: [3.8, 0.62], color: 0xfff3df, power: 7.0 },
    { position: [4.2, 2.5, 2.0], size: [0.55, 3.2], color: 0xe0ecff, power: 5.1 },
    { position: [-2.4, 2.8, -3.8], size: [3.4, 1.1], color: 0xe7eeff, power: 3.4 },
    { position: [-2.7, 1.0, 3.2], size: [0.18, 2.5], color: 0xfff5e9, power: 5.6 },
    { position: [1.4, 3.1, 2.8], size: [0.9, 0.17], color: 0xf7fbff, power: 5.3 },
  ];
  for (const {position, size, color, power} of cards) {
    const softbox = new THREE.Mesh(new THREE.PlaneGeometry(...size), new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide, toneMapped: false,
    }));
    softbox.position.set(...position);
    softbox.lookAt(0, 0, 0);
    studio.add(softbox);
  }
  const generator = new THREE.PMREMGenerator(renderer);
  const map = generator.fromScene(studio, 0.02);
  generator.dispose();
  for (const softbox of studio.children) {
    softbox.material.dispose();
    softbox.geometry.dispose();
  }
  return map.texture;
}

function tubeBetween(parent, from, to, radius, material, open = false) {
  const start = new THREE.Vector3(from.x, from.y, from.z);
  const direction = new THREE.Vector3(to.x, to.y, to.z).sub(start);
  const mesh = place(new THREE.CylinderGeometry(radius, radius, direction.length(), 24, 1, open), material, parent);
  mesh.position.copy(start).addScaledVector(direction, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

function printPanel(text, size, ink, spacing = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 184;
  const ctx = canvas.getContext('2d');
  ctx.font = '500 ' + size + 'px Arial, Helvetica, "Noto Sans CJK TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  if ('letterSpacing' in ctx) ctx.letterSpacing = spacing + 'px';
  const bounds = ctx.measureText(text);
  const x = canvas.width / 2 + (bounds.actualBoundingBoxLeft - bounds.actualBoundingBoxRight) / 2;
  const baseline = (canvas.height + bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2;
  ctx.fillText(text, x, baseline);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false });
}

function makeStudio(scene) {
  scene.background = new THREE.Color(0xb9b7c4);
  const floorY = -3.12;
  const wallRadius = 9.7;
  const wallStart = Math.PI * 0.43;
  const sweep = Math.PI * 1.14;
  function wall(radius, height, y, material) {
    return place(new THREE.CylinderGeometry(radius, radius, height, 120, 1, true, wallStart, sweep),
      material, scene, 0, y, 0);
  }
  const screen = new THREE.MeshBasicMaterial({ side: THREE.BackSide, toneMapped: false });
  wall(wallRadius, wallHeight, wallBottom + wallHeight / 2, screen);
  const trim = new THREE.MeshStandardMaterial({color:0xaab9d4, roughness:0.29, metalness:0.64, side:THREE.BackSide});
  const inset = new THREE.MeshBasicMaterial({color:0x101630, side:THREE.BackSide, toneMapped:false});
  const strip = new THREE.MeshBasicMaterial({color:0xd6f4ff, side:THREE.BackSide, toneMapped:false});
  const foot = strip.clone();
  // Stepped strips are solid from oblique and overhead camera angles too.
  for (const [i,mat] of [strip,trim,inset,trim,strip,inset,trim,inset,foot,trim].entries()) {
    const heights = [0.045,0.17,0.22,0.15,0.03,0.24,0.17,0.36,0.055,0.25];
    const top = wallBottom - heights.slice(0,i).reduce((a,b)=>a+b,0);
    wall(wallRadius-0.025-i*0.018, heights[i]+0.025, top-heights[i]/2, mat);
  }
  const floorMat = new THREE.MeshBasicMaterial({toneMapped:false});
  const floor = place(new THREE.PlaneGeometry(32,32),floorMat, scene, 0, floorY - 0.015, 0);
  floor.rotation.x = -Math.PI/2;
  const shadow = place(floor.geometry,new THREE.ShadowMaterial({
    opacity: 0.38, color:0x010613, depthWrite:false
  }),scene,0,floorY - 0.009,0);
  shadow.rotation.x = -Math.PI/2;
  shadow.receiveShadow = true;
  const signMap = new THREE.CanvasTexture(studioSign());
  signMap.colorSpace = THREE.SRGBColorSpace;
  signMap.anisotropy = 4;
  const signShape = letteringSurface(3.84,2.24,wallRadius-0.04,wallRadius-0.04,true);
  const signs = [-1,1].map(side => {
    const material = new THREE.MeshBasicMaterial({
      map:signMap, transparent:true, depthWrite:false, toneMapped:false
    });
    const sign = place(signShape, material, scene, 0, 1.87, 0);
    sign.rotation.y = side * 5.58/wallRadius;
    sign.renderOrder = -1;
    return sign;
  });
  const point = new THREE.Vector3();
  function frameSigns(camera) {
    camera.updateMatrixWorld();
    for (const sign of signs) {
      if (!sign.visible) continue;
      sign.updateMatrixWorld();
      let edge = 0;
      for (const x of [-1.53,1.53]) {
        for (const y of [-0.75,0.93]) {
          point.set(x,y,-9.54).applyMatrix4(sign.matrixWorld).project(camera);
          edge = Math.max(edge, Math.abs(point.x), Math.abs(point.y));
        }
      }
      sign.material.opacity = 1 - THREE.MathUtils.smoothstep(edge,0.90,1.01);
    }
  }
  function relight(classic) {
    for (const sign of signs) sign.visible = !classic;
    const map = new THREE.CanvasTexture(cyclorama(classic));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    map.repeat.x = -1;
    map.offset.x = 1;
    screen.map?.dispose();
    screen.map = map;
    floorMat.map?.dispose();
    floorMat.map = new THREE.CanvasTexture(floorFinish(classic));
    floorMat.map.colorSpace = THREE.SRGBColorSpace;
    foot.color.set(classic ? 0xff6349 : 0x66bbff);
    trim.color.set(classic ? 0xfff5e8 : 0xb6d0ff);
    trim.metalness = classic ? 0.19 : 0.56;
    inset.color.set(classic ? 0x272231 : 0x0a122b);
  }
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const shadowCtx = shadowCanvas.getContext('2d');
  const falloff = shadowCtx.createRadialGradient(64,64,0,64,64,64);
  falloff.addColorStop(0, '#181725a8');
  falloff.addColorStop(0.56, '#191a265c');
  falloff.addColorStop(1, '#26293900');
  shadowCtx.fillStyle = falloff;
  shadowCtx.fillRect(0, 0, 128, 128);
  const contact = place(new THREE.PlaneGeometry(4.5, 3.6), new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false,
  }), scene, 0.12, floorY + 0.002, -0.09);
  contact.rotation.x = -Math.PI / 2;
  const line = new THREE.MeshBasicMaterial({ color: 0x8199bd });
  for (const r of [2.58, 2.64, 4.20, 6.60, 6.72]) {
    const ring = place(new THREE.RingGeometry(r, r + 0.021, 120), line, scene, 0, floorY, 0);
    ring.rotation.x = -Math.PI/2;
  }
  makeStudioWings(scene, floorY);
  return {relight, frameSigns};
}

function makeStudioWings(scene, floorY) {
  const paint = color => new THREE.MeshStandardMaterial({ color, roughness: 0.66, side: THREE.DoubleSide });
  const cream = paint(0xa0aac1);
  const charcoal = paint(0x1c273c);
  const alloy = new THREE.MeshStandardMaterial({ color: 0xb3afb0, metalness: 0.68, roughness: 0.34 });
  const amber = new THREE.MeshBasicMaterial({ color: 0x96dbff });
  const radius = 14.6;
  const inner = (r, h, y, material) =>
    place(new THREE.CylinderGeometry(r, r, h, 96, 1, true), material, scene, 0, y, 0);
  inner(radius, 11, 2.18, cream);
  for (const y of [-2.68,-2.24,-1.78,0.15,2.55,3.05,3.69]) {
    inner(radius - 0.065, 0.13, y, charcoal);
  }
  for (const y of [-2.0, 2.86]) inner(radius - 0.08, 0.085, y, amber);
  for (const angle of [-1.15, -0.56, -0.23, 0.23, 0.56, 1.15]) {
    const post = place(new THREE.BoxGeometry(0.36, 7.45, 0.46), cream, scene,
      14.2 * Math.sin(angle), 0.50, 14.2 * Math.cos(angle));
    post.rotation.set(0, angle, angle < 0 ? -0.063 : 0.063);
  }
  const screen = new THREE.Group();
  screen.position.set(0, 0.52, 14.25);
  screen.rotation.y = Math.PI;
  scene.add(screen);
  place(new THREE.BoxGeometry(4.26, 2.49, 0.15), alloy, screen);
  place(new THREE.BoxGeometry(4.10, 2.32, 0.10), paint(0x13263d), screen, 0, 0, 0.09);
  place(new THREE.PlaneGeometry(3.8, 0.7), printPanel('六合彩',125,'#e4eaf2',11), screen, 0, 0.10, 0.15);
  place(new THREE.PlaneGeometry(2.3, 0.414), printPanel(MARK_SIX,106,'#bacbd9',16), screen, 0, -0.44, 0.15);
  for (const side of [-1,1]) {
    const standby = new THREE.Group();
    standby.position.set(8.8 * side, floorY, 5.1);
    standby.rotation.y = side * 0.85;
    scene.add(standby);
    cylinder(standby, 0.83, 0.89, 1.73, cream, 0, 0.89, 0);
    cylinder(standby, 0.93, 0.94, 0.08, alloy, 0, 0.08, 0);
    cylinder(standby, 0.91, 0.92, 0.10, alloy, 0, 1.75, 0);
    const dome = place(new THREE.SphereGeometry(0.88, 32, 20),
      new THREE.MeshPhysicalMaterial({color: 0xd5e0e9, roughness: 0.18, transparent: true,
        opacity: 0.16, depthWrite: false}), standby, 0, 2.43, 0);
    torus(dome, 0.88, 0.024, alloy);
    cylinder(standby, 0.035, 0.035, 1.38, alloy, 0, 2.44, 0);
  }
  const roof = place(new THREE.CircleGeometry(15, 64), charcoal, scene, 0, 7.65, 0);
  roof.rotation.x = Math.PI / 2;
  const lampFace = new THREE.MeshBasicMaterial({color: 0xfff3dd});
  for (const z of [-4, 2.5, 8.5]) {
    place(new THREE.BoxGeometry(22, 0.16, 0.15), charcoal, scene, 0, 7.36, z);
    for (const x of [-5.1, -2.6, 2.6, 5.1]) {
      const fixture = new THREE.Group();
      fixture.position.set(x, 6.98, z);
      fixture.rotation.set(-z * 0.035, 0, x * 0.09);
      scene.add(fixture);
      place(new THREE.BoxGeometry(0.29, 0.40, 0.28), charcoal, fixture);
      cylinder(fixture, 0.16, 0.21, 0.22, charcoal, 0, -0.23, 0);
      cylinder(fixture, 0.17, 0.17, 0.012, lampFace, 0, -0.35, 0);
    }
  }
}

function makeMachine(scene) {
  const shell = new THREE.Group();
  scene.add(shell);
  const enamel = new THREE.MeshStandardMaterial({ color: 0xfafaff, roughness: 0.23, metalness: 0.24 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd6e0ed, roughness: 0.14, metalness: 0.88 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x353840, roughness: 0.32, metalness: 0.65 });
  const acrylic = new THREE.MeshPhysicalMaterial({ color: 0xc9d9ef, roughness: 0.10, metalness: 0.05,
    transparent: true, opacity: 0.23, depthWrite: false, side: THREE.DoubleSide });
  acrylic.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', [
      'float grazing = 1.0 - abs(dot(normal, normalize(vViewPosition)));',
      'diffuseColor.a *= 0.18 + 0.82 * grazing * grazing;',
      '#include <opaque_fragment>',
    ].join('\n'));
  };
  const lip = new THREE.MeshBasicMaterial({ color: 0xdce5f4, transparent: true, opacity: 0.56, depthWrite: false });
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const reflected = new THREE.MeshBasicMaterial({color:0xf1fdff,transparent:true,opacity:0.56,depthWrite:false});
  const softEdge = new THREE.MeshBasicMaterial({color:0xc6e7ff,transparent:true,opacity:0.17,depthWrite:false});
  const redDiffuser = new THREE.MeshStandardMaterial({
    color: 0xf32316, emissive: 0xff2711, emissiveIntensity: 1.12, roughness: 0.29,
  });
  const liftLight = new THREE.MeshBasicMaterial({ color: 0xe3fcff, toneMapped: false });
  const clearBowl = place(new THREE.SphereGeometry(CHAMBER_RADIUS, 72, 52, 0, Math.PI * 2, 0.10, Math.PI - 0.24),
    glassMaterial(), shell);
  clearBowl.renderOrder = 1;
  torus(shell, 1.64, 0.010, lip, -0.20);
  // Concentric reflections sit just above the sphere, with a feathered lip.
  for (const [r, width, from, angle] of [[1.49,0.014,0.32,0.64],[1.45,0.007,0.27,0.68],
    [1.20,0.025,2.14,0.68],[1.26,0.009,2.12,0.62],[1.57,0.009,2.83,0.53]]) {
    const depth = Math.sqrt(CHAMBER_RADIUS ** 2-r*r);
    torus(shell,r,width,reflected,depth,angle,from).renderOrder = 5;
    torus(shell,r,width*2.7,softEdge,depth,angle,from).renderOrder = 5;
  }

  // Paired acrylic tracks sit in front of the opal arch. Their centerline is the physical rail.
  for (const side of [-1, 1]) {
    const arc = (radius, thickness, material, z, sweep = TRACK_END + 0.09) => {
      const start = side === -1 ? Math.PI/2 : Math.PI/2 - sweep;
      return torus(shell, radius, thickness, material, z, sweep, start);
    };
    arc(TRACK_RADIUS + 0.045, 0.116, enamel, -0.175);
    arc(TRACK_RADIUS + 0.046, 0.092, lamp, -0.082);
    arc(TRACK_RADIUS - 0.078, 0.014, lamp, -0.045);
    arc(TRACK_RADIUS + 0.006, 0.18, softEdge, -0.125);
    arc(TRACK_RADIUS, BALL_RADIUS + 0.033, acrylic, 0).renderOrder = 4;
    arc(TRACK_RADIUS + 0.14, 0.016, chrome, 0.064);
    arc(TRACK_RADIUS - 0.142, 0.013, lip, 0.067);
    arc(TRACK_RADIUS + 0.126, 0.010, lip, 0.116);
    const stop = railPosition(side === -1 ? 0 : MAIN_COUNT, TRACK_END + 0.085);
    const stopper = place(new THREE.BoxGeometry(0.24, 0.040, 0.25), acrylic, shell, stop.x, stop.y, 0);
    stopper.rotation.z = side === -1 ? -0.42 : 0.42;

    const saddle = new THREE.Shape();
    saddle.moveTo(0.34, -1.80);
    saddle.lineTo(1.26, -1.80);
    saddle.quadraticCurveTo(1.45, -1.78, 1.51, -1.54);
    saddle.quadraticCurveTo(1.91, -1.06, 1.96, -0.66);
    saddle.lineTo(1.66, -0.81);
    saddle.quadraticCurveTo(1.46, -1.27, 0.97, -1.56);
    saddle.quadraticCurveTo(0.70, -1.71, 0.34, -1.68);
    saddle.closePath();
    const support = place(new THREE.ExtrudeGeometry(saddle, { depth: 0.68, bevelEnabled: true,
      bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3, steps: 1 }), enamel, shell, 0, 0, -0.35);
    support.scale.x = side;
  }
  const feedSlides = [];
  for (const {x,z} of FEED_CHANNELS) {
    const from = { x, y: FEED_MOUTH_Y, z };
    const to = { x, y: FEED_TOP_Y, z };
    tubeBetween(shell, from, to, FEED_RADIUS, acrylic, true);
    for (const y of [FEED_MOUTH_Y, FEED_TOP_Y]) {
      const rim = torus(shell, FEED_RADIUS, 0.008, lip);
      rim.position.set(x,y,z);
      rim.rotation.x = Math.PI / 2;
    }
    for (const side of [-1, 1]) {
      const edgeX = x + side * FEED_RADIUS;
      tubeBetween(shell, { x: edgeX, y: FEED_MOUTH_Y, z }, { x: edgeX, y: FEED_TOP_Y, z }, 0.006, lip);
    }
    const slide = place(new THREE.BoxGeometry(FEED_RADIUS * 2, 0.034, FEED_RADIUS * 2),
      chrome, shell, x, FEED_SHELF_Y - 0.017, z);
    feedSlides.push(slide);
  }
  const rackWidth = FEED_CHANNELS.at(-1).x - FEED_CHANNELS[0].x + 2 * FEED_RADIUS;
  for (const y of [FEED_SHELF_Y + 0.03, FEED_SHELF_Y + 1.22, FEED_TOP_Y - 0.035]) {
    place(new THREE.BoxGeometry(rackWidth + 0.09, 0.055, 0.060), acrylic, shell, 0, y, -0.39);
    place(new THREE.BoxGeometry(rackWidth + 0.07, 0.014, 0.025), lip, shell, 0, y - 0.024, -0.37);
    for (const sign of [-1,1]) {
      const pin = cylinder(shell, 0.022, 0.022, 0.055, chrome, sign * (rackWidth / 2), y, -0.38);
      pin.rotation.x = Math.PI / 2;
    }
  }
  for (const side of [-1,1]) {
    const x = side * (rackWidth / 2 + 0.032);
    const h = FEED_TOP_Y - FEED_SHELF_Y;
    place(new THREE.BoxGeometry(0.055,h,0.32),acrylic,shell,x,FEED_SHELF_Y+h/2,-0.48);
    cylinder(shell,0.012,0.012,h,lip,x,FEED_SHELF_Y+h/2,-0.30);
  }
  const top = place(new THREE.BoxGeometry(0.65, 0.20, 0.41), acrylic, shell, 0, 1.88, -0.025);
  top.renderOrder = 2;
  for (const x of [-0.29,0.29]) {
    cylinder(shell, 0.046, 0.046, 0.065, chrome, x, 1.95, 0.10);
    cylinder(shell, 0.051, 0.051, 0.045, chrome, x, 1.76, -0.12);
  }
  tubeBetween(shell, {x:0,y:GUIDE_BASE,z:0}, {x:0,y:1.76,z:0}, GUIDE_RADIUS, acrylic, true);
  cylinder(shell, 0.34, 0.26, 0.065, chrome, 0, -1.63, 0);
  const piston = cylinder(shell, 0.092, 0.092, 1, liftLight, 0, POCKET_Y, 0);
  const cup = cylinder(shell, 0.142, 0.102, 0.054, chrome, 0, POCKET_Y, 0);

  const paddles = [0,1].map(i => {
    const rotor = new THREE.Group();
    shell.add(rotor);
    const pts = armPoints(i, 0);
    const hub = torus(rotor, pts[0].x, 0.028, chrome);
    hub.position.y = pts[0].y;
    hub.rotation.x = Math.PI / 2;
    pts.slice(1).forEach((p,n) => tubeBetween(rotor, pts[n], p, ARM_RADIUS, chrome));
    for (const p of pts) place(new THREE.SphereGeometry(ARM_RADIUS,12,8), chrome, rotor, p.x,p.y,p.z);
    return rotor;
  });

  cylinder(shell, 1.36, 1.38, 0.17, enamel, 0, -1.82, -0.04);
  cylinder(shell, 1.55, 1.55, 0.049, chrome, 0, -1.925, -0.04);
  cylinder(shell, 1.55, 1.53, 0.058, redDiffuser, 0, -1.975, -0.04);
  const diodes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.034, 0.026, 0.009),
    new THREE.MeshBasicMaterial({ color: 0xffd286, toneMapped: false }), 144);
  const diode = new THREE.Object3D();
  for (let i = 0; i < diodes.count; i++) {
    const angle = i / diodes.count * 2 * Math.PI;
    diode.position.set(1.546 * Math.sin(angle), -1.974, 1.546 * Math.cos(angle) - 0.04);
    diode.rotation.y = angle;
    diode.updateMatrix();
    diodes.setMatrixAt(i, diode.matrix);
  }
  shell.add(diodes);
  cylinder(shell, 1.50, 1.47, 0.055, graphite, 0, -2.024, -0.04);
  const pedestal = cylinder(shell, 1.37, 1.15, 1.03, enamel, 0, -2.54, -0.04);
  cylinder(shell, 1.16, 1.18, 0.065, chrome, 0, -3.073, -0.04);
  for(const [radius,y] of [[1.19,-2.958],[1.35,-2.16]]) {
    const edge = torus(shell,radius,0.012,chrome,-0.04);
    edge.rotation.x = Math.PI / 2;
    edge.position.y = y;
  }
  const { radiusTop, radiusBottom, height } = pedestal.geometry.parameters;
  const labelY = pedestal.position.y + 0.03;
  const labelHeight = 0.285;
  const pedestalAt = y => THREE.MathUtils.lerp(radiusBottom, radiusTop, 0.5 + (y - pedestal.position.y) / height) + 0.008;
  const name = letteringSurface(1.58, labelHeight, pedestalAt(labelY - labelHeight / 2), pedestalAt(labelY + labelHeight / 2));
  place(name, printPanel(MARK_SIX,124,'#343749',12), shell, 0, labelY, pedestal.position.z);
  shell.traverse(mesh => {
    if (mesh.isMesh && mesh.material.isMeshStandardMaterial && !mesh.material.transparent && !mesh.material.transmission) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
  return { paddles, piston, cup, feedSlides };
}

function makeThreeScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.99;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  scene.environment = studioEnvironment(renderer);
  scene.environmentIntensity = 0.83;
  scene.add(new THREE.HemisphereLight(0xe6e9f3, 0x5c5061, 0.40));
  const key = new THREE.DirectionalLight(0xfff0db, 1.94);
  key.position.set(-3.8, 5.3, 4.2);
  key.castShadow = true;
  key.shadow.camera.left = -4.2;
  key.shadow.camera.right = 4.2;
  key.shadow.camera.top = 5.2;
  key.shadow.camera.bottom = -3.9;
  key.shadow.camera.far = 18;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.009;
  key.shadow.bias = -0.00045;
  key.shadow.radius = 4.6;
  key.shadow.intensity = 0.62;
  const fill = new THREE.DirectionalLight(0xd3dfff, 0.68);
  fill.position.set(4.2, 2.5, 2);
  const rimLight = new THREE.DirectionalLight(0xe1eaff, 0.92);
  rimLight.position.set(-2.4, 2.8, -3.8);
  scene.add(key, fill, rimLight);

  const {relight, frameSigns} = makeStudio(scene);
  const { paddles, piston, cup, feedSlides } = makeMachine(scene);
  const ballGeometry = numberedBallGeometry();
  const ballMeshes = new Map();
  for (const number of BALL_NUMBERS) {
    const material = new THREE.MeshPhysicalMaterial({
      map: ballTexture(number), roughness: 0.31, metalness: 0, clearcoat: 0.23, clearcoatRoughness: 0.19, envMapIntensity: 0.76,
    });
    const mesh = place(ballGeometry, material, scene);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    ballMeshes.set(number, mesh);
  }

  const navigation = studioCamera(renderer.domElement);
  const lightGeometry = numberedBallGeometry(7);
  const lightMaterials = new Map();
  for (const mesh of ballMeshes.values()) {
    mesh.userData.finish = mesh.material;
    lightMaterials.set(mesh, new THREE.MeshStandardMaterial({map:mesh.material.map,roughness:0.47}));
  }
  let profile = 'auto', lite = false;
  function setLightweight(enabled) {
    if (lite === enabled) return;
    lite = enabled;
    renderer.shadowMap.enabled = !lite;
    for (const mesh of ballMeshes.values()) {
      mesh.geometry = lite ? lightGeometry : ballGeometry;
      mesh.material = lite ? lightMaterials.get(mesh) : mesh.userData.finish;
    }
    needsDraw = true;
  }
  let quality = 1;
  let look;
  let lastInteractionFrame = 0;
  let slowFrames = 0;
  let quickFrames = 0;
  let closeup = false;
  let needsDraw = true;
  let previousMachine;
  let previousTime = -1;
  let previousFov = 0;
  let lastCameraMotion = -Infinity;
  let bufferWidth = 0, bufferHeight = 0, bufferRatio = 0;
  const previousEye = new THREE.Vector3();
  const previousGaze = new THREE.Quaternion();
  function resize() {
    if (!host.contains(renderer.domElement)) return;
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    // Supersample stills on 1x displays so the small printed disks stay legible.
    const targetRatio = Math.max(quality === 1 ? 1.25 : 1, window.devicePixelRatio || 1);
    const nativeRatio = Math.min(targetRatio, 2, Math.sqrt(2000000 / (width * height)));
    const ratio = nativeRatio * quality;
    if (width === bufferWidth && height === bufferHeight && ratio === bufferRatio) return;
    bufferWidth = width; bufferHeight = height; bufferRatio = ratio;
    navigation.resize(width, height);
    renderer.setDrawingBufferSize(width, height, ratio);
    needsDraw = true;
  }

  function adaptResolution(machine) {
    if (profile !== "auto") return;
    const now = performance.now();
    let next = quality;
    if (machine.state !== 'running' && now - lastCameraMotion > 500) {
      lastInteractionFrame = 0;
      slowFrames = quickFrames = 0;
      next = 1;
    } else {
      const interval = lastInteractionFrame ? now - lastInteractionFrame : 0;
      lastInteractionFrame = now;
      slowFrames = interval > 85 ? slowFrames + 1 : 0;
      quickFrames = interval > 0 && interval < 25 ? quickFrames + 1 : 0;
      if (slowFrames >= 3 && !lite) {
        setLightweight(true);
        slowFrames = 0;
      } else if (slowFrames >= 3) {
        next = Math.max(closeup ? 0.72 : 0.50, quality - 0.20);
        slowFrames = 0;
      } else if (quickFrames > 90) {
        if (quality >= 1) setLightweight(false);
        next = Math.min(1, quality + 0.1);
        quickFrames = 0;
      }
    }
    if (next !== quality) { quality = next; resize(); }
  }

  host.replaceChildren(renderer.domElement);
  new ResizeObserver(() => {
    resize();
    if (host.contains(renderer.domElement) && needsDraw && previousMachine) {
      frameSigns(navigation.camera);
      renderer.render(scene, navigation.camera);
      needsDraw = false;
    }
  }).observe(host);
  resize();

  return {
    mode: '3d', canvas:renderer.domElement, navigation,
    resize,
    restoreLighting() {
      scene.environment.dispose();
      scene.environment = studioEnvironment(renderer);
      needsDraw = true;
    },
    setQuality(value) {
      profile = value;
      slowFrames = quickFrames = lastInteractionFrame = 0;
      setLightweight(profile === 'smooth');
      quality = profile === 'smooth' ? 0.72 : 1;
      needsDraw = true;
      resize();
    },
    setLook(next) {
      if (next === look) return;
      look = next;
      const classic = look === 'studio';
      relight(classic);
      key.color.set(classic ? 0xffe5c7 : 0xfff5e8);
      fill.color.set(classic ? 0xebe6ff : 0xaaccff);
      rimLight.color.set(classic ? 0xffeee0 : 0x8ac4ff);
      rimLight.intensity = classic ? 1.22 : 2.28;
      scene.environmentIntensity = classic ? 0.97 : 1.07;
      needsDraw = true;
    },
    setView(view) { closeup = view === 'close' || view === 'director'; navigation.setView(view); },
    setExplore: navigation.setExplore,
    setNavigationMode: navigation.setNavigationMode,
    setStick: navigation.setStick,
    render(machine) {
      navigation.update(machine);
      const camera = navigation.camera;
      const moved = previousEye.distanceToSquared(camera.position) > 1e-9
        || 1 - Math.abs(previousGaze.dot(camera.quaternion)) > 1e-10;
      if (moved) lastCameraMotion = performance.now();
      adaptResolution(machine);
      if (!needsDraw && !moved && previousMachine === machine && previousTime === machine.time
        && Math.abs(previousFov - camera.fov) < 0.02) return;
      needsDraw = false;
      previousMachine = machine;
      previousTime = machine.time;
      previousFov = camera.fov;
      previousEye.copy(camera.position);
      previousGaze.copy(camera.quaternion);
      for (const mesh of ballMeshes.values()) mesh.visible = false;
      for (const ball of machine.balls) {
        const mesh = ballMeshes.get(ball.number);
        mesh.visible = true;
        mesh.position.set(ball.x, ball.y, ball.z);
        mesh.rotation.set(ball.ax, ball.ay, ball.az);
      }
      if (machine.release) {
        const mesh = ballMeshes.get(machine.release.ball.number);
        mesh.visible = true;
        mesh.position.copy(machine.carriedPosition);
        mesh.rotation.set(0, 0, machine.release.angle * TRACK_RADIUS / BALL_RADIUS);
      }
      machine.drawn.forEach((number, i) => {
        const mesh = ballMeshes.get(number);
        mesh.visible = true;
        mesh.position.copy(railPosition(i));
        mesh.rotation.set(0.02, i < MAIN_COUNT ? 0.08 : -0.08, -0.045);
      });
      feedSlides.forEach((slide, i) => { slide.position.z = FEED_CHANNELS[i].z - 0.38 * machine.feedGate; });
      paddles.forEach((paddle,i) => { paddle.rotation.y = -machine.angles[i]; });
      const shaftBottom = POCKET_Y - 0.19;
      piston.scale.y = Math.max(0.01, machine.liftY - shaftBottom);
      piston.position.y = shaftBottom + piston.scale.y / 2;
      cup.position.y = machine.liftY;
      frameSigns(navigation.camera);
      renderer.render(scene, navigation.camera);
    },
  };
}

function makeCanvasScene(host) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  let wall, studio;
  const signage = studioSign();
  const navigation = studioCamera(canvas);
  host.replaceChildren(canvas);

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.65);
    if (!host.contains(canvas)) return;
    canvas.width = host.clientWidth * ratio;
    canvas.height = host.clientHeight * ratio;
    if (canvas.height) navigation.resize(canvas.width, canvas.height);
  }

  new ResizeObserver(resize).observe(host);
  resize();

  return {
    mode: '2d', canvas, navigation, resize,
    setLook(look) {
      if (wall && studio === (look === 'studio')) return;
      studio = look === 'studio';
      wall = cyclorama(studio);
    },
    setView: navigation.setView,
    setExplore: navigation.setExplore,
    setNavigationMode: navigation.setNavigationMode,
    setStick: navigation.setStick,
    render(machine) {
      const { width, height } = canvas;
      if (!context || !width || !height) return;
      navigation.update(machine);
      const frameTarget = navigation.target;
      const frameDistance = navigation.offset.length();
      const angle = Math.atan2(navigation.offset.x, navigation.offset.z);
      const elevation = Math.asin(navigation.offset.y / frameDistance);
      const scale = height / (2 * Math.tan(THREE.MathUtils.degToRad(navigation.camera.fov) / 2) * frameDistance);
      const cosine = Math.cos(angle);
      const sine = Math.sin(angle);
      const project = p => [p.x * cosine - p.z * sine,
        -p.y * Math.cos(elevation) + (p.x * sine + p.z * cosine) * Math.sin(elevation)];
      const [cx, cy] = project(frameTarget);
      const backdropWidth = scale * wallSpan * 0.575;
      const backdropHeight = Math.max(height, scale * wallHeight * 0.68);
      const horizon = THREE.MathUtils.clamp(height/2 +
        (frameTarget.y + 1.1 * Math.cos(elevation) - 6 * Math.sin(elevation))*scale, 0,height);
      const ground = context.createLinearGradient(0,horizon,0,height + 1);
      ground.addColorStop(0,studio ? '#9b9bc2' : '#405fa0');
      ground.addColorStop(1,studio ? '#454661' : '#112143');
      context.fillStyle = ground;
      context.fillRect(0,0,width,height);
      const offset = -width / 2 + (angle / Math.PI * backdropWidth);
      const shift = (-offset - backdropWidth/2) % backdropWidth;
      for(let x=shift-backdropWidth;x<width;x+=backdropWidth) {
        context.drawImage(wall,x,horizon-backdropHeight,backdropWidth,backdropHeight);
        if (!studio) {
          const unit = backdropWidth / wallSpan;
          const y = horizon - 3.37 * unit;
          for (const side of [-1,1]) {
            const center = x + backdropWidth/2 + side*5.58*unit;
            if (center-1.6*unit < 0 || center+1.6*unit > width || y < unit*1.10) continue;
            context.drawImage(signage,center-1.92*unit,y-1.12*unit,3.84*unit,2.24*unit);
          }
        }
      }
      context.fillStyle = '#cedfff';
      context.fillRect(0,horizon,width,scale*0.05);
      context.fillStyle = '#111831';
      context.fillRect(0,horizon+scale*0.05,width,scale*0.15);
      context.fillRect(0,horizon+scale*0.29,width,scale*0.13);
      context.fillStyle = studio ? '#f86c51' : '#74cffe';
      context.fillRect(0,horizon+scale*0.49,width,scale*0.026);
      context.save();
      context.translate(width / 2 - cx * scale, height / 2 - cy * scale);
      context.scale(scale, scale);

      const yFloor = 3.12 * Math.cos(elevation);
      function oval(y,rx,ry,paint) {
        context.beginPath();
        context.ellipse(0,y,rx,ry,0,0,Math.PI * 2);
        context.fillStyle = paint;
        context.fill();
      }
      const tilt = Math.max(0.09,Math.abs(Math.sin(elevation)));
      for (const radius of [2.58,2.66,4.2]) {
        context.beginPath();
        context.ellipse(0,yFloor,radius,radius*tilt,0,0,Math.PI*2);
        context.strokeStyle = '#adcbff80';
        context.lineWidth = 0.02;
        context.stroke();
      }
      oval(yFloor,1.54,0.18+tilt,'#06102165');
      context.save();
      context.scale(1, Math.max(.18,Math.cos(elevation)));
      const base = context.createLinearGradient(-1.4,0,1.4,0);
      for (const [t,color] of [[0,'#667aa1'],[.14,'#a1b4d0'],[.36,'#fafbff'],[.58,'#cdd6ed'],
        [.82,'#90a1c5'],[.94,'#c1d2e2'],[1,'#637696']]) base.addColorStop(t,color);
      oval(3.05,1.15,0.1,'#54648c');
      context.beginPath();
      context.moveTo(-1.36,1.97);
      context.lineTo(1.36,1.97);
      context.lineTo(1.15,3.04);
      context.quadraticCurveTo(0,3.22,-1.15,3.04);
      context.closePath();
      context.fillStyle=base;
      context.fill();
      for (const [y,color] of [[2.07,'#374966'],[2.015,'#ef3a16'],[1.97,'#ffae7d'],[1.936,base]]) {
        oval(y,1.53,.13,color);
      }
      context.save();
      context.scale(.001,.001);
      context.font='600 166px Arial,sans-serif';
      context.textAlign='center';
      context.fillStyle='#263855';
      context.fillText(MARK_SIX,0,2630);
      context.restore();
      for(const side of [-1,1]) {
        context.save();
        context.scale(side,1);
        context.beginPath();
        context.moveTo(0.23,1.65);
        context.quadraticCurveTo(1.19,1.60,1.65,0.59);
        context.lineTo(1.93,0.54);
        context.quadraticCurveTo(1.60,1.85,0.33,1.89);
        context.closePath();
        context.fillStyle=base;
        context.fill();
        context.restore();
      }
      context.restore();

      const glass = context.createRadialGradient(-0.85, -1.05, 0, 0, 0, CHAMBER_RADIUS);
      glass.addColorStop(0, '#e6f3ff8a');
      glass.addColorStop(0.55, '#ccdeff10');
      glass.addColorStop(1, '#daeaff5e');
      context.fillStyle = glass;
      context.beginPath();
      context.arc(0, 0, CHAMBER_RADIUS, 0, Math.PI * 2);
      context.fill();
      context.lineWidth = 0.085;
      context.strokeStyle = '#9dc5ea';
      context.stroke();
      context.beginPath();
      context.arc(0, 0, 1.72, Math.PI * 0.98, Math.PI * 1.8);
      context.lineWidth = 0.027;
      context.strokeStyle = '#d3edff';
      context.stroke();

      for (const [radius, start, end, weight] of [[1.3,3.53,4.1,.035],[1.45,5.3,5.9,.022],
        [1.24,3.47,4,.016],[1.23,4.47,4.96,.06]]) {
        context.beginPath();
        context.arc(0,0,radius,start,end);
        context.lineWidth=weight;
        context.strokeStyle='#effaffbf';
        context.stroke();
      }
      function line(points, color, thickness) {
        context.beginPath();
        points.forEach((p, i) => {
          const [px, py] = project(p);
          if (i === 0) context.moveTo(px,py);
          else context.lineTo(px,py);
        });
        context.lineWidth = thickness;
        context.strokeStyle = color;
        context.stroke();
      }
      for (const i of [0, MAIN_COUNT]) {
        const rail = Array.from({length:51}, (_,n) => railPosition(i, (TRACK_END+0.08)*n/50));
        line(rail, '#9db4d9', 0.29);
        line(rail, '#e3e5ef', 0.24);
        line(rail, '#ffffff', 0.17);
      }
      for (const {x,z} of FEED_CHANNELS) {
        for (const side of [-1,1]) {
          const edgeX = x + side * FEED_RADIUS;
          line([{x:edgeX,y:FEED_MOUTH_Y,z},{x:edgeX,y:FEED_TOP_Y,z}], '#c9d2db', 0.014);
        }
        const gateZ = z - 0.38 * machine.feedGate;
        line([{x:x-FEED_RADIUS,y:FEED_SHELF_Y,z:gateZ},
          {x:x+FEED_RADIUS,y:FEED_SHELF_Y,z:gateZ}], '#505a68', 0.031);
      }
      for (const y of [FEED_SHELF_Y + 0.03, FEED_SHELF_Y + 1.22, FEED_TOP_Y - 0.035]) {
        line([{x:-0.83,y,z:-0.39}, {x:0.83,y,z:-0.39}], '#d3d6df', 0.03);
      }
      context.lineCap='round';
      context.lineJoin='round';
      for (const [i,angle] of machine.angles.entries()) {
        const path = armPoints(i,angle);
        line(path,'#485578',2*ARM_RADIUS);
        line(path.map(p=>({...p,y:p.y+.035})),'#e3eeff',0.031);
      }
      if (machine.release || machine.liftY > -1.68) {
        line([{x:0,y:-1.71,z:0}, {x:0,y:Math.max(-1.71,machine.liftY),z:0}], '#ebfcff', 0.18);
      }
      const balls = [...machine.balls, ...machine.drawn.map((number,i) => ({number, ...railPosition(i)}))];
      if (machine.release) balls.push({number:machine.release.ball.number, ...machine.carriedPosition});
      balls.sort((a,b) => (a.z-b.z)*cosine + (a.x-b.x)*sine);
      context.font = '900 110px Arial, sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (const ball of balls) {
        const [px, py] = project(ball);
        const glaze = context.createRadialGradient(px - 0.05, py - 0.07, 0, px, py, BALL_RADIUS);
        glaze.addColorStop(0, '#fdebcd');
        glaze.addColorStop(0.42, pigments[ballColor(ball.number)]);
        glaze.addColorStop(0.8, pigments[ballColor(ball.number)]);
        glaze.addColorStop(1, '#182343');
        context.beginPath();
        context.arc(px, py, BALL_RADIUS, 0, Math.PI * 2);
        context.fillStyle = glaze;
        context.fill();
        context.beginPath();
        context.arc(px, py, BALL_RADIUS * diskRatio, 0, Math.PI * 2);
        context.fillStyle = '#f8f1e3';
        context.fill();
        context.fillStyle = '#112235';
        context.save();
        context.translate(px,py);
        context.scale(0.001,0.001);
        context.fillText(String(ball.number),0,6);
        context.restore();
      }
      context.restore();
    },
  };
}

// Keep at most one canvas of each type. Switching never restarts the draw.
export function createMachineScene(host, quality = 'auto') {
  let gpu, flat, active, look, lost = false, attempted = false;
  let preset = 'front', exploring = false, movement = 'walk';
  function select(next) {
    quality = next;
    if (quality !== '2d' && !attempted) {
      attempted = true;
      try {
        gpu = makeThreeScene(host);
        gpu.canvas.addEventListener('webglcontextlost', event => {
          event.preventDefault();
          lost = true;
          select(quality);
        });
        gpu.canvas.addEventListener('webglcontextrestored', () => {
          lost = false;
          // PMREM is a render target, so its contents need rebuilding after context loss.
          gpu.restoreLighting();
          select(quality);
        });
      } catch { gpu = null; }
    }
    const renderer = quality !== '2d' && gpu && !lost ? gpu : (flat ??= makeCanvasScene(host));
    if (renderer !== active) {
      const pose = exploring && active?.navigation.snapshot();
      active?.setExplore(false);
      active = renderer;
      host.replaceChildren(active.canvas);
      active.resize();
      if (look) active.setLook(look);
      active.setView(preset);
      active.setNavigationMode(movement);
      active.setExplore(exploring);
      if (pose) active.navigation.restore(pose);
      host.dataset.renderer = active.mode;
    }
    active.setQuality?.(quality);
  }
  select(quality);
  return {
    get mode() { return active.mode; },
    setQuality: select,
    setLook(next) { look = next; active.setLook(next); },
    setView(next) { preset = next; active.setView(next); },
    setExplore(value) { exploring = value; active.setExplore(value); },
    setNavigationMode(mode) { movement = mode; active.setNavigationMode(mode); },
    setStick(x,y) { active.setStick(x,y); },
    snapshot() { return active.navigation.snapshot(); },
    restore(pose) { active.navigation.restore(pose); },
    faceMachine() { active.navigation.faceMachine(); },
    render(machine) { active.render(machine); },
  };
}
