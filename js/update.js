// ========== ЛОГИКА ==========
function setupUpdate() {
  camTarget = new THREE.Vector3(0, 80, 250);

  function update(dt) {
    var time = performance.now() / 1000;
    if (phase === 0) {
      tunnelTime += dt; updTunnel(dt, 1);
      if (tunnelTime >= TDUR) { phase = 1; tunnelActive = false; saveStartPositions(); }
    } else if (phase === 1) {
      transP += dt / TRDUR;
      if (transP >= 1) { transP = 1; phase = 2; controls.enabled = true; }
      var st = transP * transP * (3 - 2 * transP);
      var p = tP;
      for (var i = 0; i < TC; i++) {
        p[i*3] = startP[i*3] + (hPos[i*3] - startP[i*3]) * st;
        p[i*3+1] = startP[i*3+1] + (hPos[i*3+1] - startP[i*3+1]) * st;
        p[i*3+2] = startP[i*3+2] + (hPos[i*3+2] - startP[i*3+2]) * st;
      }
      tunnel.geometry.attributes.position.needsUpdate = true;
    }
    var tp = phase===0 ? 0 : phase===1 ? transP : 1;
    var stp = tp*tp*(3-2*tp);
    tM.opacity = Math.max(0, 1 - stp * 0.9) + (phase===2 ? 0.85 : 0);
    mat.uniforms.uTime.value = time; mat.uniforms.uOpacity.value = stp;
    galaxy.rotation.y += dt * .025;
    glowMat.opacity = Math.max(0, (stp - .1) * 1.1);
    if (cardGroup) {
      cardGroup.rotation.y += dt * .025;
      for (var ci = 0; ci < cards.length; ci++) {
        var cd = cardData[ci];
        cd.mat.opacity = stp * 0.85;
        if (stp > 0.3) {
          cd.cursorTimer += dt;
          if (cd.cursorTimer > 0.5) { cd.cursorTimer = 0; cd.cursorOn = !cd.cursorOn; }
          if (cd.state === 'typing') {
            cd.timer += dt;
            if (cd.timer > 0.06) {
              cd.timer = 0;
              cd.revealed = Math.min(cd.revealed + 1, cd.curText.length);
              cardDrawCard(cd.cv, cd.ctx, cd.curText.slice(0, cd.revealed), cd.revealed < cd.curText.length);
              cd.tex.needsUpdate = true;
              if (cd.revealed >= cd.curText.length) { cd.state = 'waiting'; cd.timer = 0; }
            }
          } else if (cd.state === 'waiting') {
            cd.timer += dt;
            if (cd.timer > 4) {
              cd.curText = cd.nextText;
              do { cd.nextText = cardAllPhrases[Math.floor(Math.random() * cardAllPhrases.length)]; } while (cd.nextText === cd.curText);
              cd.revealed = 0; cd.state = 'typing'; cd.timer = 0;
              cardDrawCard(cd.cv, cd.ctx, '', true);
              cd.tex.needsUpdate = true;
            }
          }
        }
      }
    }
    if (starHeart) starHeart.material.opacity = stp * 0.6;
    if (phase === 0) { camera.position.set(0,2,0); controls.target.set(0,0,-200); }
    else if (phase === 1) { camera.position.lerpVectors(new THREE.Vector3(0,2,0), camTarget, stp); controls.target.set(0,0,0); }
    controls.update(); renderer.render(scene, camera);
  }

  var lastT = performance.now();
  function frame(t){var dt=Math.min((t-lastT)/1000,.05);lastT=t;update(dt);requestAnimationFrame(frame)}
  requestAnimationFrame(frame);
}
