'use strict';

// Mobile navigation menu
const toggle = document.querySelector('.toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setMenu(!menu.classList.contains('open'));
  });

  // Close after choosing a link
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  // Close when clicking anywhere outside the menu
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !toggle.contains(e.target)) {
      setMenu(false);
    }
  });

  // Close with the Escape key and return focus to the button
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Reset when the window grows past the mobile breakpoint
  window.matchMedia('(min-width: 761px)').addEventListener('change', (mq) => {
    if (mq.matches) setMenu(false);
  });
}

// Experience: on phones, show the most recent entries with a button for the full history.
// Without this script everything simply stays visible. On desktop the full list always shows (see styles.css).
const expList = document.getElementById('experience-list');
const expMore = document.querySelector('.btn-more');
if (expList && expMore) {
  const setExpanded = (open) => {
    expList.classList.toggle('is-collapsed', !open);
    expMore.setAttribute('aria-expanded', String(open));
    expMore.textContent = open ? 'Show less' : 'Show full history';
  };
  setExpanded(false);
  expMore.hidden = false;
  expMore.addEventListener('click', () => {
    const open = expMore.getAttribute('aria-expanded') !== 'true';
    setExpanded(open);
    // After collapsing, keep the button on screen so the visitor doesn't lose their place
    if (!open) expMore.scrollIntoView({ block: 'center' });
  });
}

// Inquiry form (Formspree). Replace YOUR_FORM_ID in index.html with the real form ID to turn it on.
const form = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');
const FALLBACK = 'Please text Carol at (774) 804-1274 or call (330) 590-1161.';

function setStatus(message, kind) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = 'form-status' + (kind ? ' is-' + kind : '');
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (form.action.includes('YOUR_FORM_ID')) {
      setStatus('Online messages are not set up yet. ' + FALLBACK, 'error');
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) { button.disabled = true; button.textContent = 'Sending…'; }
    setStatus('', '');

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setStatus('Thank you! Your message was sent. Carol will be in touch soon.', 'success');
    } catch (err) {
      setStatus('Sorry, your message could not be sent. ' + FALLBACK, 'error');
    } finally {
      if (button) { button.disabled = false; button.textContent = 'Send message'; }
    }
  });
}

// Keep the copyright year current
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
