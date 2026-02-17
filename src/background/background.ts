//working code
// /// <reference types="chrome" />

// // Helper: update badge count for current tab
// function updateBadgeCount(tabId: number, url: string) {
//   try {
//     chrome.storage.local.get(['vault'], (result: any) => {
//       const vault: any[] = result.vault ?? [];
//       const origin = new URL(url).origin;

//       // Count passwords that match this origin
//       const count = vault.filter((item) => {
//         try {
//           // Handle both full URLs and just hostnames
//           const itemOrigin = item.url.startsWith('http')
//             ? new URL(item.url).origin
//             : item.url;
//           return itemOrigin === origin || item.url === origin;
//         } catch {
//           return false;
//         }
//       }).length;

//       chrome.action.setBadgeText({
//         text: count > 0 ? count.toString() : '',
//         tabId,
//       });

//       if (count > 0) {
//         chrome.action.setBadgeBackgroundColor({
//           color: '#6366f1',
//           tabId,
//         });
//       }
//     });
//   } catch (error) {
//     console.error('Error updating badge:', error);
//   }
// }

// // Listen for messages from content script
// chrome.runtime.onMessage.addListener((message, sender) => {
//   if (message.type === 'SAVE_PASSWORD') {
//     const { url, site, username, password } = message.payload;

//     chrome.storage.local.get(['vault'], (result: any) => {
//       const vault = result.vault ?? [];

//       // Check for duplicates (same url + username)
//       const isDuplicate = vault.some(
//         (item: any) => item.url === url && item.username === username,
//       );

//       if (!isDuplicate) {
//         const newPassword = {
//           id: Date.now().toString(),
//           url: url,
//           site: site,
//           username: username,
//           password: password,
//           createdAt: new Date().toISOString(),
//         };

//         vault.push(newPassword);
//         chrome.storage.local.set({ vault }, () => {
//           console.log('Password saved successfully');

//           // Update badge for all tabs with the same origin
//           chrome.tabs.query({}, (tabs) => {
//             tabs.forEach((tab) => {
//               if (tab.id && tab.url && tab.url.startsWith(url)) {
//                 updateBadgeCount(tab.id, tab.url);
//               }
//             });
//           });

//           // Show success notification
//           chrome.notifications.create({
//             type: 'basic',
//             iconUrl: 'icon.png',
//             title: 'Vault Manager',
//             message: `Password saved for ${site}`,
//             priority: 0,
//           });
//         });
//       } else {
//         console.log('Duplicate password, not saving');

//         // Show duplicate notification
//         chrome.notifications.create({
//           type: 'basic',
//           iconUrl: 'icon.png',
//           title: 'Vault Manager',
//           message: 'This password is already saved',
//           priority: 0,
//         });
//       }
//     });
//   }

//   // Handle password detection (legacy, if you want to keep notification option)
//   if (message.type === 'PASSWORD_DETECTED') {
//     if (sender.tab?.id && message.payload?.url) {
//       updateBadgeCount(sender.tab.id, message.payload.url);
//     }
//   }
// });

// // Update badge when tab becomes active
// chrome.tabs.onActivated.addListener((activeInfo) => {
//   chrome.tabs.get(activeInfo.tabId, (tab) => {
//     if (tab.id && tab.url && tab.url.startsWith('http')) {
//       updateBadgeCount(tab.id, tab.url);
//     }
//   });
// });

// // Update badge when tab finishes loading
// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (
//     changeInfo.status === 'complete' &&
//     tab.url &&
//     tab.url.startsWith('http')
//   ) {
//     updateBadgeCount(tabId, tab.url);
//   }
// });

// // Clean up old notifications
// chrome.notifications.onClosed.addListener(() => {
//   // Auto-cleanup
// });

//latest code for checking th euser logged in or not
/// <reference types="chrome" />

interface PasswordItem {
  id: string;
  url: string;
  site: string;
  username: string;
  password: string;
  createdAt?: string;
}

// Helper: update badge count for current tab
function updateBadgeCount(tabId: number, url: string) {
  try {
    chrome.storage.local.get(['vault'], (result) => {
      const vault: PasswordItem[] = (result.vault as PasswordItem[]) ?? [];
      const origin = new URL(url).origin;

      // Count passwords that match this origin
      const count = vault.filter((item) => {
        try {
          // Handle both full URLs and just hostnames
          const itemOrigin = item.url.startsWith('http')
            ? new URL(item.url).origin
            : item.url;
          return itemOrigin === origin || item.url === origin;
        } catch {
          return false;
        }
      }).length;

      chrome.action.setBadgeText({
        text: count > 0 ? count.toString() : '',
        tabId,
      });

      if (count > 0) {
        chrome.action.setBadgeBackgroundColor({
          color: '#6366f1',
          tabId,
        });
      }
    });
  } catch (error) {
    console.error('Error updating badge:', error);
  }
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SAVE_PASSWORD') {
    const { url, site, username, password } = message.payload;

    chrome.storage.local.get(['vault'], (result) => {
      const vault: PasswordItem[] = (result.vault as PasswordItem[]) ?? [];

      // Check for duplicates (same url + username)
      const isDuplicate = vault.some(
        (item) => item.url === url && item.username === username,
      );

      if (!isDuplicate) {
        const newPassword: PasswordItem = {
          id: Date.now().toString(),
          url: url,
          site: site,
          username: username,
          password: password,
          createdAt: new Date().toISOString(),
        };

        vault.push(newPassword);
        chrome.storage.local.set({ vault }, () => {
          console.log('Password saved successfully');

          // Update badge for all tabs with the same origin
          chrome.tabs.query({}, (tabs) => {
            tabs.forEach((tab) => {
              if (tab.id && tab.url && tab.url.startsWith(url)) {
                updateBadgeCount(tab.id, tab.url);
              }
            });
          });

          // Show success notification
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon.png',
            title: 'Vault Manager',
            message: `Password saved for ${site}`,
            priority: 0,
          });

          // Send success response back to content script
          sendResponse({ success: true });
        });
      } else {
        console.log('Duplicate password, not saving');

        // Show duplicate notification
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icon.png',
          title: 'Vault Manager',
          message: 'This password is already saved',
          priority: 0,
        });

        // Send response back to content script
        sendResponse({ success: false, reason: 'duplicate' });
      }
    });

    // Return true to indicate we will send a response asynchronously
    return true;
  }

  // Handle login reminder when user is not authenticated
  if (message.type === 'SHOW_LOGIN_REMINDER') {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icon.png',
      title: 'Vault Manager',
      message: 'Please log in to Vault Manager to save passwords',
      priority: 1,
    });
    sendResponse({ success: true });
    return true;
  }

  // Handle password detection (legacy, if you want to keep notification option)
  if (message.type === 'PASSWORD_DETECTED') {
    if (sender.tab?.id && message.payload?.url) {
      updateBadgeCount(sender.tab.id, message.payload.url);
    }
    sendResponse({ success: true });
    return true;
  }
});

// Update badge when tab becomes active
chrome.tabs.onActivated.addListener((activeInfo) => {
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab.id && tab.url && tab.url.startsWith('http')) {
      updateBadgeCount(tab.id, tab.url);
    }
  });
});

// Update badge when tab finishes loading
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (
    changeInfo.status === 'complete' &&
    tab.url &&
    tab.url.startsWith('http')
  ) {
    updateBadgeCount(tabId, tab.url);
  }
});

// Clean up old notifications
chrome.notifications.onClosed.addListener(() => {
  // Auto-cleanup
});
