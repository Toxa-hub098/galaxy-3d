// ========== АУДИО ==========
var audioEl, audioPlaying = false, audioMuted = false, audioBtn, audioLoaded = false;

function setupAudio() {
  if (audioPlaying) return;
  audioBtn = document.getElementById('btnAudio');
  if (audioBtn) { audioBtn.textContent = 'музыка...'; audioBtn.classList.remove('active'); }

  audioEl = new Audio();
  audioEl.loop = true;
  audioEl.volume = 0.5;

  audioEl.addEventListener('canplaythrough', function(){
    audioLoaded = true;
    try {
      var p = audioEl.play();
      if (p !== undefined) p.then(function(){
        audioPlaying = true;
        if (audioBtn) { audioBtn.textContent = 'музыка вкл'; audioBtn.classList.add('active'); }
      }).catch(function(){
        if (audioBtn) { audioBtn.textContent = '✖ нет звука'; audioBtn.classList.remove('active'); }
      });
    } catch(e) {
      if (audioBtn) { audioBtn.textContent = '✖ нет звука'; audioBtn.classList.remove('active'); }
    }
  });

  audioEl.addEventListener('error', function(){
    if (audioBtn) { audioBtn.textContent = '✖ нет файла'; audioBtn.classList.remove('active'); }
  });

  audioEl.src = 'skriptonit-jeto-ljubov.mp3';
  audioEl.load();

  if (audioBtn) {
    audioBtn.onclick = function(){
      if (!audioLoaded) { return; }
      if (!audioPlaying) {
        try {
          var p = audioEl.play();
          if (p !== undefined) p.then(function(){ audioPlaying = true; audioMuted = false; audioEl.volume = 0.5; if (audioBtn) { audioBtn.textContent = 'музыка вкл'; audioBtn.classList.add('active'); } }).catch(function(){});
        } catch(e) {}
        return;
      }
      audioMuted = !audioMuted;
      audioEl.volume = audioMuted ? 0 : 0.5;
      if (audioBtn) {
        audioBtn.textContent = audioMuted ? 'музыка выкл' : 'музыка вкл';
        audioBtn.classList.toggle('active');
      }
    };
  }
}
