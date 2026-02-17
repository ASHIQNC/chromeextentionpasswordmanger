// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Settings() {
//   const navigate = useNavigate();

//   const [oldPassword, setOldPassword] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [error, setError] = useState('');

//   const hashPassword = async (password: string) => {
//     const encoder = new TextEncoder();
//     const data = encoder.encode(password);
//     const hashBuffer = await crypto.subtle.digest('SHA-256', data);
//     const hashArray = Array.from(new Uint8Array(hashBuffer));
//     return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
//   };

//   const handleChangePassword = async () => {
//     setError('');

//     if (!oldPassword || !newPassword || !confirmPassword) {
//       setError('All fields are required');
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       setError('New passwords do not match');
//       return;
//     }

//     chrome.storage.local.get(['masterHash'], async (result) => {
//       const storedHash = result.masterHash;

//       const oldHash = await hashPassword(oldPassword);

//       if (oldHash !== storedHash) {
//         setError('Old password is incorrect');
//         return;
//       }

//       const newHash = await hashPassword(newPassword);

//       chrome.storage.local.set({ masterHash: newHash }, () => {
//         chrome.storage.local.remove('isAuthenticated', () => {
//           alert('Password changed successfully. Please login again.');
//           navigate('/');
//         });
//       });
//     });
//   };

//   return (
//     <div className='w-[420px] h-[600px] flex items-center justify-center bg-gray-100 p-6'>
//       <div className='w-full bg-white rounded-2xl shadow-xl p-8'>
//         <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
//           Change Master Password
//         </h1>

//         <input
//           type='password'
//           placeholder='Old Password'
//           value={oldPassword}
//           onChange={(e) => setOldPassword(e.target.value)}
//           className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-3 text-gray-800'
//         />

//         <input
//           type='password'
//           placeholder='New Password'
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//           className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-3 text-gray-800'
//         />

//         <input
//           type='password'
//           placeholder='Confirm New Password'
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-gray-800'
//         />

//         {error && (
//           <p className='text-red-500 text-sm mb-4 text-center'>{error}</p>
//         )}

//         <button
//           onClick={handleChangePassword}
//           className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300'
//         >
//           Update Password
//         </button>
//       </div>
//     </div>
//   );
// }

//dark mode suppot

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Moon,
  Sun,
  Trash2,
  Download,
  Shield,
  Key,
  LogOut,
  Lock,
} from 'lucide-react';
import DarkModeToggle from '../components/DarkModeToggle';

export default function Settings() {
  const navigate = useNavigate();

  // Change Password States
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  // General States
  const [passwords, setPasswords] = useState<any[]>([]);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Load dark mode preference and vault data
    chrome.storage.local.get(['darkMode', 'vault'], (result: any) => {
      if (result.darkMode !== undefined) {
        setIsDark(result.darkMode);
      }
      if (result.vault) {
        setPasswords(result.vault);
      }
    });
  }, []);

  // Hash password function
  const hashPassword = async (password: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  // Change master password
  const handleChangePassword = async () => {
    setError('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    chrome.storage.local.get(['masterHash'], async (result) => {
      const storedHash = result.masterHash;
      const oldHash = await hashPassword(oldPassword);

      if (oldHash !== storedHash) {
        setError('Old password is incorrect');
        return;
      }

      const newHash = await hashPassword(newPassword);

      chrome.storage.local.set({ masterHash: newHash }, () => {
        chrome.storage.local.remove('isAuthenticated', () => {
          alert('✅ Password changed successfully. Please login again.');
          navigate('/');
        });
      });
    });
  };

  // Export passwords
  const handleExportPasswords = () => {
    if (passwords.length === 0) {
      alert('No passwords to export');
      return;
    }

    const dataStr = JSON.stringify(passwords, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vault-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Clear all data
  const handleClearAllData = () => {
    if (
      window.confirm('⚠️ This will delete ALL saved passwords. Are you sure?')
    ) {
      if (window.confirm('This action cannot be undone. Continue?')) {
        chrome.storage.local.set({ vault: [] }, () => {
          setPasswords([]);
          alert('✅ All passwords deleted');
        });
      }
    }
  };

  // Logout
  const handleLogout = () => {
    if (window.confirm('Logout from Vault Manager?')) {
      chrome.storage.local.remove('isAuthenticated', () => {
        navigate('/');
      });
    }
  };

  return (
    <div className='w-105  min-h-screen bg-gray-100 dark:bg-gray-900 p-6 transition-colors duration-300'>
      <div className='max-w-4xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-800 dark:text-white mb-2'>
            Settings
          </h1>
          <p className='text-gray-600 dark:text-gray-400'>
            Manage your vault preferences and security
          </p>
        </div>

        {/* Settings Sections */}
        <div className='space-y-6'>
          {/* Appearance Section */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center'>
                {isDark ? (
                  <Moon
                    size={20}
                    className='text-indigo-600 dark:text-indigo-400'
                  />
                ) : (
                  <Sun
                    size={20}
                    className='text-indigo-600 dark:text-indigo-400'
                  />
                )}
              </div>
              <div>
                <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                  Appearance
                </h2>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Customize how Vault looks
                </p>
              </div>
            </div>

            <div className='flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg'>
              <div>
                <p className='font-medium text-gray-800 dark:text-white'>
                  Dark Mode
                </p>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Switch between light and dark theme
                </p>
              </div>
              <DarkModeToggle />
            </div>
          </div>

          {/* Change Master Password Section */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center'>
                <Lock
                  size={20}
                  className='text-yellow-600 dark:text-yellow-400'
                />
              </div>
              <div>
                <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                  Change Master Password
                </h2>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Update your master password
                </p>
              </div>
            </div>

            <div className='space-y-3'>
              <input
                type='password'
                placeholder='Old Password'
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className='w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors'
              />

              <input
                type='password'
                placeholder='New Password (min 8 characters)'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className='w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors'
              />

              <input
                type='password'
                placeholder='Confirm New Password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className='w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors'
              />

              {error && (
                <div className='p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg'>
                  <p className='text-red-600 dark:text-red-400 text-sm text-center'>
                    {error}
                  </p>
                </div>
              )}

              <button
                onClick={handleChangePassword}
                className='w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-medium py-3 rounded-lg transition-colors'
              >
                Update Password
              </button>

              <p className='text-xs text-gray-500 dark:text-gray-400 text-center'>
                You will be logged out after changing your password
              </p>
            </div>
          </div>

          {/* Security Section */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center'>
                <Shield
                  size={20}
                  className='text-green-600 dark:text-green-400'
                />
              </div>
              <div>
                <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                  Security
                </h2>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Your security information
                </p>
              </div>
            </div>

            <div className='space-y-3'>
              <div className='flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg'>
                <div className='flex items-center gap-3'>
                  <Key size={18} className='text-gray-600 dark:text-gray-400' />
                  <div>
                    <p className='font-medium text-gray-800 dark:text-white'>
                      Master Password
                    </p>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>
                      Encrypted with SHA-256
                    </p>
                  </div>
                </div>
                <div className='px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full'>
                  Secure
                </div>
              </div>

              <div className='flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg'>
                <div>
                  <p className='font-medium text-gray-800 dark:text-white'>
                    Saved Passwords
                  </p>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>
                    {passwords.length} password
                    {passwords.length !== 1 ? 's' : ''} stored locally
                  </p>
                </div>
                <div className='px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-full'>
                  {passwords.length}
                </div>
              </div>
            </div>
          </div>

          {/* Data Management Section */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center'>
                <Download
                  size={20}
                  className='text-purple-600 dark:text-purple-400'
                />
              </div>
              <div>
                <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                  Data Management
                </h2>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Export or clear your vault data
                </p>
              </div>
            </div>

            <div className='space-y-3'>
              <button
                onClick={handleExportPasswords}
                disabled={passwords.length === 0}
                className='w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
              >
                <div className='flex items-center gap-3'>
                  <Download
                    size={18}
                    className='text-indigo-600 dark:text-indigo-400'
                  />
                  <div className='text-left'>
                    <p className='font-medium text-gray-800 dark:text-white'>
                      Export Passwords
                    </p>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>
                      Download as JSON file
                    </p>
                  </div>
                </div>
                <span className='text-indigo-600 dark:text-indigo-400'>→</span>
              </button>

              <button
                onClick={handleClearAllData}
                className='w-full flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors border border-red-200 dark:border-red-800'
              >
                <div className='flex items-center gap-3'>
                  <Trash2
                    size={18}
                    className='text-red-600 dark:text-red-400'
                  />
                  <div className='text-left'>
                    <p className='font-medium text-red-700 dark:text-red-400'>
                      Clear All Data
                    </p>
                    <p className='text-sm text-red-600 dark:text-red-500'>
                      Permanently delete all passwords
                    </p>
                  </div>
                </div>
                <span className='text-red-600 dark:text-red-400'>⚠️</span>
              </button>
            </div>
          </div>

          {/* Account Section */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center'>
                <LogOut size={20} className='text-red-600 dark:text-red-400' />
              </div>
              <div>
                <h2 className='text-lg font-semibold text-gray-800 dark:text-white'>
                  Account
                </h2>
                <p className='text-sm text-gray-600 dark:text-gray-400'>
                  Session management
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className='w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors'
            >
              <div className='flex items-center gap-3'>
                <LogOut
                  size={18}
                  className='text-gray-600 dark:text-gray-400'
                />
                <div className='text-left'>
                  <p className='font-medium text-gray-800 dark:text-white'>
                    Logout
                  </p>
                  <p className='text-sm text-gray-600 dark:text-gray-400'>
                    Sign out from Vault Manager
                  </p>
                </div>
              </div>
              <span className='text-gray-600 dark:text-gray-400'>→</span>
            </button>
          </div>

          {/* Info Section */}
          <div className='bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white'>
            <h3 className='text-lg font-semibold mb-2'>
              🔐 Vault Manager v1.0
            </h3>
            <p className='text-sm text-indigo-100 mb-4'>
              Your passwords are encrypted with SHA-256 and stored locally on
              your device. We never send your data to external servers.
            </p>
            <div className='flex items-center gap-2 text-sm'>
              <div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
              <span className='text-indigo-100'>All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
