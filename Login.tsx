import { useState } from 'react';
import { Smile, Lock, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { useAuth } from '../AuthContext';

interface LoginProps {
  onNavigate: (screen: string) => void;
}

export default function Login({ onNavigate }: LoginProps) {
  const { iniciarSesion } = useAuth();
  const [credentials, setCredentials] = useState({
    usuario: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validación: campos vacíos
    if (!credentials.usuario.trim() || !credentials.password) {
      setError('Por favor complete todos los campos');
      return;
    }

    // Intentar iniciar sesión
    const exito = iniciarSesion(credentials.usuario, credentials.password);

    if (exito) {
      // Navegar al dashboard
      onNavigate('dashboard');
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Smile className="w-12 h-12 text-white" />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl text-gray-900 mb-2">
              Ingreso al Sistema
            </CardTitle>
            <CardDescription className="text-base">
              Sistema de Historias Clínicas Odontológicas
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="usuario" className="text-sm text-gray-700">
                Nombre de Usuario
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="usuario"
                  type="text"
                  placeholder="Ingrese su nombre de usuario"
                  value={credentials.usuario}
                  onChange={(e) => setCredentials({ ...credentials, usuario: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm text-gray-700">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingrese su contraseña"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Mensaje de error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              size="lg"
            >
              Iniciar Sesión
            </Button>

            <Button 
              type="button" 
              onClick={() => onNavigate('crear-cuenta')}
              variant="outline"
              className="w-full border-cyan-500 text-cyan-600 hover:bg-cyan-50"
              size="lg"
            >
              Crear Cuenta
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}