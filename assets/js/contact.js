/* ==========================================================================
   FRAME & VOWS — Contact Form Validation & WhatsApp Enquiry Fallback
   ========================================================================== */

import { STUDIO_CONFIG, getWhatsAppUrl } from './config.js';

export function initContactPage() {
  populateStudioDetails();
  prefillServiceFromQuery();
  bindContactForm();
}

function populateStudioDetails() {
  const phoneEl = document.getElementById('contact-phone-link');
  const emailEl = document.getElementById('contact-email-link');
  const addr1El = document.getElementById('contact-address-1');
  const addr2El = document.getElementById('contact-address-2');
  const hoursEl = document.getElementById('contact-hours');
  const waBtn = document.getElementById('direct-whatsapp-btn');

  if (phoneEl) {
    phoneEl.textContent = STUDIO_CONFIG.phoneDisplay;
    phoneEl.href = STUDIO_CONFIG.phoneHref;
  }
  if (emailEl) {
    emailEl.textContent = STUDIO_CONFIG.email;
    emailEl.href = `mailto:${STUDIO_CONFIG.email}`;
  }
  if (addr1El) addr1El.textContent = STUDIO_CONFIG.addressLine1;
  if (addr2El) addr2El.textContent = STUDIO_CONFIG.addressLine2;
  if (hoursEl) hoursEl.textContent = STUDIO_CONFIG.hours;
  if (waBtn) waBtn.href = getWhatsAppUrl();
}

function prefillServiceFromQuery() {
  const select = document.getElementById('service');
  if (!select) return;

  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  if (!serviceParam) return;

  const match = Array.from(select.options).find(
    (opt) => opt.value.toLowerCase() === serviceParam.trim().toLowerCase()
  );
  if (match) {
    select.value = match.value;
  }
}

function bindContactForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const handoffBox = document.getElementById('form-handoff');
  const previewEl = document.getElementById('handoff-preview');
  const waSendBtn = document.getElementById('handoff-whatsapp-btn');
  const copyBtn = document.getElementById('handoff-copy-btn');
  const copyStatus = document.getElementById('handoff-copy-status');

  const fields = {
    name: {
      el: document.getElementById('name'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.'),
    },
    email: {
      el: document.getElementById('email'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    },
    phone: {
      el: document.getElementById('phone'),
      validate: (v) => {
        const digits = v.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15
          ? ''
          : 'Please enter a valid 10-digit phone or WhatsApp number.';
      },
    },
    weddingDate: {
      el: document.getElementById('wedding-date'),
      validate: (v) => (v.trim() ? '' : 'Please select an approximate or confirmed wedding date.'),
    },
    location: {
      el: document.getElementById('location'),
      validate: (v) =>
        v.trim().length >= 2 ? '' : 'Please enter your wedding city or venue location.',
    },
    service: {
      el: document.getElementById('service'),
      validate: (v) => (v.trim() ? '' : 'Please select the photography service you need.'),
    },
    message: {
      el: document.getElementById('message'),
      validate: (v) =>
        v.trim().length >= 10
          ? ''
          : 'Please share a few details about your celebrations (at least 10 characters).',
    },
  };

  const setFieldError = (key, message) => {
    const field = fields[key];
    if (!field || !field.el) return;
    const wrapper = field.el.closest('.form-field');
    const errorEl = wrapper ? wrapper.querySelector('.form-error') : null;
    if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message;
    field.el.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  Object.keys(fields).forEach((key) => {
    const el = fields[key].el;
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.closest('.form-field')?.classList.contains('has-error')) {
        setFieldError(key, fields[key].validate(el.value));
      }
    });
  });

  let latestPreparedMessage = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalidEl = null;
    let hasErrors = false;

    Object.keys(fields).forEach((key) => {
      const el = fields[key].el;
      if (!el) return;
      const err = fields[key].validate(el.value);
      setFieldError(key, err);
      if (err && !firstInvalidEl) {
        firstInvalidEl = el;
      }
      if (err) hasErrors = true;
    });

    if (hasErrors) {
      if (handoffBox) handoffBox.classList.remove('is-visible');
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    // Sanitize plain text summary (using textContent — no innerHTML injection)
    const clean = (val) => val.replace(/\s+/g, ' ').trim();
    const summaryLines = [
      `Hello ${STUDIO_CONFIG.studioName},`,
      `I would like to enquire about wedding coverage.`,
      ``,
      `Name: ${clean(fields.name.el.value)}`,
      `Email: ${clean(fields.email.el.value)}`,
      `Phone: ${clean(fields.phone.el.value)}`,
      `Wedding Date: ${clean(fields.weddingDate.el.value)}`,
      `Wedding Location: ${clean(fields.location.el.value)}`,
      `Service Required: ${clean(fields.service.el.value)}`,
      `Celebration Details: ${fields.message.el.value.trim()}`,
    ];

    latestPreparedMessage = summaryLines.join('\n');

    if (previewEl) previewEl.textContent = latestPreparedMessage;
    if (waSendBtn) waSendBtn.href = getWhatsAppUrl(latestPreparedMessage);
    if (copyStatus) copyStatus.textContent = '';

    if (handoffBox) {
      handoffBox.classList.add('is-visible');
      handoffBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!latestPreparedMessage) return;
      try {
        await navigator.clipboard.writeText(latestPreparedMessage);
        if (copyStatus) copyStatus.textContent = 'Enquiry summary copied to clipboard.';
      } catch {
        if (copyStatus) copyStatus.textContent = 'Copy unavailable — please select the text above.';
      }
    });
  }
}
