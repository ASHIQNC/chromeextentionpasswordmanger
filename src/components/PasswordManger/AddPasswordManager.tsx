// import { useState, useEffect } from 'react';
// import { v4 as uuidv4 } from 'uuid';
// import type { PasswordItem } from './type';

// export default function AddPasswordModal({
//   onClose,
//   onSave,
// }: {
//   onClose: () => void;
//   onSave: (item: PasswordItem) => void;
// }) {
//   const [site, setSite] = useState('');
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   // Close modal on ESC key
//   useEffect(() => {
//     const handleEsc = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onClose();
//     };

//     window.addEventListener('keydown', handleEsc);
//     return () => window.removeEventListener('keydown', handleEsc);
//   }, [onClose]);

//   const handleSubmit = () => {
//     if (!site || !username || !password) return;

//     onSave({
//       id: uuidv4(),
//       site,
//       username,
//       password,
//     });

//     setSite('');
//     setUsername('');
//     setPassword('');
//     onClose();
//   };

//   return (
//     <div
//       className='fixed inset-0 bg-black/40 flex items-center justify-center z-50'
//       onClick={onClose}
//     >
//       {/* Modal Card */}
//       <div
//         className='bg-white rounded-2xl p-6 w-[380px] shadow-2xl animate-fadeIn'
//         onClick={(e) => e.stopPropagation()}
//       >
//         <h2 className='text-xl font-semibold text-gray-800 mb-6'>
//           Add New Password
//         </h2>

//         {/* Website */}
//         <input
//           placeholder='Website'
//           className='w-full border border-gray-300 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'
//           value={site}
//           onChange={(e) => setSite(e.target.value)}
//         />

//         {/* Username */}
//         <input
//           placeholder='Username / Email'
//           className='w-full border border-gray-300 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         {/* Password */}
//         <input
//           placeholder='Password'
//           type='password'
//           className='w-full border border-gray-300 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {/* Buttons */}
//         <div className='flex justify-end gap-3'>
//           <button
//             onClick={onClose}
//             className='px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition'
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleSubmit}
//             className='px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition shadow-md'
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// //without dark mode
// import { useState } from 'react';
// import type { PasswordItem } from './type';

// interface AddPasswordModalProps {
//   onClose: () => void;
//   onSave: (item: Omit<PasswordItem, 'id' | 'createdAt'>) => void;
// }

// export default function AddPasswordModal({
//   onClose,
//   onSave,
// }: AddPasswordModalProps) {
//   const [formData, setFormData] = useState({
//     site: '',
//     url: '',
//     username: '',
//     password: '',
//   });
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.site.trim()) {
//       newErrors.site = 'Site name is required';
//     }

//     if (!formData.url.trim()) {
//       newErrors.url = 'Website URL is required';
//     } else {
//       // Validate URL format
//       try {
//         let testUrl = formData.url;
//         if (!testUrl.startsWith('http://') && !testUrl.startsWith('https://')) {
//           testUrl = 'https://' + testUrl;
//         }
//         new URL(testUrl);
//       } catch {
//         newErrors.url = 'Please enter a valid URL';
//       }
//     }

//     if (!formData.username.trim()) {
//       newErrors.username = 'Username is required';
//     }

//     if (!formData.password.trim()) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 4) {
//       newErrors.password = 'Password must be at least 4 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = () => {
//     if (!validateForm()) return;

//     // Ensure URL has protocol
//     let finalUrl = formData.url.trim();
//     if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
//       finalUrl = 'https://' + finalUrl;
//     }

//     onSave({
//       site: formData.site.trim(),
//       url: finalUrl,
//       username: formData.username.trim(),
//       password: formData.password,
//     });

//     onClose();
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter') {
//       handleSubmit();
//     }
//   };

//   return (
//     <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
//       <div className='bg-white rounded-2xl shadow-xl p-6 w-[380px]'>
//         <h2 className='text-xl font-bold text-gray-800 mb-4'>
//           Add New Password
//         </h2>

//         <div className='space-y-4'>
//           {/* Site Name */}
//           <div>
//             <label className='block text-sm font-medium text-gray-700 mb-1'>
//               Site Name *
//             </label>
//             <input
//               type='text'
//               placeholder='e.g., Google, Facebook'
//               value={formData.site}
//               onChange={(e) => {
//                 setFormData({ ...formData, site: e.target.value });
//                 setErrors({ ...errors, site: '' });
//               }}
//               onKeyPress={handleKeyPress}
//               className={`w-full border text-gray-700 ${
//                 errors.site ? 'border-red-500' : 'border-gray-300'
//               } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
//             />
//             {errors.site && (
//               <p className='text-red-500 text-xs mt-1'>{errors.site}</p>
//             )}
//           </div>

//           {/* Website URL */}
//           <div>
//             <label className='block text-sm font-medium text-gray-700 mb-1'>
//               Website URL *
//             </label>
//             <input
//               type='text'
//               placeholder='e.g., https://google.com'
//               value={formData.url}
//               onChange={(e) => {
//                 setFormData({ ...formData, url: e.target.value });
//                 setErrors({ ...errors, url: '' });
//               }}
//               onKeyPress={handleKeyPress}
//               className={`w-full border text-gray-700 ${
//                 errors.url ? 'border-red-500' : 'border-gray-300'
//               } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
//             />
//             {errors.url && (
//               <p className='text-red-500 text-xs mt-1'>{errors.url}</p>
//             )}
//             <p className='text-gray-500 text-xs mt-1'>
//               Protocol (https://) will be added automatically
//             </p>
//           </div>

//           {/* Username */}
//           <div>
//             <label className='block text-sm font-medium text-gray-700 mb-1'>
//               Username / Email *
//             </label>
//             <input
//               type='text'
//               placeholder='email@example.com'
//               value={formData.username}
//               onChange={(e) => {
//                 setFormData({ ...formData, username: e.target.value });
//                 setErrors({ ...errors, username: '' });
//               }}
//               onKeyPress={handleKeyPress}
//               className={`w-full border text-gray-700 ${
//                 errors.username ? 'border-red-500' : 'border-gray-300'
//               } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
//             />
//             {errors.username && (
//               <p className='text-red-500 text-xs mt-1'>{errors.username}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className='block text-sm font-medium text-gray-700 mb-1'>
//               Password *
//             </label>
//             <input
//               type='password'
//               placeholder='••••••••'
//               value={formData.password}
//               onChange={(e) => {
//                 setFormData({ ...formData, password: e.target.value });
//                 setErrors({ ...errors, password: '' });
//               }}
//               onKeyPress={handleKeyPress}
//               className={`w-full border text-gray-700 ${
//                 errors.password ? 'border-red-500' : 'border-gray-300'
//               } rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
//             />
//             {errors.password && (
//               <p className='text-red-500 text-xs mt-1'>{errors.password}</p>
//             )}
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className='flex gap-3 mt-6'>
//           <button
//             onClick={onClose}
//             className='flex-1 border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-50 font-medium transition'
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className='flex-1 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 font-medium transition'
//           >
//             Save Password
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

//workwith darkk mode and side bar

import { useState } from 'react';
import type { PasswordItem } from './type';
import Sidebar from '../Sidebar';

interface AddPasswordModalProps {
  onClose: () => void;
  onSave: (item: Omit<PasswordItem, 'id' | 'createdAt'>) => void;
}

export default function AddPasswordModal({
  onClose,
  onSave,
}: AddPasswordModalProps) {
  const [formData, setFormData] = useState({
    site: '',
    url: '',
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.site.trim()) {
      newErrors.site = 'Site name is required';
    }

    if (!formData.url.trim()) {
      newErrors.url = 'Website URL is required';
    } else {
      // Validate URL format
      try {
        let testUrl = formData.url;
        if (!testUrl.startsWith('http://') && !testUrl.startsWith('https://')) {
          testUrl = 'https://' + testUrl;
        }
        new URL(testUrl);
      } catch {
        newErrors.url = 'Please enter a valid URL';
      }
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    // Ensure URL has protocol
    let finalUrl = formData.url.trim();
    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      finalUrl = 'https://' + finalUrl;
    }

    onSave({
      site: formData.site.trim(),
      url: finalUrl,
      username: formData.username.trim(),
      password: formData.password,
    });

    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className='fixed inset-0 bg-gray-100 dark:bg-gray-900 bg-opacity-50 dark:bg-opacity-70 flex  z-50 backdrop-blur-sm'>
      <div>
        <Sidebar />
      </div>
      <div className='flex justify-center items-center w-full'>
        <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-95 transition-colors duration-300'>
          <h2 className='text-xl font-bold text-gray-800 dark:text-white mb-4'>
            Add New Password
          </h2>

          <div className='space-y-4'>
            {/* Site Name */}
            <div>
              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                Site Name *
              </label>
              <input
                type='text'
                placeholder='e.g., Google, Facebook'
                value={formData.site}
                onChange={(e) => {
                  setFormData({ ...formData, site: e.target.value });
                  setErrors({ ...errors, site: '' });
                }}
                onKeyDown={handleKeyDown}
                className={`w-full border ${
                  errors.site
                    ? 'border-red-500 dark:border-red-400'
                    : 'border-gray-300 dark:border-gray-600'
                } text-gray-700 dark:text-white bg-white dark:bg-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-colors`}
              />
              {errors.site && (
                <p className='text-red-500 dark:text-red-400 text-xs mt-1'>
                  {errors.site}
                </p>
              )}
            </div>

            {/* Website URL */}
            <div>
              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                Website URL *
              </label>
              <input
                type='text'
                placeholder='e.g., https://google.com'
                value={formData.url}
                onChange={(e) => {
                  setFormData({ ...formData, url: e.target.value });
                  setErrors({ ...errors, url: '' });
                }}
                onKeyDown={handleKeyDown}
                className={`w-full border ${
                  errors.url
                    ? 'border-red-500 dark:border-red-400'
                    : 'border-gray-300 dark:border-gray-600'
                } text-gray-700 dark:text-white bg-white dark:bg-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-colors`}
              />
              {errors.url && (
                <p className='text-red-500 dark:text-red-400 text-xs mt-1'>
                  {errors.url}
                </p>
              )}
              <p className='text-gray-500 dark:text-gray-400 text-xs mt-1'>
                Protocol (https://) will be added automatically
              </p>
            </div>

            {/* Username */}
            <div>
              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                Username / Email *
              </label>
              <input
                type='text'
                placeholder='email@example.com'
                value={formData.username}
                onChange={(e) => {
                  setFormData({ ...formData, username: e.target.value });
                  setErrors({ ...errors, username: '' });
                }}
                onKeyDown={handleKeyDown}
                className={`w-full border ${
                  errors.username
                    ? 'border-red-500 dark:border-red-400'
                    : 'border-gray-300 dark:border-gray-600'
                } text-gray-700 dark:text-white bg-white dark:bg-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-colors`}
              />
              {errors.username && (
                <p className='text-red-500 dark:text-red-400 text-xs mt-1'>
                  {errors.username}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>
                Password *
              </label>
              <input
                type='password'
                placeholder='••••••••'
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setErrors({ ...errors, password: '' });
                }}
                onKeyDown={handleKeyDown}
                className={`w-full border ${
                  errors.password
                    ? 'border-red-500 dark:border-red-400'
                    : 'border-gray-300 dark:border-gray-600'
                } text-gray-700 dark:text-white bg-white dark:bg-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-colors`}
              />
              {errors.password && (
                <p className='text-red-500 dark:text-red-400 text-xs mt-1'>
                  {errors.password}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className='flex gap-3 mt-6'>
            <button
              onClick={onClose}
              className='flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 font-medium transition-colors'
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className='flex-1 bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 font-medium transition-colors'
            >
              Save Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
