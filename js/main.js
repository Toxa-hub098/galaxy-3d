// ========== ГЛОБАЛЫ ==========
var renderer, scene, camera, controls, starTex, dotTex, glowTex;
var galaxy, glowSprite, mat, glowMat, cardGroup, cards = [], cardData = [];
var tunnel, tM, tP, tS, tA, tR, hPos, startP;
var TC = 6000, TD = 2000, TN = 30, heartScale = 2, heartY = 38, starHeart;
var phase = 0, tunnelTime = 0, transP = 0;
var TDUR = 3.5, TRDUR = 3;
var tunnelActive = true, initialized = false;
var camTarget;
var cardAllPhrases, cardDrawCard;
var cw, ch;
var menu, btnYes, btnNo;
var phrases, clickCount;

// ========== МЕНЮ ==========
menu = document.getElementById('menu');
btnYes = document.getElementById('btnYes');
btnNo = document.getElementById('btnNo');

phrases = [
  'хочешь увидеть то что я сделал?)',
  'точно хочешь увидеть??',
  'прям абсолютно точно???',
  'вот прям на все сто уверенна????',
  'еще можно отступиться\uD83D\uDE43',
  'ну видимо не хочешь отступать',
  'ладно уж, так и быть'
];
clickCount = 0;

function layoutInitial() {
  var cx = innerWidth / 2, cy = innerHeight / 2;
  var yr = btnYes.getBoundingClientRect();
  var nr = btnNo.getBoundingClientRect();
  var gap = 12;
  var totalW = yr.width + gap + nr.width;
  btnYes.style.left = (cx - totalW / 2) + 'px';
  btnYes.style.top = (cy - yr.height / 2 - 40) + 'px';
  btnNo.style.left = (cx - totalW / 2 + yr.width + gap) + 'px';
  btnNo.style.top = (cy - nr.height / 2 - 40) + 'px';
}

function moveYesBtn() {
  if (clickCount >= phrases.length - 1) return;
  if (clickCount === 0) {
    btnNo.style.bottom = '30px';
    btnNo.style.left = '50%';
    btnNo.style.top = 'auto';
    btnNo.style.transform = 'translateX(-50%)';
  }
  var r = btnYes.getBoundingClientRect();
  var bw = r.width + 20, bh = r.height + 20;
  var maxX = innerWidth - bw, maxY = innerHeight - bh - 60;
  if (maxX < 20) maxX = 20;
  if (maxY < 20) maxY = 20;
  btnYes.style.left = (Math.random() * maxX) + 'px';
  btnYes.style.top = (Math.random() * maxY) + 'px';
  clickCount++;
  btnYes.textContent = phrases[clickCount];
}

btnYes.addEventListener('click', function(){
  if (clickCount >= phrases.length - 1) { startApp(); return; }
  moveYesBtn();
});

btnNo.addEventListener('click', function(){
  try { window.open('', '_self', ''); window.close(); }
  catch(e) { document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;color:rgba(255,255,255,0.2);font:20px/1.4 sans-serif;text-align:center;padding:40px">ну ок :(</div>'; }
});

layoutInitial();
window.addEventListener('resize', function(){ if (clickCount === 0) layoutInitial(); });

function startApp() {
  menu.classList.add('hidden');
  document.getElementById('info').style.opacity = '1';
  document.getElementById('ui').classList.add('show');
  setTimeout(function(){ document.getElementById('info').style.opacity = '0'; }, 4000);
  setupAudio();
  initScene();
}

// ========== СЦЕНА ==========
function initScene() {
  if (initialized) return;
  initialized = true;

  starTex = (function(){
    var s = 64; var c = document.createElement('canvas'); c.width = c.height = s;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.2, 'rgba(255,255,255,.8)');
    g.addColorStop(.5, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0,0,s,s);
    return new THREE.CanvasTexture(c);
  })();
  dotTex = (function(){
    var s = 32; var c = document.createElement('canvas'); c.width = c.height = s;
    var x = c.getContext('2d');
    x.fillStyle = '#fff'; x.beginPath(); x.arc(s/2, s/2, s/2-1, 0, Math.PI*2); x.fill();
    return new THREE.CanvasTexture(c);
  })();

  renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setClearColor(0x000000);
  renderer.setSize(innerWidth, innerHeight); document.body.prepend(renderer.domElement);
  window.addEventListener('resize', function(){
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  });

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 12000);
  camera.position.set(0,0,0);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .08;
  controls.autoRotate = false; controls.autoRotateSpeed = .5;
  controls.target.set(0,0,-200); controls.enabled = false;
  controls.maxPolarAngle = Math.PI;

  var btnAuto = document.getElementById('btnAuto'), btnReset = document.getElementById('btnReset');
  btnAuto.addEventListener('click',function(){controls.autoRotate=!controls.autoRotate;btnAuto.classList.toggle('active')});
  btnReset.addEventListener('click',function(){camera.position.set(0,80,250);controls.target.set(0,0,0);controls.update()});

  // фон
  (function(){
    var n = 15000, p = new Float32Array(n*3), c = new Float32Array(n*3), sz = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var t = Math.random()*Math.PI*2, f = Math.acos(2*Math.random()-1), r = 2000+Math.random()*10000;
      p[i*3] = r*Math.sin(f)*Math.cos(t); p[i*3+1] = r*Math.sin(f)*Math.sin(t); p[i*3+2] = r*Math.cos(f);
      var br = .2+Math.random()*.8; c[i*3] = br; c[i*3+1] = br; c[i*3+2] = br*.85+Math.random()*.15;
      sz[i] = .3+Math.random()*2.5;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p,3));
    g.setAttribute('color', new THREE.BufferAttribute(c,3));
    g.setAttribute('size', new THREE.BufferAttribute(sz,1));
    var m = new THREE.PointsMaterial({size:2, transparent:true, opacity:.5,
      blending:THREE.AdditiveBlending, depthWrite:false, sizeAttenuation:true, vertexColors:true});
    scene.add(new THREE.Points(g,m));
  })();

  setupTunnel();
  setupGalaxy();
  setupCards();
  setupStarHeart();
  setupUpdate();
}
