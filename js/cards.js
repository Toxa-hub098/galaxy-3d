// ========== КАРТОЧКИ ==========
function setupCards() {
  cardAllPhrases = [
    'Ты моя чучука','Ты чуня','Моё золотце','Спасибо тебе за все',
    'Спасибо за все моменты','Спасибо за поддержку твою','Лисичка моя',
    'Лисья мордочка','Каринка ДУУРИИИЛКААА','Сплетница','ТЫ лучшая',
    'Звездочка на небе','Блядюка)','Пенсия пляшет','С первым нашим месяцем',
    'Целый месяц меня терпишь','ЛЮБЛЮ ТЕБЯ','Обожаю и ценю'
  ];
  cw = 256; ch = 128;
  cardDrawCard = function(cv, c2d, text, cursor) {
    c2d.clearRect(0, 0, cw, ch);
    c2d.fillStyle = 'rgba(40,15,50,0.6)';
    c2d.beginPath(); c2d.moveTo(20,8); c2d.lineTo(cw-8-20,8);
    c2d.quadraticCurveTo(cw-8,8,cw-8,20); c2d.lineTo(cw-8,ch-8-20);
    c2d.quadraticCurveTo(cw-8,ch-8,cw-8-20,ch-8); c2d.lineTo(20,ch-8);
    c2d.quadraticCurveTo(8,ch-8,8,ch-8-20); c2d.lineTo(8,20);
    c2d.quadraticCurveTo(8,8,20,8); c2d.closePath(); c2d.fill();
    c2d.strokeStyle = 'rgba(255,150,200,0.3)'; c2d.lineWidth = 2; c2d.stroke();
    c2d.fillStyle = 'rgba(255,220,240,0.9)';
    var display = text + (cursor ? '|' : '');
    var fs = display.length > 13 ? 18 : display.length > 9 ? 22 : 28;
    c2d.font = 'bold ' + fs + 'px "Segoe UI",Arial,sans-serif';
    c2d.textAlign = 'center'; c2d.textBaseline = 'middle'; c2d.fillText(display, cw/2, ch/2);
  };
  (function(){
    cardGroup = new THREE.Group(); scene.add(cardGroup);
    var numCards = 12;
    for (var i = 0; i < numCards; i++) {
      var cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      var c2d = cv.getContext('2d');
      var sel = Math.floor(Math.random() * cardAllPhrases.length);
      var tex = new THREE.CanvasTexture(cv);
      var mat = new THREE.SpriteMaterial({map:tex, transparent:true, depthWrite:false, opacity:0});
      var spr = new THREE.Sprite(mat);
      var a = Math.random() * Math.PI * 2;
      var r = 50 + Math.random() * 250;
      var yOff = (Math.random() - 0.5) * 160;
      spr.position.set(Math.cos(a) * r, heartY + yOff, Math.sin(a) * r);
      spr.scale.set(55, 28, 1);
      cardGroup.add(spr); cards.push(spr);
      cardData.push({
        spr:spr, mat:mat, tex:tex, cv:cv, ctx:c2d,
        curText:cardAllPhrases[sel],
        nextText:cardAllPhrases[(sel+1+Math.floor(Math.random()*(cardAllPhrases.length-1)))%cardAllPhrases.length],
        revealed:0, state:'typing', timer:0, cursorOn:true, cursorTimer:0
      });
      cardDrawCard(cv, c2d, '', true);
    }
  })();
}
