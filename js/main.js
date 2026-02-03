window.onload = () => {
  VANTA.FOG({
    el: "#vanta-bg",
    mouseControls: true,
    touchControls: true,
    highlightColor: 0xb400ff,
    midtoneColor: 0xff1f00,
    lowlightColor: 0xff1f00,
    baseColor: 0x70daf2,
    blurFactor: 0.6,
    speed: 0.7,
    zoom: 1.0
  });
};


const hamburger = document.getElementById('hamburger');
const sideMenu = document.getElementById('sideMenu');
const overlay = document.getElementById('menuOverlay');

function openMenu() {
  sideMenu.classList.add('open');
  overlay.classList.add('show');
  hamburger.classList.add('active');
}

function closeMenu() {
  sideMenu.classList.remove('open');
  overlay.classList.remove('show');
  hamburger.classList.remove('active');
}

hamburger.addEventListener('click', () => {
  if (sideMenu.classList.contains('open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
  }
});
