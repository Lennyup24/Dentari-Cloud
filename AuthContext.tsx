import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  nombre: string;
  contraseña: string;
  rol: 'odontologo' | 'odontologa';
}

interface AuthContextType {
  usuario: User | null;
  registrarUsuario: (nombre: string, contraseña: string, rol: 'odontologo' | 'odontologa') => void;
  iniciarSesion: (nombre: string, contraseña: string) => boolean;
  cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [usuarioRegistrado, setUsuarioRegistrado] = useState<User | null>(null);

  // Cargar usuario registrado del localStorage al iniciar
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuarioRegistrado');
    if (usuarioGuardado) {
      setUsuarioRegistrado(JSON.parse(usuarioGuardado));
    }
  }, []);

  const registrarUsuario = (nombre: string, contraseña: string, rol: 'odontologo' | 'odontologa') => {
    const nuevoUsuario = { nombre, contraseña, rol };
    setUsuarioRegistrado(nuevoUsuario);
    localStorage.setItem('usuarioRegistrado', JSON.stringify(nuevoUsuario));
  };

  const iniciarSesion = (nombre: string, contraseña: string): boolean => {
    if (!usuarioRegistrado) {
      return false;
    }

    if (usuarioRegistrado.nombre === nombre && usuarioRegistrado.contraseña === contraseña) {
      setUsuario(usuarioRegistrado);
      return true;
    }

    return false;
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, registrarUsuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
