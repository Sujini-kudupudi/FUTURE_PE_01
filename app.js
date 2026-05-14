/* ============================================================
   MediQuick – app.js
   ============================================================ */

/* ---- Nav scroll behaviour ---- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

/* ---- Hamburger menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

/* ---- Modal ---- */
const overlay = document.getElementById('modalOverlay');

function openModal() {
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  // set min datetime to now
  const dt = document.getElementById('mDate');
  if (dt) dt.min = new Date().toISOString().slice(0,16);
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// expose globally for onclick attrs
window.openModal  = openModal;
window.closeModal = closeModal;

/* ---- Toast ---- */
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');

function showToast(msg = 'Done!', duration = 3500) {
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ---- Form submissions ---- */
function handleForm(formId, successMsg) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Basic HTML5 validation
    if (!form.checkValidity()) { form.reportValidity(); return; }
    closeModal();
    showToast(successMsg);
    form.reset();
  });
}

handleForm('modalForm',   'Appointment booked! We'll confirm within minutes.');
handleForm('bookingForm', 'Appointment booked! We'll confirm within minutes.');
handleForm('contactForm', 'Message sent! Our team will reply within 24 hours.');

/* ---- Set min datetime for inline booking form ---- */
const bDate = document.getElementById('bDate');
if (bDate) bDate.min = new Date().toISOString().slice(0,16);

/* ---- Scroll animations (Intersection Observer) ---- */
const animEls = document.querySelectorAll('[data-animate]');

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animEls.forEach(el => io.observe(el));

/* ---- Animated counters ---- */
function animateCounter(el, target) {
  const suffix = target >= 1000 ? 'k+' : '+';
  const displayTarget = target >= 1000 ? target / 1000 : target;
  let current = 0;
  const step = displayTarget / 60;
  const interval = setInterval(() => {
    current = Math.min(current + step, displayTarget);
    el.textContent = (Number.isInteger(displayTarget)
      ? Math.floor(current)
      : current.toFixed(0)) + suffix;
    if (current >= displayTarget) clearInterval(interval);
  }, 16);
}

const statEls = document.querySelectorAll('.stat-num[data-count]');
const statIO  = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, parseInt(entry.target.dataset.count, 10));
      statIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statEls.forEach(el => statIO.observe(el));

/* ---- Smooth active nav link ---- */
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--primary-c)';
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionIO.observe(s));
