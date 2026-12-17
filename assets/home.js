'use strict';

// Native links, details and FAQs remain usable when JavaScript is unavailable.
const mobileMenu = document.getElementById('mobileMenu');
const menuSummary = mobileMenu?.querySelector('summary');

function closeMobileMenu(returnFocus = false) {
  if (!mobileMenu?.open) return;
  mobileMenu.open = false;
  if (returnFocus) menuSummary?.focus();
}

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    closeMobileMenu();
    // An in-page selection moves keyboard focus out of the closed disclosure.
    if (link.hash && link.pathname === location.pathname) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMobileMenu(true);
});
document.addEventListener('click', (event) => {
  if (mobileMenu?.open && !mobileMenu.contains(event.target)) closeMobileMenu();
});
window.matchMedia('(min-width: 701px)').addEventListener('change', (event) => {
  if (event.matches) closeMobileMenu();
});

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

// Intent events only: no names, form content, messages or health information.
// The existing GTM container can consume these events on the published site.
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[data-contact], a[data-directions]');
  if (!link) return;
  window.dataLayer = window.dataLayer || [];
  if (link.dataset.contact) {
    window.dataLayer.push({
      event: 'contact_click',
      contact_channel: link.protocol === 'tel:' ? 'phone' : 'whatsapp',
      contact_placement: link.dataset.contact,
    });
  } else {
    window.dataLayer.push({ event: 'direction_click', contact_placement: link.dataset.directions });
  }
});
