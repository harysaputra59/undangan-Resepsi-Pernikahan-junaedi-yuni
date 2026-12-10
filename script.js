const openButton = document.getElementById('openInvitation');
const cover = document.getElementById('cover');
const invitation = document.getElementById('invitation');
const musicControl = document.getElementById('musicControl');
const audio = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicFile = document.getElementById('musicFile');
let objectUrl = null;
audio.volume = 0.58;

openButton.addEventListener('click', async () => {
  cover.classList.add('hidden');
  invitation.classList.remove('hidden');
  musicControl.classList.remove('hidden');
  window.scrollTo({top: 0, behavior: 'smooth'});
  try { await audio.play(); musicToggle.textContent = '♫'; } catch (_) { musicToggle.textContent = '▶'; }
});

musicFile.addEventListener('change', () => {
  const file = musicFile.files && musicFile.files[0];
  if (!file) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  audio.src = objectUrl;
  audio.play().then(() => musicToggle.textContent = '♫').catch(() => {
    alert('Lagu sudah dipilih. Tekan tombol ♫ untuk memutar musik.');
  });
});

musicToggle.addEventListener('click', async () => {
  if (!audio.src) {
    musicFile.click();
    return;
  }
  if (audio.paused) {
    try { await audio.play(); musicToggle.textContent = '♫'; } catch (_) {}
  } else {
    audio.pause();
    musicToggle.textContent = 'Ⅱ';
  }
});

const weddingDate = new Date('2026-12-26T09:00:00+07:00').getTime();
function updateCountdown() {
  const distance = weddingDate - Date.now();
  const safe = Math.max(0, distance);
  document.getElementById('days').textContent = String(Math.floor(safe / 86400000)).padStart(2,'0');
  document.getElementById('hours').textContent = String(Math.floor((safe % 86400000) / 3600000)).padStart(2,'0');
  document.getElementById('minutes').textContent = String(Math.floor((safe % 3600000) / 60000)).padStart(2,'0');
  document.getElementById('seconds').textContent = String(Math.floor((safe % 60000) / 1000)).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Nama tamu dapat diisi melalui tautan: ?to=Nama%20Tamu
const guest = new URLSearchParams(location.search).get('to');
if (guest) document.getElementById('guestName').textContent = guest;
