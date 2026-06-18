// ========== АУДИО ==========
var audioEl, audioPlaying = false, audioMuted = false, audioBtn;

function setupAudio() {
  if (audioPlaying) return;
  audioEl = new Audio('skriptonit-jeto-ljubov.mp3');
  audioEl.loop = true;
  audioEl.volume = 0.5;
  audioEl.play();
  audioPlaying = true;

  audioBtn = document.getElementById('btnAudio');
  if (audioBtn) {
    audioBtn.textContent = 'музыка вкл';
    audioBtn.classList.add('active');
    audioBtn.onclick = function(){
      audioMuted = !audioMuted;
      audioEl.volume = audioMuted ? 0 : 0.5;
      audioBtn.textContent = audioMuted ? 'музыка выкл' : 'музыка вкл';
      audioBtn.classList.toggle('active');
    };
  }
}
