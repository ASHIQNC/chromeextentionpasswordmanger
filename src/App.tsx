import { HashRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './utils/ProtectedRoute';
import Settings from './pages/Settings';
import ProtectedLayout from './Layout/ProtectedLayoutWrapper';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path='/' element={<Login />} />

        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <ProtectedLayout>
                <Dashboard />
              </ProtectedLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path='/settings'
          element={
            <ProtectedRoute>
              <ProtectedLayout>
                <Settings />
              </ProtectedLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
