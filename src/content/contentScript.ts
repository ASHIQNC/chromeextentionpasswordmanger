// /// <reference types="chrome" />

// // Track attached fields to avoid double listeners
// const attachedFields = new WeakSet<HTMLInputElement>();

// function handlePasswordField(passwordField: HTMLInputElement) {
//   if (attachedFields.has(passwordField)) return;
//   attachedFields.add(passwordField);

//   passwordField.addEventListener('blur', () => {
//     const form = passwordField.form;
//     if (!form) return;

//     const usernameField =
//       form.querySelector<HTMLInputElement>("input[type='email']") ||
//       form.querySelector<HTMLInputElement>("input[type='text']");

//     if (!usernameField || !passwordField.value) return;

//     const credentials = {
//       url: window.location.origin,
//       username: usernameField.value,
//       password: passwordField.value,
//     };

//     chrome.runtime.sendMessage({
//       type: 'PASSWORD_DETECTED',
//       payload: credentials,
//     });
//   });
// }

// function monitorPasswordFields() {
//   const fields = document.querySelectorAll<HTMLInputElement>(
//     "input[type='password']",
//   );
//   fields.forEach(handlePasswordField);

//   // Observe DOM changes for dynamically loaded forms
//   const observer = new MutationObserver(() => {
//     const newFields = document.querySelectorAll<HTMLInputElement>(
//       "input[type='password']",
//     );
//     newFields.forEach(handlePasswordField);
//   });

//   observer.observe(document.body, { childList: true, subtree: true });
// }

// // Start monitoring
// monitorPasswordFields();

/// <reference types="chrome" />

// Track attached fields to avoid double listeners
const attachedFields = new WeakSet<HTMLInputElement>();
let popupRoot: HTMLDivElement | null = null;

// Helper to find username field more reliably
function findUsernameField(form: HTMLFormElement): HTMLInputElement | null {
  // Try email first
  let usernameField = form.querySelector<HTMLInputElement>(
    "input[type='email']",
  );

  // Then text inputs with common name attributes
  if (!usernameField) {
    const namePatterns = ['username', 'user', 'email', 'login', 'account'];
    const textInputs =
      form.querySelectorAll<HTMLInputElement>("input[type='text']");

    for (const input of textInputs) {
      const name = (
        input.name ||
        input.id ||
        input.placeholder ||
        ''
      ).toLowerCase();
      if (namePatterns.some((pattern) => name.includes(pattern))) {
        usernameField = input;
        break;
      }
    }
  }

  // Fallback to first text input before password field
  if (!usernameField) {
    const textInputs = Array.from(
      form.querySelectorAll<HTMLInputElement>("input[type='text']"),
    );
    const passwordInputs = Array.from(
      form.querySelectorAll<HTMLInputElement>("input[type='password']"),
    );

    if (textInputs.length > 0 && passwordInputs.length > 0) {
      // Find text input that comes before password
      for (const textInput of textInputs) {
        const textPos = Array.from(form.elements).indexOf(textInput);
        const passPos = Array.from(form.elements).indexOf(passwordInputs[0]);
        if (textPos < passPos) {
          usernameField = textInput;
          break;
        }
      }
    }
  }

  return usernameField;
}

// Show the auto-save popup
function showSavePopup(credentials: {
  url: string;
  username: string;
  password: string;
}) {
  // Remove existing popup if any
  if (popupRoot) {
    popupRoot.remove();
    popupRoot = null;
  }

  // Create popup container
  popupRoot = document.createElement('div');
  popupRoot.id = 'vault-manager-popup-root';
  document.body.appendChild(popupRoot);

  // Inject the popup HTML and styles
  popupRoot.innerHTML = `
    <div id="vault-save-popup" style="
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 2147483647;
      width: 340px;
      background-color: white;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      padding: 20px;
      font-family: system-ui, -apple-system, sans-serif;
      border: 1px solid #e5e7eb;
    ">
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1f2937;">
          🔐 Save Password?
        </h3>
        <button id="vault-popup-close" style="
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          color: #6b7280;
          font-size: 20px;
        ">✕</button>
      </div>

      <!-- Website Field -->
      <div style="margin-bottom: 12px;">
        <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
          Website
        </label>
        <input
          id="vault-site-input"
          type="text"
          value="${new URL(credentials.url).hostname.replace('www.', '')}"
          style="
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 14px;
            box-sizing: border-box;
            outline: none;
          "
        />
      </div>

      <!-- Username Field -->
      <div style="margin-bottom: 12px;">
        <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
          Username
        </label>
        <input
          type="text"
          value="${credentials.username}"
          readonly
          style="
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 14px;
            background-color: #f9fafb;
            box-sizing: border-box;
            outline: none;
          "
        />
      </div>

      <!-- Password Field -->
      <div style="margin-bottom: 16px;">
        <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
          Password
        </label>
        <input
          type="password"
          value="${credentials.password}"
          readonly
          style="
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            font-size: 14px;
            background-color: #f9fafb;
            box-sizing: border-box;
            outline: none;
          "
        />
      </div>

      <!-- Action Buttons -->
      <div style="display: flex; gap: 10px;">
        <button id="vault-popup-cancel" style="
          flex: 1;
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          background-color: white;
          color: #374151;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        ">Cancel</button>
        <button id="vault-popup-save" style="
          flex: 1;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          background-color: #6366f1;
          color: white;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        ">Save</button>
      </div>
    </div>
  `;

  // Add event listeners
  const closeBtn = popupRoot.querySelector(
    '#vault-popup-close',
  ) as HTMLButtonElement;
  const cancelBtn = popupRoot.querySelector(
    '#vault-popup-cancel',
  ) as HTMLButtonElement;
  const saveBtn = popupRoot.querySelector(
    '#vault-popup-save',
  ) as HTMLButtonElement;
  const siteInput = popupRoot.querySelector(
    '#vault-site-input',
  ) as HTMLInputElement;

  const closePopup = () => {
    if (popupRoot) {
      popupRoot.remove();
      popupRoot = null;
    }
  };

  closeBtn?.addEventListener('click', closePopup);
  cancelBtn?.addEventListener('click', closePopup);

  saveBtn?.addEventListener('click', () => {
    const siteName = siteInput?.value || credentials.url;

    chrome.runtime.sendMessage({
      type: 'SAVE_PASSWORD',
      payload: {
        url: credentials.url,
        site: siteName,
        username: credentials.username,
        password: credentials.password,
      },
    });

    closePopup();
  });
}

function handlePasswordField(passwordField: HTMLInputElement) {
  if (attachedFields.has(passwordField)) return;
  attachedFields.add(passwordField);

  passwordField.addEventListener('input', () => {
    // Add visual indicator that vault is monitoring
    if (passwordField.value.length > 0) {
      passwordField.style.outline = '2px solid #6366f1';
      passwordField.style.outlineOffset = '2px';
    } else {
      passwordField.style.outline = '';
      passwordField.style.outlineOffset = '';
    }
  });

  passwordField.addEventListener('blur', () => {
    // Reset outline
    passwordField.style.outline = '';
    passwordField.style.outlineOffset = '';

    const form = passwordField.form;
    if (!form) return;

    const usernameField = findUsernameField(form);

    if (!usernameField || !passwordField.value || !usernameField.value) return;

    const credentials = {
      url: window.location.origin,
      username: usernameField.value,
      password: passwordField.value,
    };

    // Show the inline popup instead of sending to background
    showSavePopup(credentials);
  });
}

function monitorPasswordFields() {
  const fields = document.querySelectorAll<HTMLInputElement>(
    "input[type='password']",
  );
  fields.forEach(handlePasswordField);

  // Observe DOM changes for dynamically loaded forms
  const observer = new MutationObserver(() => {
    const newFields = document.querySelectorAll<HTMLInputElement>(
      "input[type='password']",
    );
    newFields.forEach(handlePasswordField);
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

// Start monitoring when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', monitorPasswordFields);
} else {
  monitorPasswordFields();
}
