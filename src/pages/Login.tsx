// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const navigate = useNavigate();

//   return (
//     <div className='w-[420px] h-[600px] flex items-center justify-center bg-gray-100 p-6'>
//       <div className='w-full bg-white rounded-2xl shadow-xl p-8'>
//         <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
//           Vault Login
//         </h1>

//         <input
//           type='password'
//           placeholder='Enter Master Password'
//           className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500'
//         />

//         <button
//           onClick={() => navigate('/dashboard')}
//           className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300'
//         >
//           Login Securely
//         </button>
//       </div>
//     </div>
//   );
// }

// //latest working
// import { useNavigate } from 'react-router-dom';
// import { useEffect, useState } from 'react';

// export default function Login() {
//   const navigate = useNavigate();

//   const [password, setPassword] = useState('');
//   const [storedHash, setStoredHash] = useState<string | null>(null);
//   const [error, setError] = useState('');

//   // Load master hash
//   useEffect(() => {
//     chrome.storage.local.get(['masterHash'], (result: any) => {
//       if (result.masterHash) {
//         setStoredHash(result.masterHash);
//       }
//     });
//   }, []);

//   // SHA-256 hash
//   const hashPassword = async (password: string) => {
//     const encoder = new TextEncoder();
//     const data = encoder.encode(password);
//     const hashBuffer = await crypto.subtle.digest('SHA-256', data);
//     const hashArray = Array.from(new Uint8Array(hashBuffer));
//     return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
//   };

//   const handleLogin = async () => {
//     setError('');

//     // ✅ Validation
//     if (!password.trim()) {
//       setError('Master password is required');
//       return;
//     }

//     const hashed = await hashPassword(password);

//     // First time setup
//     if (!storedHash) {
//       chrome.storage.local.set({ masterHash: hashed });
//       chrome.storage.local.set({ isAuthenticated: true });
//       navigate('/dashboard');
//       return;
//     }

//     // Verify password
//     if (hashed === storedHash) {
//       chrome.storage.local.set({ isAuthenticated: true });
//       navigate('/dashboard');
//     } else {
//       setError('Incorrect master password');
//     }
//   };
//   //checcking

//   useEffect(() => {
//     // Check if already authenticated
//     chrome.storage.local.get(['isAuthenticated'], (result: any) => {
//       if (result.isAuthenticated) {
//         navigate('/dashboard');
//       }
//     });
//   }, []);

//   return (
//     <div className='w-[420px] h-[600px] flex items-center justify-center bg-gray-100 p-6'>
//       <div className='w-full bg-white rounded-2xl shadow-xl p-8'>
//         <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
//           Vault Login
//         </h1>

//         <input
//           type='password'
//           placeholder={
//             storedHash ? 'Enter Master Password' : 'Create Master Password'
//           }
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-2
//                      text-gray-800 bg-white
//                      focus:outline-none focus:ring-2 focus:ring-indigo-500'
//         />

//         {error && (
//           <p className='text-red-500 text-sm mb-4 text-center'>{error}</p>
//         )}

//         <button
//           onClick={handleLogin}
//           className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300'
//         >
//           {storedHash ? 'Login Securely' : 'Create Vault'}
//         </button>
//       </div>
//     </div>
//   );
// }

import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Login() {
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [storedHash, setStoredHash] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load master hash
  useEffect(() => {
    chrome.storage.local.get(['masterHash'], (result: any) => {
      if (result.masterHash) {
        setStoredHash(result.masterHash);
      }
    });
  }, []);

  // Check if already authenticated
  useEffect(() => {
    chrome.storage.local.get(['isAuthenticated'], (result: any) => {
      if (result.isAuthenticated) {
        navigate('/dashboard');
      }
    });
  }, [navigate]);

  // SHA-256 hash
  const hashPassword = async (password: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  const handleLogin = async () => {
    setError('');
    setLoading(true);

    // Validation
    if (!password.trim()) {
      setError('Master password is required');
      setLoading(false);
      return;
    }

    if (!storedHash && password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    try {
      const hashed = await hashPassword(password);

      // First time setup
      if (!storedHash) {
        chrome.storage.local.set({ masterHash: hashed });
        chrome.storage.local.set({ isAuthenticated: true });
        navigate('/dashboard');
        return;
      }

      // Verify password
      if (hashed === storedHash) {
        chrome.storage.local.set({ isAuthenticated: true });
        navigate('/dashboard');
      } else {
        setError('Incorrect master password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className='w-[420px] h-[600px] flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 p-6'>
      <div className='w-full bg-white rounded-2xl shadow-2xl p-8'>
        {/* Header */}
        <div className='text-center mb-8'>
          <div className='w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4'>
            <svg
              className='w-8 h-8 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
              />
            </svg>
          </div>
          <h1 className='text-2xl font-bold text-gray-800 mb-2'>
            Vault Manager
          </h1>
          <p className='text-gray-500 text-sm'>
            {storedHash
              ? 'Enter your master password'
              : 'Create a master password to secure your vault'}
          </p>
        </div>

        {/* Password Input */}
        <div className='mb-6'>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Master Password
          </label>
          <input
            type='password'
            placeholder={
              storedHash ? 'Enter master password' : 'Create master password'
            }
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            onKeyPress={handleKeyPress}
            className='w-full border border-gray-300 rounded-lg px-4 py-3 
                     text-gray-800 bg-white
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition'
            autoFocus
          />
          {!storedHash && (
            <p className='text-xs text-gray-500 mt-2'>
              Minimum 8 characters. Remember this - you cannot recover it!
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className='mb-4 p-3 bg-red-50 border border-red-200 rounded-lg'>
            <p className='text-red-600 text-sm text-center'>{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {loading ? (
            <span className='flex items-center justify-center gap-2'>
              <svg
                className='animate-spin h-5 w-5 text-white'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                ></circle>
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                ></path>
              </svg>
              Processing...
            </span>
          ) : storedHash ? (
            'Unlock Vault'
          ) : (
            'Create Vault'
          )}
        </button>

        {/* Info Footer */}
        <div className='mt-6 text-center'>
          <p className='text-xs text-gray-400'>
            🔒 Your passwords are encrypted and stored locally
          </p>

          <p className='text-xs text-gray-500 mt-2'>
            © {new Date().getFullYear()} ASR. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
