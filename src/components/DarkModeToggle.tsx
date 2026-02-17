// import { useEffect, useState } from 'react';
// import { Moon, Sun } from 'lucide-react';

// export default function DarkModeToggle() {
//   const [isDark, setIsDark] = useState(false);

//   // Load dark mode preference
//   useEffect(() => {
//     chrome.storage.local.get(['darkMode'], (result: any) => {
//       if (result.darkMode !== undefined) {
//         setIsDark(result.darkMode);
//         applyTheme(result.darkMode);
//       }
//     });
//   }, []);

//   const applyTheme = (dark: boolean) => {
//     if (dark) {
//       document.documentElement.classList.add('dark');
//       document.body.style.backgroundColor = '#111827';
//     } else {
//       document.documentElement.classList.remove('dark');
//       document.body.style.backgroundColor = '#f3f4f6';
//     }
//   };

//   const toggleDarkMode = () => {
//     const newMode = !isDark;
//     setIsDark(newMode);
//     chrome.storage.local.set({ darkMode: newMode });
//     applyTheme(newMode);
//   };

//   return (
//     <button
//       onClick={toggleDarkMode}
//       className='relative flex items-center justify-center w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full transition-all duration-300 hover:bg-gray-400 dark:hover:bg-gray-500'
//       title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
//     >
//       {/* Toggle Background */}
//       <div
//         className={`absolute left-1 w-5 h-5 bg-white dark:bg-gray-800 rounded-full shadow-md transition-transform duration-300 flex items-center justify-center ${
//           isDark ? 'transform translate-x-7' : ''
//         }`}
//       >
//         {isDark ? (
//           <Moon size={14} className='text-indigo-400' />
//         ) : (
//           <Sun size={14} className='text-yellow-500' />
//         )}
//       </div>
//     </button>
//   );
// }

// import { useEffect, useState } from 'react';
// import { Moon, Sun } from 'lucide-react';

// export default function DarkModeToggle() {
//   const [isDark, setIsDark] = useState(false);

//   useEffect(() => {
//     // Load and apply on mount
//     chrome.storage.local.get(['darkMode'], (result: any) => {
//       const darkMode = result.darkMode || false;
//       setIsDark(darkMode);
//       applyTheme(darkMode);
//     });

//     // Listen for storage changes
//     const handleStorageChange = (
//       changes: { [key: string]: chrome.storage.StorageChange },
//       areaName: string,
//     ) => {
//       if (areaName === 'local' && changes.darkMode) {
//         const newDarkMode = changes.darkMode.newValue as any;
//         setIsDark(newDarkMode);
//         applyTheme(newDarkMode);
//       }
//     };

//     chrome.storage.onChanged.addListener(handleStorageChange);
//     return () => chrome.storage.onChanged.removeListener(handleStorageChange);
//   }, []);

//   const applyTheme = (dark: boolean) => {
//     const root = document.getElementById('root');
//     const html = document.documentElement;
//     const body = document.body;

//     if (dark) {
//       // Add dark class
//       html.setAttribute('class', 'dark');
//       body.setAttribute('class', 'dark');

//       // Apply inline styles as backup
//       body.style.backgroundColor = '#111827';
//       body.style.color = '#f3f4f6';

//       if (root) {
//         root.style.backgroundColor = '#111827';
//         root.style.color = '#f3f4f6';
//       }

//       // Store in CSS variable
//       document.documentElement.style.setProperty('--theme-mode', 'dark');

//       console.log('✅ Dark mode ON');
//     } else {
//       // Remove dark class
//       html.setAttribute('class', '');
//       body.setAttribute('class', '');

//       // Apply inline styles
//       body.style.backgroundColor = '#f3f4f6';
//       body.style.color = '#111827';

//       if (root) {
//         root.style.backgroundColor = '#f3f4f6';
//         root.style.color = '#111827';
//       }

//       // Store in CSS variable
//       document.documentElement.style.setProperty('--theme-mode', 'light');

//       console.log('✅ Light mode ON');
//     }
//   };

//   const toggleDarkMode = () => {
//     const newMode = !isDark;
//     setIsDark(newMode);

//     // Apply immediately
//     applyTheme(newMode);

//     // Save to storage
//     chrome.storage.local.set({ darkMode: newMode }, () => {
//       console.log('💾 Saved to storage:', newMode);

//       // Trigger a re-render by dispatching custom event
//       window.dispatchEvent(
//         new CustomEvent('darkModeChange', { detail: newMode }),
//       );
//     });
//   };

//   return (
//     <button
//       onClick={toggleDarkMode}
//       className='relative flex items-center justify-center w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full transition-all duration-300 hover:bg-gray-400 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500'
//       style={{
//         backgroundColor: isDark ? '#4b5563' : '#d1d5db',
//       }}
//       title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
//     >
//       <div
//         className={`absolute left-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 flex items-center justify-center ${
//           isDark ? 'translate-x-7' : ''
//         }`}
//         style={{
//           transform: isDark ? 'translateX(28px)' : 'translateX(0)',
//         }}
//       >
//         {isDark ? (
//           <Moon
//             size={14}
//             className='text-indigo-400'
//             style={{ color: '#818cf8' }}
//           />
//         ) : (
//           <Sun
//             size={14}
//             className='text-yellow-500'
//             style={{ color: '#eab308' }}
//           />
//         )}
//       </div>
//     </button>
//   );
// }

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Load and apply on mount
    chrome.storage.local.get(['darkMode'], (result: any) => {
      const darkMode = result.darkMode || false;
      setIsDark(darkMode);
      applyTheme(darkMode);
    });

    // Listen for storage changes
    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string,
    ) => {
      if (areaName === 'local' && changes.darkMode) {
        const newDarkMode = changes.darkMode.newValue as any;
        setIsDark(newDarkMode);
        applyTheme(newDarkMode);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);
    return () => chrome.storage.onChanged.removeListener(handleStorageChange);
  }, []);

  const applyTheme = (dark: boolean) => {
    const root = document.getElementById('root');
    const html = document.documentElement;
    const body = document.body;

    if (dark) {
      // Add dark class
      html.setAttribute('class', 'dark');
      body.setAttribute('class', 'dark');

      // Apply inline styles as backup
      body.style.backgroundColor = '#111827';
      body.style.color = '#f3f4f6';

      if (root) {
        root.style.backgroundColor = '#111827';
        root.style.color = '#f3f4f6';
      }

      // Store in CSS variable
      document.documentElement.style.setProperty('--theme-mode', 'dark');

      console.log('✅ Dark mode ON');
    } else {
      // Remove dark class
      html.setAttribute('class', '');
      body.setAttribute('class', '');

      // Apply inline styles
      body.style.backgroundColor = '#f3f4f6';
      body.style.color = '#111827';

      if (root) {
        root.style.backgroundColor = '#f3f4f6';
        root.style.color = '#111827';
      }

      // Store in CSS variable
      document.documentElement.style.setProperty('--theme-mode', 'light');

      console.log('✅ Light mode ON');
    }
  };

  const toggleDarkMode = () => {
    const newMode = !isDark;
    setIsDark(newMode);

    // Apply immediately
    applyTheme(newMode);

    // Save to storage
    chrome.storage.local.set({ darkMode: newMode }, () => {
      console.log('💾 Saved to storage:', newMode);

      // Trigger a re-render by dispatching custom event
      window.dispatchEvent(
        new CustomEvent('darkModeChange', { detail: newMode }),
      );
    });
  };

  return (
    <button
      onClick={toggleDarkMode}
      className='relative flex items-center justify-center w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full transition-all duration-300 hover:bg-gray-400 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500'
      style={{
        backgroundColor: isDark ? '#4b5563' : '#d1d5db',
      }}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div
        className={`absolute left-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 flex items-center justify-center ${
          isDark ? 'translate-x-7' : ''
        }`}
        // style={{
        //   transform: isDark ? 'translateX(28px)' : 'translateX(0)',
        // }}
      >
        {isDark ? (
          <Moon
            size={14}
            className='text-indigo-400'
            style={{ color: '#818cf8' }}
          />
        ) : (
          <Sun
            size={14}
            className='text-yellow-500'
            style={{ color: '#eab308' }}
          />
        )}
      </div>
    </button>
  );
}
