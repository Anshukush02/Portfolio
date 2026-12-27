

// Dark / Light mode toggle
const root = document.documentElement;
const lightBtn = document.getElementById('lightBtn');
const darkBtn = document.getElementById('darkBtn');

function setTheme(theme) {
  root.dataset.theme = theme;
  lightBtn.classList.toggle('on', theme === 'light');
  darkBtn.classList.toggle('on', theme === 'dark');
}

lightBtn.onclick = () => setTheme('light');
darkBtn.onclick = () => setTheme('dark');

// Scroll karne par navbar ka active link badle
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// 1. Typing effect
const roles = ['BCA Student', 'Software Developer', 'AI Enthusiast'];
const typingEl = document.getElementById('typing');
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typingEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; setTimeout(type, 1200); return; }
  else if (c > 0) c--;
  else { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// 2. Scroll reveal
const revealEls = document.querySelectorAll('.section');
revealEls.forEach(el => el.classList.add('reveal'));
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObs.observe(el));

// 3. Stats counter
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const step = Math.ceil(target / 50);
    let n = 0;
    const t = setInterval(() => {
      n = Math.min(n + step, target);
      el.textContent = n + suffix;
      if (n >= target) clearInterval(t);
    }, 30);
    countObs.unobserve(el);
  });
});
document.querySelectorAll('.stats b[data-target]').forEach(el => countObs.observe(el));

// 4. Scroll progress bar
const bar = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / h * 100) + '%';
});


// Timeline: points ek ek karke fill hote hain
const timeline = document.querySelector('.timeline');
const points = document.querySelectorAll('.timeline li');

const tlObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;

    points.forEach((li, i) => {
      setTimeout(() => {
        li.classList.add('active');
        // line is point ke dot tak bhar do
        timeline.style.setProperty('--fill', (li.offsetTop + 29) + 'px');
      }, i * 800);
    });

    tlObs.unobserve(timeline);
  });
}, { threshold: 0.4 });

tlObs.observe(timeline);
// Skills cards: scroll karne par ek ek karke aate hain
const skBox = document.querySelector('.sk-box');
if (skBox) {
  skBox.querySelectorAll('.sk-card').forEach((c, i) =>
    c.style.setProperty('--d', i * 0.15 + 's'));
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      skBox.classList.add('show');
      obs.disconnect();
    }
  }, { threshold: 0.25 }).observe(skBox);
}

// Har box ke cards scroll karne par ek ek karke aate hain
document.querySelectorAll('.sk-box').forEach(box => {
  box.querySelectorAll('.sk-card').forEach((c, i) =>
    c.style.setProperty('--d', i * 0.15 + 's'));
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      box.classList.add('show');
      obs.disconnect();
    }
  }, { threshold: 0.2 }).observe(box);
});

// ===== Modern animations =====

// 5. Card spotlight: mouse ki position card ko do
document.querySelectorAll('.sk-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});



// 7. Navbar: scroll par blur class lagao
const navbarEl = document.querySelector('.navbar');
addEventListener('scroll', () => {
  navbarEl.classList.toggle('scrolled', scrollY > 20);
}, { passive: true });