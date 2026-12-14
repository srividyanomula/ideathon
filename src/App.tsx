import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { PublicWinnersPage } from './pages/PublicWinnersPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicWinnersPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
