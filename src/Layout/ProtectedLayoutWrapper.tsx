import Sidebar from '../components/Sidebar';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex h-[600px] bg-gray-100'>
      <Sidebar />
      <div className='flex-1 overflow-y-auto p-4'>{children}</div>
    </div>
  );
}
