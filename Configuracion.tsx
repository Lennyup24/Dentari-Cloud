import { useState } from 'react';
import { Save, User, Shield, Globe } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';

export function Configuracion() {
  const usuarioLogueado = localStorage.getItem('usuario') || 'Profesional';

// Crear correo automático basado en el nombre del usuario
const correoGenerado = `${usuarioLogueado
  .toLowerCase()
  .replace(/\s+/g, '.')}@dentaricloud.com`;

// Estado inicial del perfil usando datos dinámicos
const [profileData, setProfileData] = useState({
  nombre: '',
  especialidad: '',
  email: '',
  telefono: '+57 (123) 456-7890',
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
  });

  const [systemSettings, setSystemSettings] = useState({
    notificaciones: true,
    emailReportes: true,
    backupAutomatico: true,
    idioma: 'es',
    tema: 'light'
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Perfil actualizado exitosamente');
  };

  const handleSystemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Configuración del sistema actualizada');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Configuración</h2>
        <p className="text-gray-500">Administre su perfil y las preferencias del sistema</p>
      </div>

      {/* Perfil del Usuario */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Perfil del Profesional
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Nombre Completo</label>
                <Input
                  value={profileData.nombre}
                  onChange={(e) => setProfileData({ ...profileData, nombre: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Especialidad</label>
                <Select
                  value={profileData.especialidad}
                  onValueChange={(value) => setProfileData({ ...profileData, especialidad: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Odontología General">Odontología General</SelectItem>
                    <SelectItem value="Ortodoncia">Ortodoncia</SelectItem>
                    <SelectItem value="Endodoncia">Endodoncia</SelectItem>
                    <SelectItem value="Periodoncia">Periodoncia</SelectItem>
                    <SelectItem value="Cirugía Oral">Cirugía Oral</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Correo Electrónico</label>
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Teléfono</label>
                <Input
                  type="tel"
                  value={profileData.telefono}
                  onChange={(e) => setProfileData({ ...profileData, telefono: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-gray-900 mb-4">Cambiar Contraseña</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-700">Contraseña Actual</label>
                  <Input
                    type="password"
                    value={profileData.currentPassword}
                    onChange={(e) => setProfileData({ ...profileData, currentPassword: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">Nueva Contraseña</label>
                    <Input
                      type="password"
                      value={profileData.newPassword}
                      onChange={(e) => setProfileData({ ...profileData, newPassword: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-700">Confirmar Contraseña</label>
                    <Input
                      type="password"
                      value={profileData.confirmPassword}
                      onChange={(e) => setProfileData({ ...profileData, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <Button 
              type="submit"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Guardar Cambios
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Configuración del Sistema */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Preferencias del Sistema
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSystemSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-900">Notificaciones Push</p>
                  <p className="text-xs text-gray-500">Recibir notificaciones en tiempo real</p>
                </div>
                <Switch
                  checked={systemSettings.notificaciones}
                  onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, notificaciones: checked })}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-900">Reportes por Email</p>
                  <p className="text-xs text-gray-500">Enviar reportes diarios por correo electrónico</p>
                </div>
                <Switch
                  checked={systemSettings.emailReportes}
                  onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, emailReportes: checked })}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-900">Backup Automático</p>
                  <p className="text-xs text-gray-500">Realizar copias de seguridad automáticas</p>
                </div>
                <Switch
                  checked={systemSettings.backupAutomatico}
                  onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, backupAutomatico: checked })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
              <div className="space-y-2">
                <label className="text-sm text-gray-700 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Idioma del Sistema
                </label>
                <Select
                  value={systemSettings.idioma}
                  onValueChange={(value) => setSystemSettings({ ...systemSettings, idioma: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700">Tema de la Interfaz</label>
                <Select
                  value={systemSettings.tema}
                  onValueChange={(value) => setSystemSettings({ ...systemSettings, tema: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Claro</SelectItem>
                    <SelectItem value="dark">Oscuro</SelectItem>
                    <SelectItem value="auto">Automático</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              type="submit"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
            >
              <Save className="w-4 h-4 mr-2" />
              Guardar Configuración
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Seguridad */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Seguridad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">Autenticación de dos factores</p>
                <p className="text-xs text-gray-500">Añade una capa extra de seguridad</p>
              </div>
              <Button variant="outline" size="sm">
                Configurar
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">Sesiones activas</p>
                <p className="text-xs text-gray-500">Ver y gestionar dispositivos conectados</p>
              </div>
              <Button variant="outline" size="sm">
                Ver Sesiones
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">Registro de actividad</p>
                <p className="text-xs text-gray-500">Historial de acciones en el sistema</p>
              </div>
              <Button variant="outline" size="sm">
                Ver Registro
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
