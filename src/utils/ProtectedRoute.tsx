import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    chrome.storage.local.get(['isAuthenticated'], (result) => {
      setIsAuthenticated(!!result.isAuthenticated);
    });
  }, []);

  if (isAuthenticated === null) {
    return null; // optional loader
  }

  return isAuthenticated ? <>{children}</> : <Navigate to='/' replace />;
}
