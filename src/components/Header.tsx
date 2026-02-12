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
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordTable from '../components/PasswordTable';

import type { PasswordItem } from './PasswordManger/type';
import AddPasswordModal from './PasswordManger/AddPasswordManager';
import StatsChart from './StatsChart';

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
        // Type assertion: chrome.storage returns 'any', we know it's PasswordItem[]
        setPasswords((newValue as PasswordItem[]) || []);
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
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
    <div className='w-[420px] bg-gray-100 p-4 overflow-y-auto'>
      <div className='bg-white rounded-2xl shadow-lg p-5 mb-4 flex justify-between items-center'>
        <div>
          <h1 className='text-xl font-bold text-gray-800'>Vault</h1>
          <p className='text-sm text-gray-500 mt-1'>
            {passwords.length} password{passwords.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        <div className='flex gap-2'>
          <button
            onClick={() => setOpen(true)}
            className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg'
          >
            + Add
          </button>

          <button
            onClick={handleLogout}
            className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg'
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
