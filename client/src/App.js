import { createContext } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SnackbarProvider } from 'notistack';
import './App.css';
import Main from './components/Main';
import Header from './components/Header';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import About from './components/About';
import Services from './components/Services';
import CustomerDash from './components/Dashboards/CustomerDash';
import { AppContextProvider } from './services/utils';

export const BankContext = createContext();

function AppRoutes() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/customer_dashboard');

  return (
    <>
      {!isDashboard && <Header />}
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/home" element={<Main />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/login" element={<Navigate to="/signin" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/customer_dashboard/*" element={<CustomerDash />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      autoHideDuration={3200}
    >
      <AppContextProvider>
        <AppRoutes />
      </AppContextProvider>
    </SnackbarProvider>
  );
}

export default App;