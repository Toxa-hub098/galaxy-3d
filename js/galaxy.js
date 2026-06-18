// ========== ГАЛАКТИКА ==========
function setupGalaxy() {
  var PA = 140000;
  var pos = new Float32Array(PA*3), col = new Float32Array(PA*3), sizes = new Float32Array(PA);
  var idx = 0, SIG = 280;

  function addS(x,y,z,r,g,b,s){pos[idx*3]=x;pos[idx*3+1]=y;pos[idx*3+2]=z;col[idx*3]=r;col[idx*3+1]=g;col[idx*3+2]=b;sizes[idx]=s;idx++}
  function gauss(d){return Math.exp(-d*d/(2*SIG*SIG))}

  for(var i=0;i<65000;i++){var d=500*Math.pow(Math.random(),.35);var a=Math.random()*Math.PI*2;var h=(Math.random()-.5)*(12+d*.02);var fade=gauss(d);var t=Math.random();var r,g,b
  if(t<.5){r=.4+Math.random()*.3;g=.5+Math.random()*.3;b=.7+Math.random()*.3}else if(t<.75){r=.8+Math.random()*.2;g=.7+Math.random()*.3;b=.4+Math.random()*.3}else{r=1;g=.8+Math.random()*.2;b=.5+Math.random()*.3}
  addS(d*Math.cos(a),h,d*Math.sin(a),r,g,b,Math.max(.1,(.3+Math.random()*2.5)*fade))}
  var tw=.0065;
  for(var i=0;i<30000;i++){var arm=Math.floor(Math.random()*4);var off=arm*Math.PI/2;var d=60+Math.pow(Math.random(),.5)*500;var a=off+(Math.random()-.5)*.5+d*tw;var h=(Math.random()-.5)*(10+d*.018);var fade=gauss(d);var t=Math.random();var r,g,b
  if(t<.6){r=.3+Math.random()*.3;g=.5+Math.random()*.3;b=.9+Math.random()*.1}else if(t<.8){r=.9+Math.random()*.1;g=.7+Math.random()*.2;b=.6+Math.random()*.2}else{r=.3+Math.random()*.3;g=.3+Math.random()*.3;b=.5+Math.random()*.3}
  addS(d*Math.cos(a),h,d*Math.sin(a),r,g,b,Math.max(.1,(.3+Math.random()*3.5)*fade))}
  for(var i=0;i<16000;i++){var d=Math.pow(Math.random(),.6)*130;var a=Math.random()*Math.PI*2;var p=Math.acos(2*Math.random()-1);var x=d*Math.sin(p)*Math.cos(a);var y=d*Math.cos(p)*.9;var z=d*Math.sin(p)*Math.sin(a);var fade=gauss(d);var t=Math.random();var r,g,b
  if(t<.5){r=.7+Math.random()*.3;g=.6+Math.random()*.3;b=.5+Math.random()*.3}else if(t<.8){r=.85+Math.random()*.15;g=.75+Math.random()*.2;b=.65+Math.random()*.25}else{r=.9+Math.random()*.1;g=.8+Math.random()*.2;b=.7+Math.random()*.3}
  addS(x,y,z,r,g,b,(.4+Math.random()*2.5)*fade)}
  for(var i=0;i<18000;i++){var d=150+Math.pow(Math.random(),.5)*650;var a=Math.random()*Math.PI*2;var p=Math.acos(2*Math.random()-1);var x=d*Math.sin(p)*Math.cos(a);var y=d*Math.cos(p)*1.0;var z=d*Math.sin(p)*Math.sin(a);var fade=gauss(d)*.6;var t=Math.random();var r,g,b
  if(t<.5){r=.6+Math.random()*.2;g=.4+Math.random()*.2;b=.2+Math.random()*.2}else{r=.3+Math.random()*.3;g=.25+Math.random()*.3;b=.2+Math.random()*.3}
  addS(x,y,z,r,g,b,(.15+Math.random()*1.4)*fade)}
  for(var i=0;i<4000;i++){var d=80+Math.random()*480;var a=Math.random()*Math.PI*2;var h=(Math.random()-.5)*18;var dc=.015+Math.random()*.05;var fade=gauss(d)
  addS(d*Math.cos(a),h,d*Math.sin(a),dc,dc,dc,(1.5+Math.random()*10)*fade)}
  for(var i=0;i<100;i++){var d=40+Math.random()*450;var a=Math.random()*Math.PI*2;var h=(Math.random()-.5)*15;var fade=gauss(d);var t=Math.random();var r,g,b
  if(t<.4){r=.8+Math.random()*.2;g=.85+Math.random()*.15;b=1}else if(t<.7){r=1;g=.9+Math.random()*.1;b=.7+Math.random()*.2}else{r=1;g=.7+Math.random()*.3;b=.7+Math.random()*.3}
  addS(d*Math.cos(a),h,d*Math.sin(a),r,g,b,(3+Math.random()*8)*fade)}
  console.log('stars:',idx);

  var geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos,3));
  geo.setAttribute('color', new THREE.BufferAttribute(col,3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes,1));
  mat = new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0}, uTex:{value:starTex}, uOpacity:{value:0}},
    vertexShader:'attribute float size;varying vec3 vColor;uniform float uTime;void main(){vColor=color;vec4 mvPos=modelViewMatrix*vec4(position,1.0);float tw=.7+.3*sin(uTime*1.8+position.x*.03+position.z*.03);gl_PointSize=size*tw*(300.0/-mvPos.z);gl_Position=projectionMatrix*mvPos;}',
    fragmentShader:'uniform sampler2D uTex;uniform float uOpacity;varying vec3 vColor;void main(){vec4 tex=texture2D(uTex,gl_PointCoord);if(tex.a<.01)discard;gl_FragColor=vec4(vColor,tex.a*uOpacity);}',
    transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, vertexColors:true
  });
  galaxy = new THREE.Points(geo,mat); galaxy.rotation.x = .4; scene.add(galaxy);

  // свечение ядра
  glowTex = (function(){
    var s = 256; var c = document.createElement('canvas'); c.width = c.height = s;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(s/2, s/2, 0, s/2, s/2, s/2);
    g.addColorStop(0, 'rgba(220,230,255,0.5)'); g.addColorStop(.1, 'rgba(200,210,255,0.25)');
    g.addColorStop(.3, 'rgba(180,190,255,0.1)'); g.addColorStop(.6, 'rgba(150,160,255,0.02)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0,0,s,s);
    return new THREE.CanvasTexture(c);
  })();
  glowMat = new THREE.SpriteMaterial({map:glowTex, transparent:true,
    blending:THREE.AdditiveBlending, depthWrite:false, opacity:0});
  glowSprite = new THREE.Sprite(glowMat);
  glowSprite.scale.set(180, 180, 1);
  scene.add(glowSprite);
}
