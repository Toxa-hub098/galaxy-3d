// ========== АУДИО ==========
var audioEl, audioPlaying = false, audioMuted = false, audioBtn;

function setupAudio() {
  if (audioPlaying) return;
  audioEl = new Audio('skriptonit-jeto-ljubov.mp3');
  audioEl.loop = true;
  audioEl.volume = 0.5;

  audioBtn = document.getElementById('btnAudio');

  try {
    var p = audioEl.play();
    if (p !== undefined) {
      p.then(function(){
        audioPlaying = true;
        if (audioBtn) {
          audioBtn.textContent = 'музыка вкл';
          audioBtn.classList.add('active');
        }
      }).catch(function(e){
        audioPlaying = false;
        if (audioBtn) {
          audioBtn.textContent = 'музыка \u2716';
          audioBtn.classList.remove('active');
        }
      });
    }
  } catch(e) {
    if (audioBtn) {
      audioBtn.textContent = 'музыка \u2716';
      audioBtn.classList.remove('active');
    }
  }

  if (audioBtn) {
    audioBtn.onclick = function(){
      if (!audioPlaying) {
        try {
          var p = audioEl.play();
          if (p !== undefined) p.then(function(){ audioPlaying = true; audioBtn.textContent = 'музыка вкл'; audioBtn.classList.add('active'); audioMuted = false; audioEl.volume = 0.5; }).catch(function(){});
        } catch(e) {}
        return;
      }
      audioMuted = !audioMuted;
      audioEl.volume = audioMuted ? 0 : 0.5;
      audioBtn.textContent = audioMuted ? 'музыка выкл' : 'музыка вкл';
      audioBtn.classList.toggle('active');
    };
  }
}
