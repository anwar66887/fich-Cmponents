/**
 * @file styles.js
 * @description Swagger UI custom CSS styles
 */

module.exports = `
  #swagger-login-form {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
    margin-right: 16px;
  }
  #swagger-login-form input {
    padding: 8px 12px;
    border: 1px solid #555;
    border-radius: 4px;
    width: 170px;
    font-size: 13px;
    background: #272e34;
    color: #e0e0e0;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  #swagger-login-form input:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
  #swagger-login-form input::placeholder {
    color: #888;
    font-style: italic;
  }
  #swagger-login-form button {
    padding: 8px 16px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
  }
  #swagger-login-form button:hover {
    background: #2563eb;
  }
  #swagger-login-status {
    font-size: 12px;
    font-weight: 500;
    color: #10b981;
  }
  #swagger-logout-btn {
    padding: 8px 16px;
    background: #dc2626;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
  }
  #swagger-logout-btn:hover {
    background: #b91c1c;
  }
  .swagger-ui .auth-wrapper,
  .swagger-ui .authorize-btn,
  .swagger-ui .authorize .button,
  .topbar-wrapper .authorize,
  button[aria-label="Authorize"],
  .authorize-btn,
  .authorize {
    display: none !important;
  }
`;
