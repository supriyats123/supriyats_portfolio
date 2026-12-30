
// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach((el) => observer.observe(el));

// Cursor glow effect
const cursorMotionQuery = window.matchMedia('(pointer: fine)');
const cursorFollower = document.querySelector('.cursor-follower');
const cursorState = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false,
  rafId: null
};

const followerState = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false,
  rafId: null
};

function updateCursorEffect() {
  document.documentElement.style.setProperty('--cursor-x', `${cursorState.x}px`);
  document.documentElement.style.setProperty('--cursor-y', `${cursorState.y}px`);
  document.documentElement.style.setProperty('--cursor-active', cursorState.active ? '1' : '0');
  cursorState.rafId = null;
}

function updateFollowerPosition() {
  if (!cursorFollower) {
    return;
  }

  followerState.x += (cursorState.x - followerState.x) * 0.12;
  followerState.y += (cursorState.y - followerState.y) * 0.12;

  cursorFollower.style.left = `${followerState.x}px`;
  cursorFollower.style.top = `${followerState.y}px`;
  cursorFollower.style.opacity = cursorState.active ? '1' : '0';

  if (cursorState.active) {
    followerState.rafId = requestAnimationFrame(updateFollowerPosition);
  } else {
    followerState.rafId = null;
    cursorFollower.classList.remove('is-visible');
  }
}

if (cursorMotionQuery.matches) {
  document.addEventListener('pointermove', (event) => {
    cursorState.x = event.clientX;
    cursorState.y = event.clientY;
    cursorState.active = true;

    if (cursorFollower) {
      cursorFollower.classList.add('is-visible');
    }

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }

    if (!followerState.rafId) {
      followerState.rafId = requestAnimationFrame(updateFollowerPosition);
    }
  }, { passive: true });

  document.addEventListener('pointerdown', () => {
    if (cursorFollower) {
      cursorFollower.classList.add('is-active');
    }
  });

  document.addEventListener('pointerup', () => {
    if (cursorFollower) {
      cursorFollower.classList.remove('is-active');
    }
  });

  document.addEventListener('pointerleave', () => {
    cursorState.active = false;

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }
  });

  window.addEventListener('blur', () => {
    cursorState.active = false;

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }
  });
}

// Active nav
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
const navToggleIcon = navToggle ? navToggle.querySelector('svg') : null;

function setNavOpen(isOpen) {
  if (!nav || !navToggle || !navToggleIcon) {
    return;
  }

  nav.classList.toggle('nav-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggleIcon.innerHTML = isOpen ? '<path d="M5 3.600 3.600 5 10.600 12l-7 7L5 20.400l7-7 7 7 1.400-1.400-7-7 7-7L19 3.600l-7 7z"/>' : '<path d="M3 5h18v2H3zM3 11h18v2H3zM3 17h18v2H3z"/>';
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    setNavOpen(!nav.classList.contains('nav-open'));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      setNavOpen(false);
    }
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    setNavOpen(false);
  }
});

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });

  navLinks.forEach((a) => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#fff' : '';
  });
});

// Resume download hook
const resumeDownloadLink = document.getElementById('download-resume');
if (resumeDownloadLink) {
  resumeDownloadLink.addEventListener('click', () => {
    // The download attribute on the anchor performs the download.
  });
}

const projectData = {
  'project-one': {
    title: 'Respira - Asthma Self-Management App',
    problem: 'Respira is an asthma self-management web app. Patients can log attacks, track medication, monitor air quality, trigger an emergency SOS (108) and run a prototype AI-based risk check. Includes authentication and patient profiles.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/supriyats123/Respira-App',
    live: 'https://respira-ai-wccn.onrender.com',
    snapshot: ''
  },
  'project-two': {
    title: 'MoodLift - Mood-Based Music Recommender',
    problem: 'MoodLift recommends songs in six languages (English, Hindi, Telugu, Tamil, Malayalam and Kannada) based on your mood. Choose from 8 moods, describe how you feel in chat mode, or use your camera for facial emotion detection with DeepFace and OpenCV. Each recommendation links to the track on Spotify.',
    tech: ['Python', 'Flask', 'DeepFace', 'OpenCV', 'JavaScript', 'Docker'],
    github: 'https://github.com/supriyats123/MoodLift',
    live: 'https://moodlift-p219.onrender.com/',
    snapshot: ''
  },
  'project-three': {
    title: 'Personal Portfolio',
    problem: 'My personal portfolio website. A responsive, animated one-page site that showcases my projects, skills, certifications and journey as a full stack developer, deployed on Vercel.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    github: 'https://github.com/supriyats123/my_portfolio',
    live: 'https://supriya-portfolio-five.vercel.app',
    snapshot: ''
  },
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('project-modal-title');
const modalProblem = document.getElementById('project-modal-problem');
const modalTech = document.getElementById('project-modal-tech');
const modalLinks = document.getElementById('project-modal-links');
const modalSnapshotWrap = document.getElementById('project-modal-snapshot');
const modalSnapshotImg = document.getElementById('project-modal-snapshot-img');

function openProjectModal(projectKey) {
  const project = projectData[projectKey];
  if (!project || !modal) {
    return;
  }

  modalTitle.textContent = project.title;
  modalProblem.textContent = project.problem;
  modalTech.innerHTML = project.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join('');
  if (modalSnapshotWrap && modalSnapshotImg) {
    modalSnapshotImg.onload = () => {
      modalSnapshotWrap.hidden = false;
    };
    modalSnapshotImg.onerror = () => {
      modalSnapshotWrap.hidden = true;
      modalSnapshotImg.removeAttribute('src');
    };
    modalSnapshotWrap.hidden = !project.snapshot;
    if (project.snapshot) {
      modalSnapshotImg.src = project.snapshot;
      modalSnapshotImg.alt = `${project.title} project snapshot`;
    }
  }
  modalLinks.innerHTML = `
    <a class="project-modal-link github" href="${project.github}" target="_blank" rel="noreferrer"><svg class="ico" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A11.500 11.500 0 0 0 23.500 12C23.500 5.700 18.300.5 12 .5z"/></svg> GitHub</a>
    ${project.live ? `<a class="project-modal-link live" href="${project.live}" target="_blank" rel="noreferrer"><svg class="ico" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M14 3h7v7h-2V6.400l-8.300 8.300-1.400-1.400L17.600 5H14zM5 5h6v2H5v12h12v-6h2v8H3V5z"/></svg> Live</a>` : ''}
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProjectModal() {
  if (!modal) {
    return;
  }
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.project-card[data-project]').forEach((card) => {
  card.addEventListener('click', (event) => {
    const clickedLink = event.target.closest('a');
    if (clickedLink) {
      return;
    }
    openProjectModal(card.dataset.project);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-modal]')) {
      closeProjectModal();
    }
  });
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeProjectModal();
  }
});

// Floating icons parallax and cursor interaction
const photoWrap = document.querySelector('.hero-photo-wrap');
const floatingIcons = document.querySelectorAll('.floating-icon');
if (photoWrap && floatingIcons.length) {
  photoWrap.addEventListener('mousemove', (e) => {
    const rect = photoWrap.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    floatingIcons.forEach((el, i) => {
      const factor = 0.02 + i * 0.015;
      el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
  photoWrap.addEventListener('mouseleave', () => {
    floatingIcons.forEach(el => el.style.transform = '');
  });
}

(function () {
  var btn = document.getElementById('copy-email');
  var note = document.getElementById('copy-note');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var email = btn.getAttribute('data-email');
    var done = function () { btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = 'Copy email address'; }, 1800); };
    var fallback = function () {
      var r = document.createRange(); r.selectNodeContents(note);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); done(); } catch (e) {}
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, fallback);
    } else { fallback(); }
  });
})();
