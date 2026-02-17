// import { PieChart, Pie, Tooltip, Cell } from 'recharts';
// import type { PasswordItem } from './PasswordManger/type';

// import type { PasswordItem } from './PasswordManger/type';

// const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

// export default function StatsChart({
//   passwords,
// }: {
//   passwords: PasswordItem[];
// }) {
//   // Extract domain category
//   const getCategory = (site: string) => {
//     const lower = site.toLowerCase();

//     if (lower.includes('amazon') || lower.includes('flipkart'))
//       return 'Shopping';
//     if (lower.includes('facebook') || lower.includes('instagram'))
//       return 'Social';
//     if (lower.includes('gmail') || lower.includes('outlook')) return 'Work';
//     return 'Other';
//   };

//   // Group by category
//   const categoryMap: Record<string, number> = {};

//   passwords.forEach((item) => {
//     const category = getCategory(item.site);
//     categoryMap[category] = (categoryMap[category] || 0) + 1;
//   });

//   const chartData = Object.keys(categoryMap).map((key) => ({
//     name: key,
//     value: categoryMap[key],
//   }));

//   if (passwords.length === 0) {
//     return (
//       <div className='bg-white p-4 rounded-2xl shadow-lg mb-4 text-center text-gray-500'>
//         No data to display
//       </div>
//     );
//   }

//   return (
//     <div className='bg-white p-4 rounded-2xl shadow-lg mb-4'>
//       <h2 className='text-lg font-semibold text-gray-800 mb-4'>
//         Password Categories
//       </h2>

//       <PieChart width={340} height={220}>
//         <Pie data={chartData} dataKey='value' outerRadius={80} label>
//           {chartData.map((_, index) => (
//             <Cell key={index} fill={COLORS[index % COLORS.length]} />
//           ))}
//         </Pie>

//         <Tooltip />
//       </PieChart>
//     </div>
//   );
// }

//working code without dark mode
// import type { PasswordItem } from './PasswordManger/type';
// export default function StatsChart({
//   passwords,
// }: {
//   passwords: PasswordItem[];
// }) {
//   // Group passwords by site
//   const siteCount = passwords.reduce(
//     (acc, item) => {
//       acc[item.site] = (acc[item.site] || 0) + 1;
//       return acc;
//     },
//     {} as Record<string, number>,
//   );

//   const totalPasswords = passwords.length;
//   const uniqueSites = Object.keys(siteCount).length;

//   // Get top 3 sites
//   const topSites = Object.entries(siteCount)
//     .sort(([, a], [, b]) => b - a)
//     .slice(0, 3);

//   return (
//     <div className='bg-white rounded-2xl shadow-xl p-5'>
//       <h2 className='text-lg font-bold text-gray-800 mb-4'>Statistics</h2>

//       <div className='grid grid-cols-2 gap-4 mb-4'>
//         <div className='bg-indigo-50 rounded-xl p-4 text-center'>
//           <div className='text-3xl font-bold text-indigo-600'>
//             {totalPasswords}
//           </div>
//           <div className='text-sm text-gray-600 mt-1'>Total Passwords</div>
//         </div>

//         <div className='bg-purple-50 rounded-xl p-4 text-center'>
//           <div className='text-3xl font-bold text-purple-600'>
//             {uniqueSites}
//           </div>
//           <div className='text-sm text-gray-600 mt-1'>Unique Sites</div>
//         </div>
//       </div>

//       {topSites.length > 0 && (
//         <div className='mt-4'>
//           <h3 className='text-sm font-semibold text-gray-700 mb-3'>
//             Top Sites
//           </h3>
//           <div className='space-y-2'>
//             {topSites.map(([site, count], index) => (
//               <div
//                 key={site}
//                 className='flex items-center justify-between bg-gray-50 rounded-lg p-3'
//               >
//                 <div className='flex items-center gap-3'>
//                   <div className='w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold'>
//                     {index + 1}
//                   </div>
//                   <span className='text-gray-800 font-medium text-sm'>
//                     {site}
//                   </span>
//                 </div>
//                 <span className='text-gray-500 text-sm'>
//                   {count} password{count > 1 ? 's' : ''}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {passwords.length === 0 && (
//         <div className='text-center text-gray-400 text-sm py-4'>
//           Start saving passwords to see statistics
//         </div>
//       )}
//     </div>
//   );
// }

//dark mode example

import type { PasswordItem } from './PasswordManger/type';
export default function StatsChart({
  passwords,
}: {
  passwords: PasswordItem[];
}) {
  // Group passwords by site
  const siteCount = passwords.reduce(
    (acc, item) => {
      acc[item.site] = (acc[item.site] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const totalPasswords = passwords.length;
  const uniqueSites = Object.keys(siteCount).length;

  // Get top 3 sites
  const topSites = Object.entries(siteCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return (
    <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-5 transition-colors duration-300'>
      <h2 className='text-lg font-bold text-gray-800 dark:text-white mb-4'>
        Statistics
      </h2>

      <div className='grid grid-cols-2 gap-4 mb-4'>
        <div className='bg-indigo-50 dark:bg-gray-50 rounded-xl p-4 text-center transition-colors'>
          <div className='text-3xl font-bold text-indigo-600 dark:text-indigo-400'>
            {totalPasswords}
          </div>
          <div className='text-sm text-gray-600 dark:text-gray-400 mt-1'>
            Total Passwords
          </div>
        </div>

        <div className='bg-purple-50 dark:bg-purple-900/30 rounded-xl p-4 text-center transition-colors'>
          <div className='text-3xl font-bold text-purple-600 dark:text-purple-400'>
            {uniqueSites}
          </div>
          <div className='text-sm text-gray-600 dark:text-gray-400 mt-1'>
            Unique Sites
          </div>
        </div>
      </div>

      {topSites.length > 0 && (
        <div className='mt-4'>
          <h3 className='text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3'>
            Top Sites
          </h3>
          <div className='space-y-2'>
            {topSites.map(([site, count], index) => (
              <div
                key={site}
                className='flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-3 transition-colors'
              >
                <div className='flex items-center gap-3'>
                  <div className='w-6 h-6 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center text-xs font-bold transition-colors'>
                    {index + 1}
                  </div>
                  <span className='text-gray-800 dark:text-gray-200 font-medium text-sm'>
                    {site}
                  </span>
                </div>
                <span className='text-gray-500 dark:text-gray-400 text-sm'>
                  {count} password{count > 1 ? 's' : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {passwords.length === 0 && (
        <div className='text-center text-gray-400 dark:text-gray-500 text-sm py-4'>
          Start saving passwords to see statistics
        </div>
      )}
    </div>
  );
}
