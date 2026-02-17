// import type { PasswordItem } from './PasswordManger/type';

// export default function PasswordTable({ data }: { data: PasswordItem[] }) {
//   return (
//     <div className='bg-white rounded-2xl shadow-lg p-4 h-[350px] overflow-y-auto'>
//       {data.length === 0 ? (
//         <p className='text-gray-500 text-sm'>No passwords added yet</p>
//       ) : (
//         <table className='w-full table-auto'>
//           <thead className='sticky top-0 bg-white'>
//             <tr className='text-left text-gray-600 text-sm border-b'>
//               <th className='pb-2 font-semibold'>Website</th>
//               <th className='pb-2 font-semibold'>Username</th>
//             </tr>
//           </thead>

//           <tbody>
//             {data.map((item) => (
//               <tr
//                 key={item.id}
//                 className='border-b hover:bg-gray-50 transition'
//               >
//                 <td className='py-3 text-gray-800 font-medium'>{item.site}</td>

//                 <td className='py-3 text-gray-700'>{item.username}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// import { useState } from 'react';
// import { Trash2, Eye, EyeOff } from 'lucide-react';
// import type { PasswordItem } from './PasswordManger/type';

// export default function PasswordTable({
//   data,
//   onDelete,
// }: {
//   data: PasswordItem[];
//   onDelete: (id: string) => void;
// }) {
//   const [visiblePasswords, setVisiblePasswords] = useState<
//     Record<string, boolean>
//   >({});

//   const toggleVisibility = (id: string) => {
//     setVisiblePasswords((prev) => ({
//       ...prev,
//       [id]: !prev[id],
//     }));
//   };

//   return (
//     <div className='bg-white rounded-2xl shadow-xl p-5 mt-4'>
//       {data.length === 0 ? (
//         <p className='text-gray-500 text-sm text-center py-6'>
//           No passwords added yet
//         </p>
//       ) : (
//         <div className='overflow-x-auto'>
//           <table className='w-full border-separate border-spacing-y-3'>
//             <thead>
//               <tr className='text-left text-gray-600 text-sm'>
//                 <th className='px-3'>Website</th>
//                 <th className='px-3'>Username</th>
//                 <th className='px-3'>Password</th>
//                 <th className='px-3 text-center'>Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {data.map((item) => (
//                 <tr
//                   key={item.id}
//                   className='bg-gray-50 hover:bg-gray-100 transition rounded-xl shadow-sm'
//                 >
//                   <td className='px-3 py-3 text-gray-800 font-medium rounded-l-xl'>
//                     {item.site}
//                   </td>

//                   <td className='px-3 py-3 text-gray-700'>{item.username}</td>

//                   <td className='px-3 py-3 text-gray-700 flex items-center gap-2'>
//                     {visiblePasswords[item.id] ? item.password : '••••••••'}

//                     <button
//                       onClick={() => toggleVisibility(item.id)}
//                       className='text-gray-500 hover:text-indigo-600'
//                     >
//                       {visiblePasswords[item.id] ? (
//                         <EyeOff size={16} />
//                       ) : (
//                         <Eye size={16} />
//                       )}
//                     </button>
//                   </td>

//                   <td className='px-3 py-3 text-center rounded-r-xl'>
//                     <button
//                       onClick={() => onDelete(item.id)}
//                       className='text-red-500 hover:text-red-700 transition'
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

// //working latest code without dark  mode
// import { useState } from 'react';
// import { Trash2, Eye, EyeOff, Copy } from 'lucide-react';
// import type { PasswordItem } from './PasswordManger/type';

// export default function PasswordTable({
//   data,
//   onDelete,
// }: {
//   data: PasswordItem[];
//   onDelete: (id: string) => void;
// }) {
//   const [visiblePasswords, setVisiblePasswords] = useState<
//     Record<string, boolean>
//   >({});

//   const toggleVisibility = (id: string) => {
//     setVisiblePasswords((prev) => ({
//       ...prev,
//       [id]: !prev[id],
//     }));
//   };

//   const copyToClipboard = async (text: string, type: string) => {
//     try {
//       await navigator.clipboard.writeText(text);
//       // You can add a toast notification here if you have one
//       console.log(`${type} copied to clipboard`);
//     } catch (err) {
//       console.error('Failed to copy:', err);
//     }
//   };

//   return (
//     <div className='bg-white rounded-2xl shadow-xl p-5 mt-4'>
//       {data.length === 0 ? (
//         <div className='text-center py-12'>
//           <div className='text-gray-400 mb-3'>
//             <svg
//               className='w-16 h-16 mx-auto'
//               fill='none'
//               stroke='currentColor'
//               viewBox='0 0 24 24'
//             >
//               <path
//                 strokeLinecap='round'
//                 strokeLinejoin='round'
//                 strokeWidth={2}
//                 d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
//               />
//             </svg>
//           </div>
//           <p className='text-gray-500 text-sm'>No passwords added yet</p>
//           <p className='text-gray-400 text-xs mt-2'>
//             Add a password manually or save one from any login page
//           </p>
//         </div>
//       ) : (
//         <div className='overflow-x-auto'>
//           <table className='w-full border-separate border-spacing-y-3'>
//             <thead>
//               <tr className='text-left text-gray-600 text-sm'>
//                 <th className='px-3'>Website</th>
//                 <th className='px-3'>Username</th>
//                 <th className='px-3'>Password</th>
//                 <th className='px-3 text-center'>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {data.map((item) => (
//                 <tr
//                   key={item.id}
//                   className='bg-gray-50 hover:bg-gray-100 transition rounded-xl shadow-sm'
//                 >
//                   <td className='px-3 py-3 rounded-l-xl'>
//                     <div className='flex flex-col'>
//                       <span className='text-gray-800 font-medium'>
//                         {item.site}
//                       </span>
//                       <span className='text-gray-500 text-xs truncate max-w-[150px]'>
//                         {item.url}
//                       </span>
//                     </div>
//                   </td>

//                   <td className='px-3 py-3'>
//                     <div className='flex items-center gap-2'>
//                       <span className='text-gray-700 truncate max-w-[120px]'>
//                         {item.username}
//                       </span>
//                       <button
//                         onClick={() =>
//                           copyToClipboard(item.username, 'Username')
//                         }
//                         className='text-gray-400 hover:text-indigo-600 transition'
//                         title='Copy username'
//                       >
//                         <Copy size={14} />
//                       </button>
//                     </div>
//                   </td>

//                   <td className='px-3 py-3'>
//                     <div className='flex items-center gap-2'>
//                       <span className='text-gray-700 font-mono text-sm'>
//                         {visiblePasswords[item.id] ? item.password : '••••••••'}
//                       </span>

//                       <button
//                         onClick={() => toggleVisibility(item.id)}
//                         className='text-gray-500 hover:text-indigo-600 transition'
//                         title={
//                           visiblePasswords[item.id]
//                             ? 'Hide password'
//                             : 'Show password'
//                         }
//                       >
//                         {visiblePasswords[item.id] ? (
//                           <EyeOff size={16} />
//                         ) : (
//                           <Eye size={16} />
//                         )}
//                       </button>

//                       <button
//                         onClick={() =>
//                           copyToClipboard(item.password, 'Password')
//                         }
//                         className='text-gray-400 hover:text-indigo-600 transition'
//                         title='Copy password'
//                       >
//                         <Copy size={14} />
//                       </button>
//                     </div>
//                   </td>

//                   <td className='px-3 py-3 text-center rounded-r-xl'>
//                     <button
//                       onClick={() => {
//                         if (
//                           window.confirm(`Delete password for ${item.site}?`)
//                         ) {
//                           onDelete(item.id);
//                         }
//                       }}
//                       className='text-red-500 hover:text-red-700 transition'
//                       title='Delete password'
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }

//dark mode example
import { useState } from 'react';
import { Trash2, Eye, EyeOff, Copy } from 'lucide-react';
import type { PasswordItem } from './PasswordManger/type';

export default function PasswordTable({
  data,
  onDelete,
}: {
  data: PasswordItem[];
  onDelete: (id: string) => void;
}) {
  const [visiblePasswords, setVisiblePasswords] = useState<
    Record<string, boolean>
  >({});

  const toggleVisibility = (id: string) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      console.log(`${type} copied to clipboard`);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 mt-4 transition-colors duration-300'>
      {data.length === 0 ? (
        <div className='text-center py-12'>
          <div className='text-gray-400 dark:text-gray-500 mb-3'>
            <svg
              className='w-16 h-16 mx-auto'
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
          <p className='text-gray-500 dark:text-gray-400 text-sm'>
            No passwords added yet
          </p>
          <p className='text-gray-400 dark:text-gray-500 text-xs mt-2'>
            Add a password manually or save one from any login page
          </p>
        </div>
      ) : (
        <div className='overflow-x-auto'>
          <table className='w-full border-separate border-spacing-y-3'>
            <thead>
              <tr className='text-left text-gray-600 dark:text-gray-400 text-sm'>
                <th className='px-3'>Website</th>
                <th className='px-3'>Username</th>
                <th className='px-3'>Password</th>
                <th className='px-3 text-center'>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr
                  key={item.id}
                  className='bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition rounded-xl shadow-sm'
                >
                  <td className='px-3 py-3 rounded-l-xl'>
                    <div className='flex flex-col'>
                      <span className='text-gray-800 dark:text-gray-200 font-medium'>
                        {item.site}
                      </span>
                      <span className='text-gray-500 dark:text-gray-400 text-xs truncate max-w-[150px]'>
                        {item.url}
                      </span>
                    </div>
                  </td>

                  <td className='px-3 py-3'>
                    <div className='flex items-center gap-2'>
                      <span className='text-gray-700 dark:text-gray-300 truncate max-w-[120px]'>
                        {item.username}
                      </span>
                      <button
                        onClick={() =>
                          copyToClipboard(item.username, 'Username')
                        }
                        className='text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition'
                        title='Copy username'
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </td>

                  <td className='px-3 py-3'>
                    <div className='flex items-center gap-2'>
                      <span className='text-gray-700 dark:text-gray-300 font-mono text-sm'>
                        {visiblePasswords[item.id] ? item.password : '••••••••'}
                      </span>

                      <button
                        onClick={() => toggleVisibility(item.id)}
                        className='text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition'
                        title={
                          visiblePasswords[item.id]
                            ? 'Hide password'
                            : 'Show password'
                        }
                      >
                        {visiblePasswords[item.id] ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          copyToClipboard(item.password, 'Password')
                        }
                        className='text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition'
                        title='Copy password'
                      >
                        <Copy size={14} />
                      </button>
                    </div>
                  </td>

                  <td className='px-3 py-3 text-center rounded-r-xl'>
                    <button
                      onClick={() => {
                        if (
                          window.confirm(`Delete password for ${item.site}?`)
                        ) {
                          onDelete(item.id);
                        }
                      }}
                      className='text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition'
                      title='Delete password'
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
