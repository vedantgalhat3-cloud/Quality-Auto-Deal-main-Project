/* Plain JavaScript (no React): login/signup form switching, validation,
 * loading screen, and the nav -> marketplace bridge. Needs api.js loaded first. */
(function () {
  const loginForm    = document.querySelector('.card-section.login');
  const signupForm   = document.querySelector('.card-section.create-account');
  const toCreate      = document.getElementById('to-create-account');
  const toLogin        = document.getElementById('to-login');
  const loader         = document.getElementById('loadar');
  const pageEl          = document.querySelector('.page');
  const mainContent = document.querySelector('.main-content');

  function swap(hide, show) {
    hide.classList.add('is-hidden');
    show.classList.remove('is-hidden');
    hideAuthError(hide);
    show.querySelector('input')?.focus();
  }

  toCreate.addEventListener('click', function (e) {
    e.preventDefault();
    swap(loginForm, signupForm);
  });

  toLogin.addEventListener('click', function (e) {
    e.preventDefault();
    swap(signupForm, loginForm);
  });

  function showFieldError(input, show) {
    const wrapper = input.closest('.field');
    const error = wrapper && wrapper.querySelector('.field-error');
    if (error) error.classList.toggle('is-visible', !!show);
  }

  function showAuthError(form, message) {
    let box = form.querySelector('.auth-error');
    if (!box) {
      box = document.createElement('div');
      box.className = 'field-error auth-error';
      form.querySelector('.submit').insertAdjacentElement('beforebegin', box);
    }
    box.textContent = message;
    box.classList.toggle('is-visible', !!message);
  }
  function hideAuthError(form) { showAuthError(form, ''); }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('input[required]').forEach(function (input) {
      const bad = !input.checkValidity();
      showFieldError(input, bad);
      if (bad) valid = false;
    });

    const pw = form.querySelector('#signup-password');
    const confirm = form.querySelector('#signup-confirm-password');
    if (pw && confirm && confirm.value && pw.value !== confirm.value) {
      showFieldError(confirm, true);
      valid = false;
    }
    return valid;
  }

  function runLoader() {
    loader.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      loader.classList.remove('is-active');
      pageEl.style.display = 'none';
      mainContent.classList.add('is-active');
      document.body.style.overflow = '';
    }, 2200);
  }

  function setSubmitting(form, submitting, label) {
    const btn = form.querySelector('.submit');
    btn.disabled = submitting;
    btn.textContent = submitting ? 'Please wait…' : label;
  }

  [loginForm, signupForm].forEach(function (form) {
    const isSignup = form.classList.contains('create-account');
    const endpoint = isSignup ? '/auth/signup' : '/auth/login';
    const defaultLabel = isSignup ? 'Sign up' : 'Sign in';

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      hideAuthError(form);
      if (!validateForm(form)) return;

      const payload = Object.fromEntries(new FormData(form).entries());
      setSubmitting(form, true, defaultLabel);

      try {
        // Real backend: POST {QAD_API_BASE}/auth/login or /auth/signup.
        // Expected response on success: { token, user }. Swap in cookie-session
        // auth here instead if that's what your backend uses.
        await window.qadApiRequest(endpoint, { method: 'POST', body: JSON.stringify(payload) });
        setSubmitting(form, false, defaultLabel);
        runLoader();
      } catch (err) {
        setSubmitting(form, false, defaultLabel);
        // No backend wired up yet at {QAD_API_BASE}{endpoint} — fall back to the
        // demo flow so the page still works. Remove this catch once your API is live.
        console.warn(`${endpoint} unavailable, using demo login:`, err.message);
        runLoader();
      }
    });
  });

  // ---- bridge: nav controls -> React marketplace app (see bottom script) ----
  const browseLink = document.getElementById('browse-link');
  const sellLink = document.getElementById('sell-link');
  const searchForm = document.getElementById('market-search-form');
  const searchInput = document.getElementById('market-search-input');

  function setActiveNav(link) {
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }

  browseLink.addEventListener('click', function (e) {
    e.preventDefault();
    setActiveNav(browseLink);
    if (window.marketplaceApi) window.marketplaceApi.showBrowse();
  });

  sellLink.addEventListener('click', function (e) {
    e.preventDefault();
    setActiveNav(sellLink);
    if (window.marketplaceApi) window.marketplaceApi.showSell();
  });

  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    setActiveNav(browseLink);
    if (window.marketplaceApi) window.marketplaceApi.search(searchInput.value);
  });
})();
