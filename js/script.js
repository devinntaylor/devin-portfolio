
const THEME_CLASSES = ['', 'theme-ethereal', 'theme-pastel'];
const MODE_CLASSES = ['', 'mode-light']; // '' = dark, 'mode-light' = light

const themeBtn = document.getElementById('theme-toggle');
const modeBtn = document.getElementById('mode-toggle');

// Load saved prefs
let themeIdx = Number(localStorage.getItem('theme-idx'));
if (!Number.isFinite(themeIdx)) themeIdx = 0;
let modeIdx = Number(localStorage.getItem('mode-idx')); // 0=dark,1=light
if (!Number.isFinite(modeIdx)) modeIdx = 0;

applyTheme(themeIdx);
applyMode(modeIdx);

themeBtn?.addEventListener('click', () => {
  themeIdx = (themeIdx + 1) % THEME_CLASSES.length;
  applyTheme(themeIdx);
});

modeBtn?.addEventListener('click', () => {
  modeIdx = modeIdx === 0 ? 1 : 0;
  applyMode(modeIdx);
});

function applyTheme(idx){
  document.documentElement.classList.remove(...THEME_CLASSES);
  if(idx>0) document.documentElement.classList.add(THEME_CLASSES[idx]);
  localStorage.setItem('theme-idx', String(idx));
  if(themeBtn){ themeBtn.textContent = 'Theme: ' + ['Default','Ethereal','Pastel'][idx]; }
}

function applyMode(idx){
  document.documentElement.classList.remove(...MODE_CLASSES);
  if(idx>0) document.documentElement.classList.add(MODE_CLASSES[idx]);
  localStorage.setItem('mode-idx', String(idx));
  if(modeBtn){ modeBtn.textContent = 'Mode: ' + (idx===0 ? 'Dark' : 'Light'); }
}

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if(!id || id==='#') return;
    const el = document.querySelector(id);
    if(!el) return;
    e.preventDefault();
    el.scrollIntoView({behavior:'smooth'});
    history.replaceState(null, '', id);
  });
});
