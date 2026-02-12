import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const hashPassword = async (password: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  const handleChangePassword = async () => {
    setError('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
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
          alert('Password changed successfully. Please login again.');
          navigate('/');
        });
      });
    });
  };

  return (
    <div className='w-[420px] h-[600px] flex items-center justify-center bg-gray-100 p-6'>
      <div className='w-full bg-white rounded-2xl shadow-xl p-8'>
        <h1 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
          Change Master Password
        </h1>

        <input
          type='password'
          placeholder='Old Password'
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-3 text-gray-800'
        />

        <input
          type='password'
          placeholder='New Password'
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-3 text-gray-800'
        />

        <input
          type='password'
          placeholder='Confirm New Password'
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className='w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 text-gray-800'
        />

        {error && (
          <p className='text-red-500 text-sm mb-4 text-center'>{error}</p>
        )}

        <button
          onClick={handleChangePassword}
          className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition duration-300'
        >
          Update Password
        </button>
      </div>
    </div>
  );
}
