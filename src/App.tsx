import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { authService } from './services/auth.service';
import LoginPage from './pages/LoginPage';

function App() {
  const isAuthenticated = authService.isAuthenticated();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/dashboard" element={isAuthenticated ? <DashboardPage /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">🏠 Immobilien Manager</h1>
      <p className="text-muted-foreground">Willkommen im Dashboard!</p>
      <button 
        onClick={() => {
          authService.logout();
          window.location.href = '/';
        }}
        className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded"
      >
        Logout
      </button>
    </div>
  );
}

export default App;
