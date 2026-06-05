const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => { const open = navLinks.classList.toggle('open'); navToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); });
document.querySelectorAll('.nav-links a').forEach(link => { link.addEventListener('click', () => navLinks.classList.remove('open')); });
const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }); }, { threshold: 0.14 });
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
const glow = document.querySelector('.page-glow');
window.addEventListener('pointermove', (event) => { if (!glow) return; glow.style.left = event.clientX + 'px'; glow.style.top = event.clientY + 'px'; });
const tiltCard = document.querySelector('[data-tilt]');
tiltCard?.addEventListener('pointermove', (event) => { const rect = tiltCard.getBoundingClientRect(); const x = event.clientX - rect.left; const y = event.clientY - rect.top; const rotateX = ((y / rect.height) - 0.5) * -8; const rotateY = ((x / rect.width) - 0.5) * 8; tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`; });
tiltCard?.addEventListener('pointerleave', () => { tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
document.querySelectorAll('.accordion-btn').forEach((button) => { button.addEventListener('click', () => { button.classList.toggle('active'); const panel = button.nextElementSibling; panel.classList.toggle('open'); }); });
function createSpiceDot() { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const dot = document.createElement('span'); dot.className = 'spice-dot'; dot.style.left = Math.random() * 100 + 'vw'; dot.style.bottom = '-16px'; dot.style.width = 5 + Math.random() * 7 + 'px'; dot.style.height = dot.style.width; dot.style.animationDuration = 5 + Math.random() * 6 + 's'; document.body.appendChild(dot); setTimeout(() => dot.remove(), 11000); }
setInterval(createSpiceDot, 900);
