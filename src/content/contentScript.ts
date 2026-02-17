//working latest content script

// /// <reference types="chrome" />

// // Track attached fields to avoid double listeners
// const attachedFields = new WeakSet<HTMLInputElement>();
// let popupRoot: HTMLDivElement | null = null;

// // Helper to find username field more reliably
// function findUsernameField(form: HTMLFormElement): HTMLInputElement | null {
//   // Try email first
//   let usernameField = form.querySelector<HTMLInputElement>(
//     "input[type='email']",
//   );

//   // Then text inputs with common name attributes
//   if (!usernameField) {
//     const namePatterns = ['username', 'user', 'email', 'login', 'account'];
//     const textInputs =
//       form.querySelectorAll<HTMLInputElement>("input[type='text']");

//     for (const input of textInputs) {
//       const name = (
//         input.name ||
//         input.id ||
//         input.placeholder ||
//         ''
//       ).toLowerCase();
//       if (namePatterns.some((pattern) => name.includes(pattern))) {
//         usernameField = input;
//         break;
//       }
//     }
//   }

//   // Fallback to first text input before password field
//   if (!usernameField) {
//     const textInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='text']"),
//     );
//     const passwordInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='password']"),
//     );

//     if (textInputs.length > 0 && passwordInputs.length > 0) {
//       // Find text input that comes before password
//       for (const textInput of textInputs) {
//         const textPos = Array.from(form.elements).indexOf(textInput);
//         const passPos = Array.from(form.elements).indexOf(passwordInputs[0]);
//         if (textPos < passPos) {
//           usernameField = textInput;
//           break;
//         }
//       }
//     }
//   }

//   return usernameField;
// }

// // Show the auto-save popup
// function showSavePopup(credentials: {
//   url: string;
//   username: string;
//   password: string;
// }) {
//   // Remove existing popup if any
//   if (popupRoot) {
//     popupRoot.remove();
//     popupRoot = null;
//   }

//   // Create popup container
//   popupRoot = document.createElement('div');
//   popupRoot.id = 'vault-manager-popup-root';
//   document.body.appendChild(popupRoot);

//   // Inject the popup HTML and styles
//   popupRoot.innerHTML = `
//     <div id="vault-save-popup" style="
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       z-index: 2147483647;
//       width: 340px;
//       background-color: white;
//       border-radius: 12px;
//       box-shadow: 0 10px 40px rgba(0,0,0,0.2);
//       padding: 20px;
//       font-family: system-ui, -apple-system, sans-serif;
//       border: 1px solid #e5e7eb;
//     ">
//       <!-- Header -->
//       <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
//         <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1f2937;">
//           🔐 Save Password?
//         </h3>
//         <button id="vault-popup-close" style="
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 4px;
//           display: flex;
//           align-items: center;
//           color: #6b7280;
//           font-size: 20px;
//         ">✕</button>
//       </div>

//       <!-- Website Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Website
//         </label>
//         <input
//           id="vault-site-input"
//           type="text"
//           value="${new URL(credentials.url).hostname.replace('www.', '')}"
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Username Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Username
//         </label>
//         <input
//           type="text"
//           value="${credentials.username}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Password Field -->
//       <div style="margin-bottom: 16px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Password
//         </label>
//         <input
//           type="password"
//           value="${credentials.password}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Action Buttons -->
//       <div style="display: flex; gap: 10px;">
//         <button id="vault-popup-cancel" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: 1px solid #d1d5db;
//           border-radius: 8px;
//           background-color: white;
//           color: #374151;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Cancel</button>
//         <button id="vault-popup-save" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: none;
//           border-radius: 8px;
//           background-color: #6366f1;
//           color: white;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Save</button>
//       </div>
//     </div>
//   `;

//   // Add event listeners
//   const closeBtn = popupRoot.querySelector(
//     '#vault-popup-close',
//   ) as HTMLButtonElement;
//   const cancelBtn = popupRoot.querySelector(
//     '#vault-popup-cancel',
//   ) as HTMLButtonElement;
//   const saveBtn = popupRoot.querySelector(
//     '#vault-popup-save',
//   ) as HTMLButtonElement;
//   const siteInput = popupRoot.querySelector(
//     '#vault-site-input',
//   ) as HTMLInputElement;

//   const closePopup = () => {
//     if (popupRoot) {
//       popupRoot.remove();
//       popupRoot = null;
//     }
//   };

//   closeBtn?.addEventListener('click', closePopup);
//   cancelBtn?.addEventListener('click', closePopup);

//   saveBtn?.addEventListener('click', () => {
//     const siteName = siteInput?.value || credentials.url;

//     chrome.runtime.sendMessage({
//       type: 'SAVE_PASSWORD',
//       payload: {
//         url: credentials.url,
//         site: siteName,
//         username: credentials.username,
//         password: credentials.password,
//       },
//     });

//     closePopup();
//   });
// }

// function handlePasswordField(passwordField: HTMLInputElement) {
//   if (attachedFields.has(passwordField)) return;
//   attachedFields.add(passwordField);

//   passwordField.addEventListener('input', () => {
//     // Add visual indicator that vault is monitoring
//     if (passwordField.value.length > 0) {
//       passwordField.style.outline = '2px solid #6366f1';
//       passwordField.style.outlineOffset = '2px';
//     } else {
//       passwordField.style.outline = '';
//       passwordField.style.outlineOffset = '';
//     }
//   });

//   passwordField.addEventListener('blur', () => {
//     // Reset outline
//     passwordField.style.outline = '';
//     passwordField.style.outlineOffset = '';

//     const form = passwordField.form;
//     if (!form) return;

//     const usernameField = findUsernameField(form);

//     if (!usernameField || !passwordField.value || !usernameField.value) return;

//     const credentials = {
//       url: window.location.origin,
//       username: usernameField.value,
//       password: passwordField.value,
//     };

//     // Show the inline popup instead of sending to background
//     showSavePopup(credentials);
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

// // Start monitoring when DOM is ready
// if (document.readyState === 'loading') {
//   document.addEventListener('DOMContentLoaded', monitorPasswordFields);
// } else {
//   monitorPasswordFields();
// }

//testing 2
//check whether the user logged in or not to save the password
// /// <reference types="chrome" />

// // Track attached fields to avoid double listeners
// const attachedFields = new WeakSet<HTMLInputElement>();
// let popupRoot: HTMLDivElement | null = null;

// // Helper to find username field more reliably
// function findUsernameField(form: HTMLFormElement): HTMLInputElement | null {
//   // Try email first
//   let usernameField = form.querySelector<HTMLInputElement>(
//     "input[type='email']",
//   );

//   // Then text inputs with common name attributes
//   if (!usernameField) {
//     const namePatterns = ['username', 'user', 'email', 'login', 'account'];
//     const textInputs =
//       form.querySelectorAll<HTMLInputElement>("input[type='text']");

//     for (const input of textInputs) {
//       const name = (
//         input.name ||
//         input.id ||
//         input.placeholder ||
//         ''
//       ).toLowerCase();
//       if (namePatterns.some((pattern) => name.includes(pattern))) {
//         usernameField = input;
//         break;
//       }
//     }
//   }

//   // Fallback to first text input before password field
//   if (!usernameField) {
//     const textInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='text']"),
//     );
//     const passwordInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='password']"),
//     );

//     if (textInputs.length > 0 && passwordInputs.length > 0) {
//       // Find text input that comes before password
//       for (const textInput of textInputs) {
//         const textPos = Array.from(form.elements).indexOf(textInput);
//         const passPos = Array.from(form.elements).indexOf(passwordInputs[0]);
//         if (textPos < passPos) {
//           usernameField = textInput;
//           break;
//         }
//       }
//     }
//   }

//   return usernameField;
// }

// // Show the auto-save popup
// function showSavePopup(credentials: {
//   url: string;
//   username: string;
//   password: string;
// }) {
//   // Remove existing popup if any
//   if (popupRoot) {
//     popupRoot.remove();
//     popupRoot = null;
//   }

//   // Create popup container
//   popupRoot = document.createElement('div');
//   popupRoot.id = 'vault-manager-popup-root';
//   document.body.appendChild(popupRoot);

//   // Inject the popup HTML and styles
//   popupRoot.innerHTML = `
//     <div id="vault-save-popup" style="
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       z-index: 2147483647;
//       width: 340px;
//       background-color: white;
//       border-radius: 12px;
//       box-shadow: 0 10px 40px rgba(0,0,0,0.2);
//       padding: 20px;
//       font-family: system-ui, -apple-system, sans-serif;
//       border: 1px solid #e5e7eb;
//     ">
//       <!-- Header -->
//       <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
//         <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1f2937;">
//           🔐 Save Password?
//         </h3>
//         <button id="vault-popup-close" style="
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 4px;
//           display: flex;
//           align-items: center;
//           color: #6b7280;
//           font-size: 20px;
//         ">✕</button>
//       </div>

//       <!-- Website Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Website
//         </label>
//         <input
//           id="vault-site-input"
//           type="text"
//           value="${new URL(credentials.url).hostname.replace('www.', '')}"
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Username Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Username
//         </label>
//         <input
//           type="text"
//           value="${credentials.username}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Password Field -->
//       <div style="margin-bottom: 16px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Password
//         </label>
//         <input
//           type="password"
//           value="${credentials.password}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Action Buttons -->
//       <div style="display: flex; gap: 10px;">
//         <button id="vault-popup-cancel" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: 1px solid #d1d5db;
//           border-radius: 8px;
//           background-color: white;
//           color: #374151;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Cancel</button>
//         <button id="vault-popup-save" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: none;
//           border-radius: 8px;
//           background-color: #6366f1;
//           color: white;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Save</button>
//       </div>
//     </div>
//   `;

//   // Add event listeners
//   const closeBtn = popupRoot.querySelector(
//     '#vault-popup-close',
//   ) as HTMLButtonElement;
//   const cancelBtn = popupRoot.querySelector(
//     '#vault-popup-cancel',
//   ) as HTMLButtonElement;
//   const saveBtn = popupRoot.querySelector(
//     '#vault-popup-save',
//   ) as HTMLButtonElement;
//   const siteInput = popupRoot.querySelector(
//     '#vault-site-input',
//   ) as HTMLInputElement;

//   const closePopup = () => {
//     if (popupRoot) {
//       popupRoot.remove();
//       popupRoot = null;
//     }
//   };

//   closeBtn?.addEventListener('click', closePopup);
//   cancelBtn?.addEventListener('click', closePopup);

//   saveBtn?.addEventListener('click', () => {
//     const siteName = siteInput?.value || credentials.url;

//     // Send message with proper error handling
//     chrome.runtime.sendMessage(
//       {
//         type: 'SAVE_PASSWORD',
//         payload: {
//           url: credentials.url,
//           site: siteName,
//           username: credentials.username,
//           password: credentials.password,
//         },
//       },
//       (response) => {
//         // Handle response or error
//         if (chrome.runtime.lastError) {
//           console.error(
//             'Vault Manager - Error saving password:',
//             chrome.runtime.lastError.message,
//           );
//         } else if (response && response.success) {
//           console.log('Vault Manager - Password saved successfully');
//         }
//       },
//     );

//     closePopup();
//   });
// }

// function handlePasswordField(passwordField: HTMLInputElement) {
//   if (attachedFields.has(passwordField)) return;
//   attachedFields.add(passwordField);

//   passwordField.addEventListener('input', () => {
//     // Check authentication status to show appropriate visual feedback
//     chrome.storage.local.get(['isAuthenticated'], (result) => {
//       if (passwordField.value.length > 0) {
//         if (result.isAuthenticated) {
//           // User is logged in - show blue outline (monitoring)
//           passwordField.style.outline = '2px solid #6366f1';
//           passwordField.style.outlineOffset = '2px';
//         } else {
//           // User is NOT logged in - show yellow outline (warning)
//           passwordField.style.outline = '2px solid #f59e0b';
//           passwordField.style.outlineOffset = '2px';
//           passwordField.title = 'Log in to Vault Manager to save this password';
//         }
//       } else {
//         passwordField.style.outline = '';
//         passwordField.style.outlineOffset = '';
//         passwordField.title = '';
//       }
//     });
//   });

//   passwordField.addEventListener('blur', () => {
//     // Reset outline
//     passwordField.style.outline = '';
//     passwordField.style.outlineOffset = '';

//     const form = passwordField.form;
//     if (!form) return;

//     const usernameField = findUsernameField(form);

//     if (!usernameField || !passwordField.value || !usernameField.value) return;

//     const credentials = {
//       url: window.location.origin,
//       username: usernameField.value,
//       password: passwordField.value,
//     };

//     // CHECK IF USER IS AUTHENTICATED BEFORE SHOWING POPUP
//     chrome.storage.local.get(['isAuthenticated'], (result) => {
//       if (result.isAuthenticated) {
//         // User is logged in - show the save popup
//         showSavePopup(credentials);
//       } else {
//         // User is NOT logged in - optionally show a message
//         console.log('Vault Manager: Please log in to save passwords');

//         // Optional: Show a notification reminder
//         chrome.runtime.sendMessage(
//           {
//             type: 'SHOW_LOGIN_REMINDER',
//           },
//           () => {
//             if (chrome.runtime.lastError) {
//               // Silently handle error (extension might be reloading)
//               console.log('Vault Manager: Could not send login reminder');
//             }
//           },
//         );
//       }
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

// // Start monitoring when DOM is ready
// if (document.readyState === 'loading') {
//   document.addEventListener('DOMContentLoaded', monitorPasswordFields);
// } else {
//   monitorPasswordFields();
// }

//testing 3
//autofilling the email and password like zoho

// /// <reference types="chrome" />

// // Track attached fields to avoid double listeners
// const attachedFields = new WeakSet<HTMLInputElement>();
// let popupRoot: HTMLDivElement | null = null;
// let autoFillPopupRoot: HTMLDivElement | null = null;

// // Helper to find username field more reliably
// function findUsernameField(form: HTMLFormElement): HTMLInputElement | null {
//   // Try email first
//   let usernameField = form.querySelector<HTMLInputElement>(
//     "input[type='email']",
//   );

//   // Then text inputs with common name attributes
//   if (!usernameField) {
//     const namePatterns = ['username', 'user', 'email', 'login', 'account'];
//     const textInputs =
//       form.querySelectorAll<HTMLInputElement>("input[type='text']");

//     for (const input of textInputs) {
//       const name = (
//         input.name ||
//         input.id ||
//         input.placeholder ||
//         ''
//       ).toLowerCase();
//       if (namePatterns.some((pattern) => name.includes(pattern))) {
//         usernameField = input;
//         break;
//       }
//     }
//   }

//   // Fallback to first text input before password field
//   if (!usernameField) {
//     const textInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='text']"),
//     );
//     const passwordInputs = Array.from(
//       form.querySelectorAll<HTMLInputElement>("input[type='password']"),
//     );

//     if (textInputs.length > 0 && passwordInputs.length > 0) {
//       // Find text input that comes before password
//       for (const textInput of textInputs) {
//         const textPos = Array.from(form.elements).indexOf(textInput);
//         const passPos = Array.from(form.elements).indexOf(passwordInputs[0]);
//         if (textPos < passPos) {
//           usernameField = textInput;
//           break;
//         }
//       }
//     }
//   }

//   return usernameField;
// }

// // Show auto-fill popup with saved passwords
// function showAutoFillPopup(
//   passwords: any[],
//   usernameField: HTMLInputElement,
//   passwordField: HTMLInputElement,
// ) {
//   // Remove existing popup if any
//   if (autoFillPopupRoot) {
//     autoFillPopupRoot.remove();
//     autoFillPopupRoot = null;
//   }

//   // Get position of the password field
//   const rect = passwordField.getBoundingClientRect();

//   // Create popup container
//   autoFillPopupRoot = document.createElement('div');
//   autoFillPopupRoot.id = 'vault-autofill-popup-root';
//   document.body.appendChild(autoFillPopupRoot);

//   // Generate password list HTML
//   const passwordListHTML = passwords
//     .map(
//       (pwd, index) => `
//     <div class="vault-password-item" data-index="${index}" style="
//       padding: 12px 16px;
//       cursor: pointer;
//       border-bottom: 1px solid #e5e7eb;
//       display: flex;
//       align-items: center;
//       gap: 12px;
//       transition: background-color 0.2s;
//     " onmouseover="this.style.backgroundColor='#f3f4f6'" onmouseout="this.style.backgroundColor='white'">
//       <div style="
//         width: 32px;
//         height: 32px;
//         background-color: #6366f1;
//         border-radius: 8px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         color: white;
//         font-weight: 600;
//         font-size: 14px;
//       ">${pwd.site.charAt(0).toUpperCase()}</div>
//       <div style="flex: 1; min-width: 0;">
//         <div style="font-weight: 500; color: #1f2937; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
//           ${pwd.site}
//         </div>
//         <div style="font-size: 12px; color: #6b7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
//           ${pwd.username}
//         </div>
//       </div>
//       <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style="flex-shrink: 0;">
//         <path d="M6 12l4-4-4-4" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
//       </svg>
//     </div>
//   `,
//     )
//     .join('');

//   // Inject the popup HTML
//   autoFillPopupRoot.innerHTML = `
//     <div id="vault-autofill-popup" style="
//       position: fixed;
//       top: ${rect.bottom + window.scrollY + 5}px;
//       left: ${rect.left + window.scrollX}px;
//       z-index: 2147483647;
//       width: 320px;
//       max-height: 400px;
//       background-color: white;
//       border-radius: 8px;
//       box-shadow: 0 10px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05);
//       font-family: system-ui, -apple-system, sans-serif;
//       overflow: hidden;
//     ">
//       <!-- Header -->
//       <div style="
//         padding: 12px 16px;
//         border-bottom: 1px solid #e5e7eb;
//         display: flex;
//         justify-content: space-between;
//         align-items: center;
//         background-color: #f9fafb;
//       ">
//         <div style="
//           font-size: 13px;
//           font-weight: 600;
//           color: #374151;
//         ">Saved Passwords (${passwords.length})</div>
//         <button id="vault-autofill-close" style="
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 4px;
//           display: flex;
//           align-items: center;
//           color: #6b7280;
//           font-size: 18px;
//           line-height: 1;
//         ">✕</button>
//       </div>

//       <!-- Password List -->
//       <div style="max-height: 340px; overflow-y: auto;">
//         ${passwordListHTML}
//       </div>
//     </div>
//   `;

//   // Close button handler
//   const closeBtn = autoFillPopupRoot.querySelector('#vault-autofill-close');
//   closeBtn?.addEventListener('click', () => {
//     autoFillPopupRoot?.remove();
//     autoFillPopupRoot = null;
//   });

//   // Password item click handlers
//   const passwordItems = autoFillPopupRoot.querySelectorAll(
//     '.vault-password-item',
//   );
//   passwordItems.forEach((item, index) => {
//     item.addEventListener('click', () => {
//       const selectedPassword = passwords[index];

//       // Auto-fill the fields
//       usernameField.value = selectedPassword.username;
//       passwordField.value = selectedPassword.password;

//       // Trigger change events so frameworks detect the change
//       usernameField.dispatchEvent(new Event('input', { bubbles: true }));
//       usernameField.dispatchEvent(new Event('change', { bubbles: true }));
//       passwordField.dispatchEvent(new Event('input', { bubbles: true }));
//       passwordField.dispatchEvent(new Event('change', { bubbles: true }));

//       // Close popup
//       autoFillPopupRoot?.remove();
//       autoFillPopupRoot = null;

//       console.log(
//         'Vault Manager: Auto-filled password for',
//         selectedPassword.site,
//       );
//     });
//   });

//   // Close popup when clicking outside
//   setTimeout(() => {
//     const closeOnClickOutside = (e: MouseEvent) => {
//       if (autoFillPopupRoot && !autoFillPopupRoot.contains(e.target as Node)) {
//         autoFillPopupRoot.remove();
//         autoFillPopupRoot = null;
//         document.removeEventListener('click', closeOnClickOutside);
//       }
//     };
//     document.addEventListener('click', closeOnClickOutside);
//   }, 100);
// }

// // Add vault icon to input field
// function addVaultIcon(
//   inputField: HTMLInputElement,
//   passwordField: HTMLInputElement,
//   passwordCount: number,
// ) {
//   // Check if icon already exists
//   if (inputField.parentElement?.querySelector('.vault-icon-trigger')) {
//     return;
//   }

//   // Make parent position relative if not already
//   const parent = inputField.parentElement;
//   if (parent && getComputedStyle(parent).position === 'static') {
//     parent.style.position = 'relative';
//   }

//   // Create icon container
//   const iconContainer = document.createElement('div');
//   iconContainer.className = 'vault-icon-trigger';
//   iconContainer.style.cssText = `
//     position: absolute;
//     right: 10px;
//     top: 50%;
//     transform: translateY(-50%);
//     width: 24px;
//     height: 24px;
//     cursor: pointer;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     background-color: #6366f1;
//     border-radius: 4px;
//     z-index: 1000;
//     transition: background-color 0.2s;
//   `;

//   // Add icon SVG (key icon)
//   iconContainer.innerHTML = `
//     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
//       <circle cx="8" cy="8" r="4"/>
//       <path d="M12 8h8"/>
//       <path d="M16 6v4"/>
//       <path d="M20 6v4"/>
//     </svg>
//   `;

//   // Hover effect
//   iconContainer.addEventListener('mouseenter', () => {
//     iconContainer.style.backgroundColor = '#4f46e5';
//   });
//   iconContainer.addEventListener('mouseleave', () => {
//     iconContainer.style.backgroundColor = '#6366f1';
//   });

//   // Click handler
//   iconContainer.addEventListener('click', (e) => {
//     e.stopPropagation();
//     e.preventDefault();

//     // Get saved passwords for this site
//     chrome.storage.local.get(['vault'], (result: any) => {
//       const vault = result.vault || [];
//       const currentOrigin = window.location.origin;
//       const savedPasswords = vault.filter(
//         (item: any) => item.url === currentOrigin,
//       );

//       if (savedPasswords.length > 0) {
//         const usernameField = findUsernameField(passwordField.form!);
//         if (usernameField) {
//           showAutoFillPopup(savedPasswords, usernameField, passwordField);
//         }
//       }
//     });
//   });

//   // Add tooltip
//   iconContainer.title = `${passwordCount} saved password${passwordCount > 1 ? 's' : ''} - Click to auto-fill`;

//   // Insert icon into DOM
//   if (parent) {
//     parent.style.position = 'relative';
//     parent.appendChild(iconContainer);
//   } else {
//     // Fallback: insert after input
//     inputField.insertAdjacentElement('afterend', iconContainer);
//   }
// }

// // Check and add vault icon to fields
// function checkAndAddVaultIcon(passwordField: HTMLInputElement) {
//   chrome.storage.local.get(['vault', 'isAuthenticated'], (result: any) => {
//     if (!result.isAuthenticated) return;

//     const vault = result.vault || [];
//     const currentOrigin = window.location.origin;
//     const savedPasswords = vault.filter(
//       (item: any) => item.url === currentOrigin,
//     );

//     if (savedPasswords.length > 0) {
//       // Add icon to password field
//       addVaultIcon(passwordField, passwordField, savedPasswords.length);

//       // Also add to username field if exists
//       const form = passwordField.form;
//       if (form) {
//         const usernameField = findUsernameField(form);
//         if (usernameField) {
//           addVaultIcon(usernameField, passwordField, savedPasswords.length);
//         }
//       }
//     }
//   });
// }

// // Show the auto-save popup
// function showSavePopup(credentials: {
//   url: string;
//   username: string;
//   password: string;
// }) {
//   // Remove existing popup if any
//   if (popupRoot) {
//     popupRoot.remove();
//     popupRoot = null;
//   }

//   // Create popup container
//   popupRoot = document.createElement('div');
//   popupRoot.id = 'vault-manager-popup-root';
//   document.body.appendChild(popupRoot);

//   // Inject the popup HTML and styles
//   popupRoot.innerHTML = `
//     <div id="vault-save-popup" style="
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       z-index: 2147483647;
//       width: 340px;
//       background-color: white;
//       border-radius: 12px;
//       box-shadow: 0 10px 40px rgba(0,0,0,0.2);
//       padding: 20px;
//       font-family: system-ui, -apple-system, sans-serif;
//       border: 1px solid #e5e7eb;
//     ">
//       <!-- Header -->
//       <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
//         <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1f2937;">
//           🔐 Save Password?
//         </h3>
//         <button id="vault-popup-close" style="
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 4px;
//           display: flex;
//           align-items: center;
//           color: #6b7280;
//           font-size: 20px;
//         ">✕</button>
//       </div>

//       <!-- Website Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Website
//         </label>
//         <input
//           id="vault-site-input"
//           type="text"
//           value="${new URL(credentials.url).hostname.replace('www.', '')}"
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Username Field -->
//       <div style="margin-bottom: 12px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Username
//         </label>
//         <input
//           type="text"
//           value="${credentials.username}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Password Field -->
//       <div style="margin-bottom: 16px;">
//         <label style="display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 6px;">
//           Password
//         </label>
//         <input
//           type="password"
//           value="${credentials.password}"
//           readonly
//           style="
//             width: 100%;
//             padding: 10px 12px;
//             border: 1px solid #d1d5db;
//             border-radius: 8px;
//             font-size: 14px;
//             background-color: #f9fafb;
//             box-sizing: border-box;
//             outline: none;
//           "
//         />
//       </div>

//       <!-- Action Buttons -->
//       <div style="display: flex; gap: 10px;">
//         <button id="vault-popup-cancel" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: 1px solid #d1d5db;
//           border-radius: 8px;
//           background-color: white;
//           color: #374151;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Cancel</button>
//         <button id="vault-popup-save" style="
//           flex: 1;
//           padding: 10px 16px;
//           border: none;
//           border-radius: 8px;
//           background-color: #6366f1;
//           color: white;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//         ">Save</button>
//       </div>
//     </div>
//   `;

//   // Add event listeners
//   const closeBtn = popupRoot.querySelector(
//     '#vault-popup-close',
//   ) as HTMLButtonElement;
//   const cancelBtn = popupRoot.querySelector(
//     '#vault-popup-cancel',
//   ) as HTMLButtonElement;
//   const saveBtn = popupRoot.querySelector(
//     '#vault-popup-save',
//   ) as HTMLButtonElement;
//   const siteInput = popupRoot.querySelector(
//     '#vault-site-input',
//   ) as HTMLInputElement;

//   const closePopup = () => {
//     if (popupRoot) {
//       popupRoot.remove();
//       popupRoot = null;
//     }
//   };

//   closeBtn?.addEventListener('click', closePopup);
//   cancelBtn?.addEventListener('click', closePopup);

//   saveBtn?.addEventListener('click', () => {
//     const siteName = siteInput?.value || credentials.url;

//     // Send message with proper error handling
//     chrome.runtime.sendMessage(
//       {
//         type: 'SAVE_PASSWORD',
//         payload: {
//           url: credentials.url,
//           site: siteName,
//           username: credentials.username,
//           password: credentials.password,
//         },
//       },
//       (response) => {
//         // Handle response or error
//         if (chrome.runtime.lastError) {
//           console.error(
//             'Vault Manager - Error saving password:',
//             chrome.runtime.lastError.message,
//           );
//         } else if (response && response.success) {
//           console.log('Vault Manager - Password saved successfully');

//           // Refresh vault icons after saving
//           setTimeout(() => {
//             document
//               .querySelectorAll("input[type='password']")
//               .forEach((field) => {
//                 checkAndAddVaultIcon(field as HTMLInputElement);
//               });
//           }, 500);
//         }
//       },
//     );

//     closePopup();
//   });
// }

// function handlePasswordField(passwordField: HTMLInputElement) {
//   if (attachedFields.has(passwordField)) return;
//   attachedFields.add(passwordField);

//   // Check and add vault icon
//   checkAndAddVaultIcon(passwordField);

//   passwordField.addEventListener('input', () => {
//     // Check authentication status to show appropriate visual feedback
//     chrome.storage.local.get(['isAuthenticated'], (result) => {
//       if (passwordField.value.length > 0) {
//         if (result.isAuthenticated) {
//           // User is logged in - show blue outline (monitoring)
//           passwordField.style.outline = '2px solid #6366f1';
//           passwordField.style.outlineOffset = '2px';
//         } else {
//           // User is NOT logged in - show yellow outline (warning)
//           passwordField.style.outline = '2px solid #f59e0b';
//           passwordField.style.outlineOffset = '2px';
//           passwordField.title = 'Log in to Vault Manager to save this password';
//         }
//       } else {
//         passwordField.style.outline = '';
//         passwordField.style.outlineOffset = '';
//         passwordField.title = '';
//       }
//     });
//   });

//   passwordField.addEventListener('blur', () => {
//     // Reset outline
//     passwordField.style.outline = '';
//     passwordField.style.outlineOffset = '';

//     const form = passwordField.form;
//     if (!form) return;

//     const usernameField = findUsernameField(form);

//     if (!usernameField || !passwordField.value || !usernameField.value) return;

//     const credentials = {
//       url: window.location.origin,
//       username: usernameField.value,
//       password: passwordField.value,
//     };

//     // ✅ CHECK IF USER IS AUTHENTICATED BEFORE SHOWING POPUP
//     chrome.storage.local.get(['isAuthenticated'], (result) => {
//       if (result.isAuthenticated) {
//         // User is logged in - show the save popup
//         showSavePopup(credentials);
//       } else {
//         // User is NOT logged in - optionally show a message
//         console.log('Vault Manager: Please log in to save passwords');

//         // Optional: Show a notification reminder
//         chrome.runtime.sendMessage(
//           {
//             type: 'SHOW_LOGIN_REMINDER',
//           },
//           () => {
//             if (chrome.runtime.lastError) {
//               // Silently handle error (extension might be reloading)
//               console.log('Vault Manager: Could not send login reminder');
//             }
//           },
//         );
//       }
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

// // Listen for storage changes to update icons
// chrome.storage.onChanged.addListener((changes, areaName) => {
//   if (areaName === 'local' && changes.vault) {
//     // Refresh all vault icons when passwords are added/removed
//     setTimeout(() => {
//       // Remove old icons
//       document.querySelectorAll('.vault-icon-trigger').forEach((icon) => {
//         icon.remove();
//       });

//       // Re-check and add icons
//       document.querySelectorAll("input[type='password']").forEach((field) => {
//         checkAndAddVaultIcon(field as HTMLInputElement);
//       });
//     }, 300);
//   }
// });

// // Start monitoring when DOM is ready
// if (document.readyState === 'loading') {
//   document.addEventListener('DOMContentLoaded', monitorPasswordFields);
// } else {
//   monitorPasswordFields();
// }

//testing 3
/// <reference types="chrome" />

// TypeScript interfaces
interface PasswordItem {
  id: string;
  url: string;
  site: string;
  username: string;
  password: string;
  createdAt?: string;
}

// Track attached fields to avoid double listeners
const attachedFields = new WeakSet<HTMLInputElement>();
let popupRoot: HTMLDivElement | null = null;
let autoFillPopupRoot: HTMLDivElement | null = null;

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

// Show auto-fill popup with saved passwords
function showAutoFillPopup(
  passwords: PasswordItem[],
  usernameField: HTMLInputElement,
  passwordField: HTMLInputElement,
  iconElement: HTMLElement,
) {
  // Remove existing popup if any
  if (autoFillPopupRoot) {
    autoFillPopupRoot.remove();
    autoFillPopupRoot = null;
  }

  // Get position of the icon
  const rect = iconElement.getBoundingClientRect();

  // Create popup container
  autoFillPopupRoot = document.createElement('div');
  autoFillPopupRoot.id = 'vault-autofill-popup-root';
  document.body.appendChild(autoFillPopupRoot);

  // Generate password list HTML
  const generatePasswordListHTML = (filteredPasswords: PasswordItem[]) => {
    if (filteredPasswords.length === 0) {
      return `
        <div style="
          padding: 40px 20px;
          text-align: center;
          color: #9ca3af;
        ">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="margin: 0 auto 12px;">
            <circle cx="11" cy="11" r="8" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <div style="font-size: 14px;">No passwords found</div>
        </div>
      `;
    }

    return filteredPasswords
      .map(
        (pwd, index) => `
      <div class="vault-password-item" data-index="${index}" data-id="${pwd.id}" style="
        padding: 14px 16px;
        cursor: pointer;
        border-bottom: 1px solid #f3f4f6;
        display: flex;
        align-items: center;
        gap: 14px;
        transition: all 0.2s ease;
        background: white;
      " 
      onmouseover="this.style.backgroundColor='#f9fafb'; this.style.transform='translateX(4px)';" 
      onmouseout="this.style.backgroundColor='white'; this.style.transform='translateX(0)';">
        
        <!-- Icon -->
        <div style="
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 16px;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
        ">${pwd.site.charAt(0).toUpperCase()}</div>
        
        <!-- Content -->
        <div style="flex: 1; min-width: 0;">
          <div style="
            font-weight: 600; 
            color: #111827; 
            font-size: 14px; 
            margin-bottom: 2px;
            white-space: nowrap; 
            overflow: hidden; 
            text-overflow: ellipsis;
          ">${pwd.site}</div>
          <div style="
            font-size: 13px; 
            color: #6b7280;
            white-space: nowrap; 
            overflow: hidden; 
            text-overflow: ellipsis;
          ">${pwd.username}</div>
        </div>
        
        <!-- Arrow Icon -->
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" style="flex-shrink: 0; transition: transform 0.2s;">
          <path d="M9 18l6-6-6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    `,
      )
      .join('');
  };

  // Initial render
  const initialHTML = generatePasswordListHTML(passwords);

  // Inject the popup HTML
  autoFillPopupRoot.innerHTML = `
    <div id="vault-autofill-popup" style="
      position: fixed;
      top: ${rect.bottom + window.scrollY + 8}px;
      left: ${rect.right + window.scrollX - 420}px;
      z-index: 2147483647;
      width: 420px;
      max-height: 520px;
      background-color: white;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      overflow: hidden;
      animation: vaultSlideIn 0.2s ease-out;
    ">
      <style>
        @keyframes vaultSlideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        #vault-search-input:focus {
          outline: none;
          border-color: #6366f1 !important;
        }
        
        .vault-password-item svg {
          transition: transform 0.2s;
        }
        
        .vault-password-item:hover svg {
          transform: translateX(4px);
        }
      </style>

      <!-- Header -->
      <div style="
        padding: 16px 20px;
        border-bottom: 1px solid #e5e7eb;
        background: linear-gradient(to bottom, #fafbfc 0%, #ffffff 100%);
      ">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <!-- Key Icon -->
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2">
              <circle cx="8" cy="8" r="4"/>
              <path d="M12 8h8"/>
              <path d="M16 6v4"/>
              <path d="M20 6v4"/>
            </svg>
            <span style="
              font-size: 16px;
              font-weight: 700;
              color: #111827;
            ">Vault Manager</span>
          </div>
          
          <button id="vault-autofill-close" style="
            background: none;
            border: none;
            cursor: pointer;
            padding: 6px;
            display: flex;
            align-items: center;
            color: #6b7280;
            font-size: 20px;
            line-height: 1;
            border-radius: 6px;
            transition: all 0.2s;
          " onmouseover="this.style.backgroundColor='#f3f4f6'; this.style.color='#374151';" onmouseout="this.style.backgroundColor='transparent'; this.style.color='#6b7280';">✕</button>
        </div>

        <!-- Search Bar -->
        <div style="position: relative;">
          <!-- Search Icon -->
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" style="
            position: absolute;
            left: 12px;
            top: 50%;
            transform: translateY(-50%);
            pointer-events: none;
          ">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35" stroke-linecap="round"/>
          </svg>
          
          <input 
            type="text" 
            id="vault-search-input"
            placeholder="Search passwords..."
            style="
              width: 100%;
              padding: 10px 12px 10px 40px;
              border: 2px solid #e5e7eb;
              border-radius: 10px;
              font-size: 14px;
              box-sizing: border-box;
              transition: all 0.2s;
              background: white;
            "
          />
        </div>

        <!-- Count Badge -->
        <div style="
          margin-top: 10px;
          font-size: 12px;
          color: #6b7280;
          display: flex;
          align-items: center;
          gap: 6px;
        ">
          <div style="
            background: #6366f1;
            color: white;
            padding: 2px 8px;
            border-radius: 12px;
            font-weight: 600;
            font-size: 11px;
          ">${passwords.length}</div>
          <span>password${passwords.length !== 1 ? 's' : ''} saved</span>
        </div>
      </div>

      <!-- Password List -->
      <div id="vault-password-list" style="
        max-height: 400px; 
        overflow-y: auto;
        background: white;
      ">
        ${initialHTML}
      </div>
    </div>
  `;

  // Search functionality
  const searchInput = autoFillPopupRoot.querySelector(
    '#vault-search-input',
  ) as HTMLInputElement;
  const passwordList = autoFillPopupRoot.querySelector(
    '#vault-password-list',
  ) as HTMLDivElement;

  let currentPasswords = [...passwords];

  searchInput?.addEventListener('input', (e) => {
    const searchTerm = (e.target as HTMLInputElement).value.toLowerCase();

    currentPasswords = passwords.filter((pwd) => {
      return (
        pwd.site.toLowerCase().includes(searchTerm) ||
        pwd.username.toLowerCase().includes(searchTerm)
      );
    });

    passwordList.innerHTML = generatePasswordListHTML(currentPasswords);
    attachPasswordItemListeners();
  });

  // Close button handler
  const closeBtn = autoFillPopupRoot.querySelector('#vault-autofill-close');
  closeBtn?.addEventListener('click', () => {
    autoFillPopupRoot?.remove();
    autoFillPopupRoot = null;
  });

  // Password item click handlers
  function attachPasswordItemListeners() {
    const passwordItems = autoFillPopupRoot?.querySelectorAll(
      '.vault-password-item',
    );
    passwordItems?.forEach((item) => {
      item.addEventListener('click', () => {
        const itemId = item.getAttribute('data-id');
        const selectedPassword = passwords.find((p) => p.id === itemId);

        if (selectedPassword) {
          // Auto-fill the fields
          usernameField.value = selectedPassword.username;
          passwordField.value = selectedPassword.password;

          // Trigger change events
          usernameField.dispatchEvent(new Event('input', { bubbles: true }));
          usernameField.dispatchEvent(new Event('change', { bubbles: true }));
          passwordField.dispatchEvent(new Event('input', { bubbles: true }));
          passwordField.dispatchEvent(new Event('change', { bubbles: true }));

          // Visual feedback
          usernameField.style.outline = '2px solid #10b981';
          passwordField.style.outline = '2px solid #10b981';
          setTimeout(() => {
            usernameField.style.outline = '';
            passwordField.style.outline = '';
          }, 1000);

          // Close popup
          autoFillPopupRoot?.remove();
          autoFillPopupRoot = null;

          console.log(
            'Vault Manager: Auto-filled password for',
            selectedPassword.site,
          );
        }
      });
    });
  }

  attachPasswordItemListeners();

  // Close popup when clicking outside
  setTimeout(() => {
    const closeOnClickOutside = (e: MouseEvent) => {
      if (autoFillPopupRoot && !autoFillPopupRoot.contains(e.target as Node)) {
        autoFillPopupRoot.remove();
        autoFillPopupRoot = null;
        document.removeEventListener('click', closeOnClickOutside);
      }
    };
    document.addEventListener('click', closeOnClickOutside);
  }, 100);

  // Auto-focus search input
  searchInput?.focus();
}

// Add vault icon to input field
function addVaultIcon(
  inputField: HTMLInputElement,
  passwordField: HTMLInputElement,
  passwordCount: number,
) {
  // Check if icon already exists
  if (inputField.parentElement?.querySelector('.vault-icon-trigger')) {
    return;
  }

  // Make parent position relative if not already
  const parent = inputField.parentElement;
  if (parent && getComputedStyle(parent).position === 'static') {
    parent.style.position = 'relative';
  }

  // Create icon container
  const iconContainer = document.createElement('div');
  iconContainer.className = 'vault-icon-trigger';
  // top:50%
  iconContainer.style.cssText = `
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    width: 32px;
    height: 32px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border-radius: 8px;
    z-index: 1000;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    filter: drop-shadow(0 2px 6px rgba(99, 102, 241, 0.2));
  `;

  // Add lock icon with gradient (centered)
  iconContainer.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Lock body -->
      <rect x="6" y="10" width="12" height="10" rx="2" 
            fill="url(#gradient)" 
            stroke="#6366f1" 
            stroke-width="1.5"/>
      
      <!-- Lock shackle -->
      <path d="M8 10V7a4 4 0 018 0v3" 
            stroke="#6366f1" 
            stroke-width="1.5" 
            stroke-linecap="round"/>
      
      <!-- Keyhole -->
      <circle cx="12" cy="15" r="1.5" fill="white"/>
      <path d="M12 16.5v1.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
      
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
        </linearGradient>
      </defs>
    </svg>
  `;

  // Hover effect
  iconContainer.addEventListener('mouseenter', () => {
    iconContainer.style.transform = 'translateY(-50%) scale(1.15)';
    iconContainer.style.filter =
      'drop-shadow(0 4px 12px rgba(99, 102, 241, 0.4))';
  });
  iconContainer.addEventListener('mouseleave', () => {
    iconContainer.style.transform = 'translateY(-50%) scale(1)';
    iconContainer.style.filter =
      'drop-shadow(0 2px 6px rgba(99, 102, 241, 0.2))';
  });

  // Click handler
  iconContainer.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();

    // Get saved passwords for this site
    chrome.storage.local.get(['vault'], (result) => {
      const vault: PasswordItem[] = (result.vault as PasswordItem[]) || [];
      const currentOrigin = window.location.origin;
      const savedPasswords = vault.filter((item) => item.url === currentOrigin);

      if (savedPasswords.length > 0) {
        const usernameField = findUsernameField(passwordField.form!);
        if (usernameField) {
          showAutoFillPopup(
            savedPasswords,
            usernameField,
            passwordField,
            iconContainer,
          );
        }
      }
    });
  });

  // Add tooltip
  iconContainer.title = `${passwordCount} saved password${passwordCount > 1 ? 's' : ''} - Click to auto-fill`;

  // Insert icon into DOM
  if (parent) {
    parent.style.position = 'relative';
    parent.appendChild(iconContainer);
  } else {
    // Fallback: insert after input
    inputField.insertAdjacentElement('afterend', iconContainer);
  }
}

// Check and add vault icon to fields
function checkAndAddVaultIcon(passwordField: HTMLInputElement) {
  chrome.storage.local.get(['vault', 'isAuthenticated'], (result) => {
    if (!result.isAuthenticated) return;

    const vault: PasswordItem[] = (result.vault as PasswordItem[]) || [];
    const currentOrigin = window.location.origin;
    const savedPasswords = vault.filter((item) => item.url === currentOrigin);

    if (savedPasswords.length > 0) {
      // Add icon to password field
      addVaultIcon(passwordField, passwordField, savedPasswords.length);

      // Also add to username field if exists
      const form = passwordField.form;
      if (form) {
        const usernameField = findUsernameField(form);
        if (usernameField) {
          addVaultIcon(usernameField, passwordField, savedPasswords.length);
        }
      }
    }
  });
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

    // Send message with proper error handling
    chrome.runtime.sendMessage(
      {
        type: 'SAVE_PASSWORD',
        payload: {
          url: credentials.url,
          site: siteName,
          username: credentials.username,
          password: credentials.password,
        },
      },
      (response) => {
        // Handle response or error
        if (chrome.runtime.lastError) {
          console.error(
            'Vault Manager - Error saving password:',
            chrome.runtime.lastError.message,
          );
        } else if (response && response.success) {
          console.log('Vault Manager - Password saved successfully');

          // Refresh vault icons after saving
          setTimeout(() => {
            document
              .querySelectorAll("input[type='password']")
              .forEach((field) => {
                checkAndAddVaultIcon(field as HTMLInputElement);
              });
          }, 500);
        }
      },
    );

    closePopup();
  });
}

function handlePasswordField(passwordField: HTMLInputElement) {
  if (attachedFields.has(passwordField)) return;
  attachedFields.add(passwordField);

  // Check and add vault icon
  checkAndAddVaultIcon(passwordField);

  passwordField.addEventListener('input', () => {
    // Check authentication status to show appropriate visual feedback
    chrome.storage.local.get(['isAuthenticated'], (result) => {
      if (passwordField.value.length > 0) {
        if (result.isAuthenticated) {
          // User is logged in - show blue outline (monitoring)
          passwordField.style.outline = '2px solid #6366f1';
          passwordField.style.outlineOffset = '2px';
        } else {
          // User is NOT logged in - show yellow outline (warning)
          passwordField.style.outline = '2px solid #f59e0b';
          passwordField.style.outlineOffset = '2px';
          passwordField.title = 'Log in to Vault Manager to save this password';
        }
      } else {
        passwordField.style.outline = '';
        passwordField.style.outlineOffset = '';
        passwordField.title = '';
      }
    });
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

    // ✅ CHECK IF USER IS AUTHENTICATED BEFORE SHOWING POPUP
    chrome.storage.local.get(['isAuthenticated'], (result) => {
      if (result.isAuthenticated) {
        // User is logged in - show the save popup
        showSavePopup(credentials);
      } else {
        // User is NOT logged in - optionally show a message
        console.log('Vault Manager: Please log in to save passwords');

        // Optional: Show a notification reminder
        chrome.runtime.sendMessage(
          {
            type: 'SHOW_LOGIN_REMINDER',
          },
          () => {
            if (chrome.runtime.lastError) {
              // Silently handle error (extension might be reloading)
              console.log('Vault Manager: Could not send login reminder');
            }
          },
        );
      }
    });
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

// Listen for storage changes to update icons
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes.vault) {
    // Refresh all vault icons when passwords are added/removed
    setTimeout(() => {
      // Remove old icons
      document.querySelectorAll('.vault-icon-trigger').forEach((icon) => {
        icon.remove();
      });

      // Re-check and add icons
      document.querySelectorAll("input[type='password']").forEach((field) => {
        checkAndAddVaultIcon(field as HTMLInputElement);
      });
    }, 300);
  }
});

// Start monitoring when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', monitorPasswordFields);
} else {
  monitorPasswordFields();
}
