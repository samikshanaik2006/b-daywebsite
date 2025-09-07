// script.js

const playBtn = document.getElementById('play-btn');
const audio = document.getElementById('birthday-audio');

playBtn.addEventListener('click', () => {
  if(audio.paused) {
    audio.play();
    playBtn.textContent = 'Pause Music';
  } else {
    audio.pause();
    playBtn.textContent = 'Play Music';
  }
});
