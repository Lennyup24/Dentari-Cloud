import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from './Login';
import CrearCuenta from './CrearCuenta';

export function LoginContainer() {
  const [pantalla, setPantalla] = useState<'login' | 'crear-cuenta'>('login');
  const navigate = useNavigate();

  const handleNavigate = (screen: string) => {
    if (screen === 'dashboard') {
      navigate('/dashboard');
    } else if (screen === 'login') {
      setPantalla('login');
    } else if (screen === 'crear-cuenta') {
      setPantalla('crear-cuenta');
    }
  };

  if (pantalla === 'login') {
    return <Login onNavigate={handleNavigate} />;
  } else {
    return <CrearCuenta onNavigate={handleNavigate} />;
  }
}
