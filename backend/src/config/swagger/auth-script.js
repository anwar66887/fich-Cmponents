/**
 * @file auth-script.js
 * @description Swagger UI custom JavaScript for authentication
 */

module.exports = `
  (function() {
    const AUTH_KEY = 'cookieAuth';

    function getStoredAuth() {
      try {
        return JSON.parse(localStorage.getItem('authorized') || '{}');
      } catch {
        return {};
      }
    }

    function getStoredToken() {
      const auth = getStoredAuth();
      const entry = auth[AUTH_KEY];
      if (!entry) return null;
      if (typeof entry === 'string') return entry;
      if (entry && typeof entry.value === 'string') return entry.value;
      return null;
    }

    function saveTokenForSwagger(token) {
      const auth = getStoredAuth();
      auth[AUTH_KEY] = {
        name: AUTH_KEY,
        schema: {
          type: 'apiKey',
          in: 'cookie',
          name: 'session_token'
        },
        value: token
      };
      localStorage.setItem('authorized', JSON.stringify(auth));
    }

    function authorizeRuntime(token) {
      if (window.ui?.authActions?.authorize) {
        window.ui.authActions.authorize({
          [AUTH_KEY]: {
            name: AUTH_KEY,
            schema: {
              type: 'apiKey',
              in: 'cookie',
              name: 'session_token'
            },
            value: token
          }
        });
      }
    }

    function logoutRuntime() {
      if (window.ui?.authActions?.logout) {
        try { window.ui.authActions.logout([AUTH_KEY]); } catch {}
      }
    }

    function mountTopbarControls() {
      const header = document.querySelector('.topbar-wrapper');
      if (!header) return;

      const authorizeBtn = document.querySelector('.authorize');
      if (authorizeBtn) authorizeBtn.remove();

      let form = document.getElementById('swagger-login-form');
      if (!form) {
        form = document.createElement('div');
        form.id = 'swagger-login-form';
        header.appendChild(form);
      }

      const token = getStoredToken();
      if (token) {
        form.innerHTML =
          '<span id="swagger-login-status">✓ Autenticado</span>' +
          '<button type="button" id="swagger-logout-btn">Logout</button>';

        const logoutBtn = document.getElementById('swagger-logout-btn');
        if (logoutBtn) logoutBtn.addEventListener('click', window.swaggerLogout);
      } else {
        form.innerHTML =
          '<input type="text" id="swagger-login-email" placeholder="Email">' +
          '<input type="password" id="swagger-login-password" placeholder="Password">' +
          '<button type="button" id="swagger-login-btn">Login</button>';

        const loginBtn = document.getElementById('swagger-login-btn');
        if (loginBtn) loginBtn.addEventListener('click', window.swaggerLogin);
      }
    }

    window.swaggerLogin = async function() {
      const email = document.getElementById('swagger-login-email')?.value;
      const password = document.getElementById('swagger-login-password')?.value;

      if (!email || !password) {
        alert('Email y password requeridos');
        return;
      }

      try {
        const baseUrl = window.location.origin;
        const res = await fetch(baseUrl + '/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok && data.accessToken) {
          saveTokenForSwagger(data.accessToken);
          authorizeRuntime(data.accessToken);
          mountTopbarControls();
        } else {
          alert(data.message || ('Error: ' + res.status));
        }
      } catch {
        alert('Error de conexión');
      }
    };

    window.swaggerLogout = async function() {
      const baseUrl = window.location.origin;

      try {
        await fetch(baseUrl + '/users/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include'
        });
      } catch {}

      logoutRuntime();
      localStorage.removeItem('authorized');
      mountTopbarControls();
    };

    function init() {
      const token = getStoredToken();
      if (token) authorizeRuntime(token);
      mountTopbarControls();

      const observer = new MutationObserver(() => {
        if (!document.getElementById('swagger-login-form')) mountTopbarControls();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
`;
