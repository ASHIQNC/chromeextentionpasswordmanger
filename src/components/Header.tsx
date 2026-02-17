// import { useEffect, useState } from 'react';
// import PasswordTable from '../components/PasswordTable';

// import type { PasswordItem } from './PasswordManger/type';
// import AddPasswordModal from './PasswordManger/AddPasswordManager';
// import StatsChart from './StatsChart';

// export default function Dashboard() {
//   const [passwords, setPasswords] = useState<PasswordItem[]>([]);
//   const [open, setOpen] = useState(false);

//   // Load from chrome storage
//   useEffect(() => {
//     chrome.storage.local.get(['vault'], (result: any) => {
//       if (result.vault) {
//         setPasswords(result.vault);
//       }
//     });
//   }, []);

//   // Save to chrome storage
//   const savePasswords = (data: PasswordItem[]) => {
//     setPasswords(data);
//     chrome.storage.local.set({ vault: data });
//   };

//   const addPassword = (item: PasswordItem) => {
//     const updated = [...passwords, item];
//     savePasswords(updated);
//   };
//   const deletePassword = (id: string) => {
//     const updated = passwords.filter((item) => item.id !== id);
//     setPasswords(updated);
//     chrome.storage.local.set({ vault: updated });
//   };

//   return (
//     <div className='w-[420px]  bg-gray-100 p-4 overflow-y-auto'>
//       <div className='bg-white rounded-2xl shadow-lg p-5 mb-4 flex justify-between items-center'>
//         <h1 className='text-xl font-bold text-gray-800'>Vault</h1>
//         <button
//           onClick={() => setOpen(true)}
//           className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg'
//         >
//           + Add
//         </button>
//       </div>
//       {/* Stats Chart */}
//       <StatsChart passwords={passwords} />
//       <br />
//       <br />
//       <PasswordTable data={passwords} onDelete={deletePassword} />
//       <br />
//       <br />
//       {open && (
//         <AddPasswordModal onClose={() => setOpen(false)} onSave={addPassword} />
//       )}
//     </div>
//   );
// }

//new dashboard

// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import PasswordTable from '../components/PasswordTable';

// import type { PasswordItem } from './PasswordManger/type';
// import AddPasswordModal from './PasswordManger/AddPasswordManager';
// import StatsChart from './StatsChart';

// export default function Dashboard() {
//   const [passwords, setPasswords] = useState<PasswordItem[]>([]);
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   // Load from chrome storage
//   useEffect(() => {
//     chrome.storage.local.get(['vault'], (result: any) => {
//       if (result.vault) {
//         setPasswords(result.vault);
//       }
//     });
//   }, []);

//   // Save to chrome storage
//   const savePasswords = (data: PasswordItem[]) => {
//     setPasswords(data);
//     chrome.storage.local.set({ vault: data });
//   };

//   const addPassword = (item: PasswordItem) => {
//     const updated = [...passwords, item];
//     savePasswords(updated);
//   };

//   const deletePassword = (id: string) => {
//     const updated = passwords.filter((item) => item.id !== id);
//     setPasswords(updated);
//     chrome.storage.local.set({ vault: updated });
//   };

//   // ✅ Logout function
//   const handleLogout = () => {
//     chrome.storage.local.remove('isAuthenticated', () => {
//       navigate('/');
//     });
//   };

//   return (
//     <div className='w-[420px]  bg-gray-100 p-4 overflow-y-auto'>
//       <div className='bg-white rounded-2xl shadow-lg p-5 mb-4 flex justify-between items-center'>
//         <h1 className='text-xl font-bold text-gray-800'>Vault</h1>

//         <div className='flex gap-2'>
//           <button
//             onClick={() => setOpen(true)}
//             className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg'
//           >
//             + Add
//           </button>

//           {/* ✅ Logout Button */}
//           <button
//             onClick={handleLogout}
//             className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg'
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Stats Chart */}
//       <StatsChart passwords={passwords} />
//       <br />
//       <br />

//       <PasswordTable data={passwords} onDelete={deletePassword} />
//       <br />
//       <br />

//       {open && (
//         <AddPasswordModal onClose={() => setOpen(false)} onSave={addPassword} />
//       )}
//     </div>
//   );
// }

// //working code
// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import PasswordTable from '../components/PasswordTable';

// import type { PasswordItem } from './PasswordManger/type';
// import AddPasswordModal from './PasswordManger/AddPasswordManager';
// import StatsChart from './StatsChart';

// export default function Dashboard() {
//   const [passwords, setPasswords] = useState<PasswordItem[]>([]);
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   // Load from chrome storage
//   useEffect(() => {
//     const loadPasswords = () => {
//       chrome.storage.local.get(['vault'], (result) => {
//         if (result.vault && Array.isArray(result.vault)) {
//           setPasswords(result.vault as PasswordItem[]);
//         }
//       });
//     };

//     loadPasswords();

//     // Listen for storage changes (when passwords are saved from content script)
//     const handleStorageChange = (
//       changes: { [key: string]: chrome.storage.StorageChange },
//       areaName: string,
//     ) => {
//       if (areaName === 'local' && changes.vault) {
//         const newValue = changes.vault.newValue;
//         // Type assertion: chrome.storage returns 'any', we know it's PasswordItem[]
//         setPasswords((newValue as PasswordItem[]) || []);
//       }
//     };

//     chrome.storage.onChanged.addListener(handleStorageChange);

//     return () => {
//       chrome.storage.onChanged.removeListener(handleStorageChange);
//     };
//   }, []);

//   // Save to chrome storage
//   const savePasswords = (data: PasswordItem[]) => {
//     setPasswords(data);
//     chrome.storage.local.set({ vault: data });
//   };

//   const addPassword = (item: Omit<PasswordItem, 'id' | 'createdAt'>) => {
//     const newItem: PasswordItem = {
//       ...item,
//       id: Date.now().toString(),
//       createdAt: new Date().toISOString(),
//     };
//     const updated = [...passwords, newItem];
//     savePasswords(updated);
//   };

//   const deletePassword = (id: string) => {
//     const updated = passwords.filter((item) => item.id !== id);
//     savePasswords(updated);
//   };

//   // Logout function
//   const handleLogout = () => {
//     chrome.storage.local.remove('isAuthenticated', () => {
//       navigate('/');
//     });
//   };

//   return (
//     <div className='w-[420px] bg-gray-100 p-4 overflow-y-auto'>
//       <div className='bg-white rounded-2xl shadow-lg p-5 mb-4 flex justify-between items-center'>
//         <div>
//           <h1 className='text-xl font-bold text-gray-800'>Vault</h1>
//           <p className='text-sm text-gray-500 mt-1'>
//             {passwords.length} password{passwords.length !== 1 ? 's' : ''} saved
//           </p>
//         </div>

//         <div className='flex gap-2'>
//           <button
//             onClick={() => setOpen(true)}
//             className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg'
//           >
//             + Add
//           </button>

//           <button
//             onClick={handleLogout}
//             className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg'
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Stats Chart */}
//       <StatsChart passwords={passwords} />
//       <br />
//       <br />

//       <PasswordTable data={passwords} onDelete={deletePassword} />
//       <br />
//       <br />

//       {open && (
//         <AddPasswordModal onClose={() => setOpen(false)} onSave={addPassword} />
//       )}
//     </div>
//   );
// }

//dark mode working example
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordTable from '../components/PasswordTable';

import type { PasswordItem } from './PasswordManger/type';
import AddPasswordModal from './PasswordManger/AddPasswordManager';
import StatsChart from './StatsChart';
import DarkModeToggle from '../components/DarkModeToggle';

export default function Dashboard() {
  const [passwords, setPasswords] = useState<PasswordItem[]>([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Load from chrome storage
  useEffect(() => {
    const loadPasswords = () => {
      chrome.storage.local.get(['vault'], (result) => {
        if (result.vault && Array.isArray(result.vault)) {
          setPasswords(result.vault as PasswordItem[]);
        }
      });
    };

    loadPasswords();

    // Listen for storage changes (when passwords are saved from content script)
    const handleStorageChange = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string,
    ) => {
      if (areaName === 'local' && changes.vault) {
        const newValue = changes.vault.newValue;
        setPasswords((newValue as PasswordItem[]) || []);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  // Apply dark mode on mount
  useEffect(() => {
    chrome.storage.local.get(['darkMode'], (result) => {
      if (result.darkMode) {
        document.documentElement.classList.add('dark');
        document.body.style.backgroundColor = '#111827';
      } else {
        document.documentElement.classList.remove('dark');
        document.body.style.backgroundColor = '#f3f4f6';
      }
    });
  }, []);

  // Save to chrome storage
  const savePasswords = (data: PasswordItem[]) => {
    setPasswords(data);
    chrome.storage.local.set({ vault: data });
  };

  const addPassword = (item: Omit<PasswordItem, 'id' | 'createdAt'>) => {
    const newItem: PasswordItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...passwords, newItem];
    savePasswords(updated);
  };

  const deletePassword = (id: string) => {
    const updated = passwords.filter((item) => item.id !== id);
    savePasswords(updated);
  };

  // Logout function
  const handleLogout = () => {
    chrome.storage.local.remove('isAuthenticated', () => {
      navigate('/');
    });
  };

  return (
    <div className='w-105 min-h-[600px] bg-gray-100 dark:bg-gray-900 p-4 overflow-y-auto transition-colors duration-300'>
      <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 mb-4'>
        <div className='flex justify-between items-start mb-4'>
          <div>
            <h1 className='text-xl font-bold text-gray-800 dark:text-white'>
              Vault
            </h1>
            <p className='text-sm text-gray-500 dark:text-gray-400 mt-1'>
              {passwords.length} password{passwords.length !== 1 ? 's' : ''}{' '}
              saved
            </p>
          </div>

          <DarkModeToggle />
        </div>

        <div className='flex gap-2'>
          <button
            onClick={() => setOpen(true)}
            className='bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white px-4 py-2 rounded-lg transition-colors'
          >
            + Add
          </button>

          <button
            onClick={handleLogout}
            className='bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors'
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Chart */}
      <StatsChart passwords={passwords} />
      <br />
      <br />

      <PasswordTable data={passwords} onDelete={deletePassword} />
      <br />
      <br />

      {open && (
        <AddPasswordModal onClose={() => setOpen(false)} onSave={addPassword} />
      )}
    </div>
  );
}
