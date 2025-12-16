function criarEstrela() {
const s = document.createElement('span');
const size = Math.random() * 3 + 2;


s.style.position = 'absolute';
s.style.width = size + 'px';
s.style.height = size + 'px';
s.style.borderRadius = '50%';
s.style.background = '#fff';
s.style.left = Math.random() * 100 + 'vw';
s.style.top = '100vh';
s.style.opacity = Math.random() * 0.6;


document.getElementById('background').appendChild(s);


s.animate([
{ transform: 'translateY(0)' },
{ transform: 'translateY(-120vh)' }
], {
duration: 12000,
easing: 'linear'
});


setTimeout(() => s.remove(), 12000);
}


setInterval(criarEstrela, 250);