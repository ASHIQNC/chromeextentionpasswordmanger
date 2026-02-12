import Header from './Header';

export default function Dashboard() {
  return (
    <div className='flex w-full min-h-full text-white overflow-hidden'>
      <div className='flex-1 p-4'>
        <Header />
        {/* Other dashboard content here */}
      </div>
    </div>
  );
}
