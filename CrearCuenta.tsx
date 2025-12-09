import React, { useState } from 'react';
import { useAuth } from '../AuthContext';

interface CrearCuentaProps {
  onNavigate: (screen: string) => void;
}

export default function CrearCuenta({ onNavigate }: CrearCuentaProps) {
  const { registrarUsuario } = useAuth();
  const [nombre, setNombre] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmarContraseña, setConfirmarContraseña] = useState('');
  const [rol, setRol] = useState<'odontologo' | 'odontologa'>('odontologo');
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  const handleRegistro = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMensajeExito('');

    // Validación: nombre vacío
    if (!nombre.trim()) {
      setError('El nombre es obligatorio');
      return;
    }

    // Validación: contraseñas vacías
    if (!contraseña || !confirmarContraseña) {
      setError('Por favor complete todos los campos');
      return;
    }

    // Validación: contraseñas no coinciden
    if (contraseña !== confirmarContraseña) {
      setError('Las contraseñas no son iguales');
      return;
    }

    // Registrar usuario
    registrarUsuario(nombre, contraseña, rol);
    setMensajeExito('¡Cuenta creada exitosamente! Redirigiendo...');

    // Redirigir al login después de 2 segundos
    setTimeout(() => {
      onNavigate('login');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-white">
      <div className="bg-white rounded-2xl shadow-2xl p-12 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-slate-800 mb-2">Crear Cuenta</h1>
          <p className="text-slate-500">Complete los datos para registrarse</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleRegistro} className="space-y-6">
          {/* Nombre completo */}
          <div>
            <label htmlFor="nombre" className="block text-slate-700 mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              placeholder="Ingrese su nombre completo"
            />
          </div>

          {/* Crear contraseña */}
          <div>
            <label htmlFor="contraseña" className="block text-slate-700 mb-2">
              Crear contraseña
            </label>
            <input
              type="password"
              id="contraseña"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              placeholder="Cree su contraseña"
            />
          </div>

          {/* Confirmar contraseña */}
          <div>
            <label htmlFor="confirmarContraseña" className="block text-slate-700 mb-2">
              Confirmar contraseña
            </label>
            <input
              type="password"
              id="confirmarContraseña"
              value={confirmarContraseña}
              onChange={(e) => setConfirmarContraseña(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              placeholder="Confirme su contraseña"
            />
          </div>

          {/* Selector de rol */}
          <div>
            <label className="block text-slate-700 mb-3">
              Rol profesional
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRol('odontologo')}
                className={`px-4 py-3 rounded-xl border-2 transition-all ${
                  rol === 'odontologo'
                    ? 'bg-cyan-50 border-cyan-500 text-cyan-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Odontólogo
              </button>
              <button
                type="button"
                onClick={() => setRol('odontologa')}
                className={`px-4 py-3 rounded-xl border-2 transition-all ${
                  rol === 'odontologa'
                    ? 'bg-cyan-50 border-cyan-500 text-cyan-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Odontóloga
              </button>
            </div>
          </div>

          {/* Mensaje de error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Mensaje de éxito */}
          {mensajeExito && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
              {mensajeExito}
            </div>
          )}

          {/* Botón Registrar */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Registrar Usuario
          </button>

          {/* Link para volver al login */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="text-cyan-600 hover:text-cyan-700 transition-colors"
            >
              ¿Ya tiene cuenta? Iniciar sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
