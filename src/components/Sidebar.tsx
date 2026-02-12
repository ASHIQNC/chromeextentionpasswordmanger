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

import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Settings } from 'lucide-react';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard size={18} />,
    },
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className='w-56 bg-slate-800 p-4 space-y-6 text-white h-screen shadow-xl'>
      {/* Logo */}
      <h2 className='text-xl font-bold tracking-wide border-b border-slate-700 pb-3'>
        Vault
      </h2>

      {/* Menu */}
      <div className='space-y-2'>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-300
                ${
                  isActive
                    ? 'bg-slate-700 border-l-4 border-indigo-500'
                    : 'hover:bg-slate-700 hover:translate-x-1'
                }`}
            >
              {item.icon}
              <span className='text-sm font-medium'>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
