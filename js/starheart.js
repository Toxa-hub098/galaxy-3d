// ========== ЗВЁЗДНОЕ СЕРДЦЕ ==========
function setupStarHeart() {
  (function(){
    var n = 400, scale = 5.5;
    var pos = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) {
      var t = Math.random() * Math.PI * 2;
      var r = 0.3 + Math.random() * 0.7;
      var hx = 16 * Math.pow(Math.sin(t), 3) * scale * r + (Math.random() - 0.5) * 2;
      var hy = (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * scale * r + (Math.random() - 0.5) * 2;
      pos[i*3] = hx;
      pos[i*3+1] = hy + heartY;
      pos[i*3+2] = (Math.random() - 0.5) * 3;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var m = new THREE.PointsMaterial({map:starTex, color:0xff88aa, size:3, transparent:true, opacity:0,
      blending:THREE.AdditiveBlending, depthWrite:false, sizeAttenuation:true});
    starHeart = new THREE.Points(g, m);
    starHeart.userData.isStarHeart = true;
    scene.add(starHeart);
  })();
}
