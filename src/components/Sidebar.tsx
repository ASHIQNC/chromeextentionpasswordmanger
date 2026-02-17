// export default function Sidebar() {
//   return (
//     <div className='w-56 bg-slate-800 p-4 space-y-4'>
//       <h2 className='text-lg font-bold'>Vault</h2>

//       <div className='space-y-2'>
//         <p className='hover:bg-slate-700 p-2 rounded cursor-pointer'>
//           Dashboard
//         </p>
//         <p className='hover:bg-slate-700 p-2 rounded cursor-pointer'>
//           Passwords
//         </p>
//         <p className='hover:bg-slate-700 p-2 rounded cursor-pointer'>
//           Settings
//         </p>
//       </div>
//     </div>
//   );
// }

// //working code without dark mode
// import { useNavigate, useLocation } from 'react-router-dom';
// import { LayoutDashboard, Settings } from 'lucide-react';

// export default function Sidebar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const menuItems = [
//     {
//       name: 'Dashboard',
//       path: '/dashboard',
//       icon: <LayoutDashboard size={18} />,
//     },
//     { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
//   ];

//   return (
//     <div className='w-56 bg-slate-800 p-4 space-y-6 text-white h-screen shadow-xl'>
//       {/* Logo */}
//       <h2 className='text-xl font-bold tracking-wide border-b border-slate-700 pb-3'>
//         Vault
//       </h2>

//       {/* Menu */}
//       <div className='space-y-2'>
//         {menuItems.map((item) => {
//           const isActive = location.pathname === item.path;

//           return (
//             <div
//               key={item.name}
//               onClick={() => navigate(item.path)}
//               className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-300
//                 ${
//                   isActive
//                     ? 'bg-slate-700 border-l-4 border-indigo-500'
//                     : 'hover:bg-slate-700 hover:translate-x-1'
//                 }`}
//             >
//               {item.icon}
//               <span className='text-sm font-medium'>{item.name}</span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

//dark mode
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Settings, Shield } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: <Settings size={18} />,
    },
  ];

  return (
    <div className='w-56 bg-slate-800 dark:bg-gray-950 p-4 space-y-6 text-white h-screen shadow-xl transition-colors duration-300'>
      {/* Logo with Icon */}
      <div className='border-b border-slate-700 dark:border-gray-800 pb-4'>
        <div className='flex items-center gap-2 mb-2'>
          <div className='w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center'>
            <Shield size={18} className='text-white' />
          </div>
          <h2 className='text-xl font-bold tracking-wide'>Vault</h2>
        </div>
        <p className='text-xs text-slate-400 dark:text-gray-500 ml-10'>
          Password Manager
        </p>
      </div>

      {/* Menu */}
      <div className='space-y-2'>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300
                ${
                  isActive
                    ? 'bg-slate-700 dark:bg-gray-800 border-l-4 border-indigo-500 dark:border-indigo-400 shadow-lg'
                    : 'hover:bg-slate-700 dark:hover:bg-gray-800 hover:translate-x-1'
                }`}
            >
              <span
                className={`transition-colors ${
                  isActive
                    ? 'text-indigo-400 dark:text-indigo-300'
                    : 'text-slate-400 dark:text-gray-400'
                }`}
              >
                {item.icon}
              </span>
              <span
                className={`text-sm font-medium ${
                  isActive ? 'text-white' : 'text-slate-300 dark:text-gray-300'
                }`}
              >
                {item.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className='absolute bottom-4 left-4 right-4'>
        <div className='bg-slate-700/50 dark:bg-gray-800/50 rounded-lg p-3 border border-slate-600 dark:border-gray-700'>
          <div className='flex items-center gap-2 text-xs text-slate-400 dark:text-gray-400'>
            <div className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></div>
            <span>Secured & Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
