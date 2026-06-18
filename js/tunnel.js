// ========== ТУННЕЛЬ ==========
function setupTunnel() {
  tP = new Float32Array(TC*3); tS = new Float32Array(TC); tA = new Float32Array(TC); tR = new Float32Array(TC);
  hPos = new Float32Array(TC*3);
  startP = new Float32Array(TC*3);

  for (var i = 0; i < TC; i++) {
    var t = Math.random() * Math.PI * 2;
    var hx = 16 * Math.pow(Math.sin(t), 3) * heartScale * (0.2 + Math.random() * 1.3) + (Math.random() - 0.5) * 6;
    var hy = (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * heartScale * (0.2 + Math.random() * 1.3) + (Math.random() - 0.5) * 6;
    hPos[i*3] = hx;
    hPos[i*3+1] = hy + heartY;
    hPos[i*3+2] = (Math.random() - 0.5) * 14;
  }

  for (var i = 0; i < TC; i++) {
    tA[i] = Math.random()*Math.PI*2; tR[i] = 30+Math.random()*350;
    tS[i] = 5+Math.random()*12;
    tP[i*3] = tR[i]*Math.cos(tA[i]); tP[i*3+1] = tR[i]*Math.sin(tA[i]); tP[i*3+2] = -(TN+Math.random()*TD);
  }

  var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(tP,3));
  tM = new THREE.PointsMaterial({map:dotTex, color:0xff5588, size:1.2, transparent:true, opacity:1,
    depthWrite:false, sizeAttenuation:true});
  tunnel = new THREE.Points(g,tM); tunnel.userData.isTunnel = true; scene.add(tunnel);
}

function updTunnel(dt, mul) {
  if (!tunnelActive) return;
  var p = tP, m = mul || 1;
  for (var i = 0; i < TC; i++) {
    p[i*3+2] += tS[i]*dt*60*m;
    if (p[i*3+2] > -TN) {
      p[i*3+2] = -(TN+TD); tR[i] = 10+Math.random()*130;
      tA[i] += (Math.random()-.5)*.3; tS[i] = 7+Math.random()*7;
    }
    p[i*3] = tR[i]*Math.cos(tA[i]); p[i*3+1] = tR[i]*Math.sin(tA[i]);
  }
  tunnel.geometry.attributes.position.needsUpdate = true;
}

function saveStartPositions() {
  for (var i = 0; i < TC; i++) {
    var theta = Math.random() * Math.PI * 2;
    var phi = Math.acos(2 * Math.random() - 1);
    var dist = 80 + Math.random() * 600;
    tP[i*3] = dist * Math.sin(phi) * Math.cos(theta);
    tP[i*3+1] = dist * Math.cos(phi);
    tP[i*3+2] = -dist * Math.sin(phi) * Math.sin(theta) - 100;
    startP[i*3] = tP[i*3]; startP[i*3+1] = tP[i*3+1]; startP[i*3+2] = tP[i*3+2];
  }
  tunnel.geometry.attributes.position.needsUpdate = true;
}
