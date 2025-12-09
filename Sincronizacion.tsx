import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { RefreshCw, CheckCircle, Clock, Database, Shield } from 'lucide-react';

export function Sincronizacion() {
  const [sincronizando, setSincronizando] = useState(false);
  const [sincronizacionCompletada, setSincronizacionCompletada] = useState(false);

  const handleSimularSincronizacion = () => {
    setSincronizando(true);
    setSincronizacionCompletada(false);

    // Simular proceso de sincronización
    setTimeout(() => {
      setSincronizando(false);
      setSincronizacionCompletada(true);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Sincronización de Datos</h2>
        <p className="text-gray-500">
          Integración con plataformas externas de salud
        </p>
      </div>

      {/* Texto explicativo */}
      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg text-gray-900 mb-2">Acerca de esta función</h3>
              <p className="text-gray-700">
                Esta sección representa una simulación de la integración del sistema con plataformas externas 
                para garantizar continuidad y seguridad en la atención odontológica.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Panel de simulación */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tarjeta de estado de sincronización */}
        <Card>
          <CardHeader>
            <CardTitle>Estado de Sincronización</CardTitle>
            <CardDescription>
              Información del último proceso de sincronización
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Mensaje de estado */}
            {!sincronizacionCompletada && !sincronizando && (
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Clock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-900">Esperando sincronización</p>
                  <p className="text-xs text-gray-500">Presione el botón para simular</p>
                </div>
              </div>
            )}

            {sincronizando && (
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />
                <div>
                  <p className="text-sm text-blue-900">Sincronizando datos...</p>
                  <p className="text-xs text-blue-600">Por favor espere</p>
                </div>
              </div>
            )}

            {sincronizacionCompletada && (
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-900">Sincronización completada ✔</p>
                  <p className="text-xs text-green-600">Datos sincronizados exitosamente</p>
                </div>
              </div>
            )}

            {/* Botón de simulación */}
            <Button
              onClick={handleSimularSincronizacion}
              disabled={sincronizando}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              size="lg"
            >
              {sincronizando ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Sincronizando...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Simular Sincronización
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Tarjeta de ejemplo de datos sincronizados */}
        <Card>
          <CardHeader>
            <CardTitle>Ejemplo de Sincronización</CardTitle>
            <CardDescription>
              Vista previa de datos compartidos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Información del paciente de ejemplo */}
              <div className="p-4 bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-5 h-5 text-gray-600" />
                  <h4 className="text-sm text-gray-900">Datos del paciente</h4>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Nombre:</span>
                    <span className="text-gray-900">María González</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Documento:</span>
                    <span className="text-gray-900">1234567890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Última atención:</span>
                    <span className="text-gray-900">08/12/2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Estado:</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
                      Sincronizado
                    </span>
                  </div>
                </div>
              </div>

              {/* Mensaje informativo */}
              <div className="text-xs text-gray-500 p-3 bg-gray-50 rounded-lg">
                <p>
                  💡 Esta es una simulación visual. Los datos mostrados son de ejemplo 
                  y representan cómo funcionaría la sincronización en un entorno real.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Beneficios de la sincronización */}
      <Card>
        <CardHeader>
          <CardTitle>Beneficios de la Sincronización</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-gray-900 mb-2">Seguridad</h4>
              <p className="text-sm text-gray-500">
                Protección de datos clínicos con estándares de seguridad
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-3">
                <RefreshCw className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-gray-900 mb-2">Continuidad</h4>
              <p className="text-sm text-gray-500">
                Acceso a información actualizada en tiempo real
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mb-3">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-gray-900 mb-2">Centralización</h4>
              <p className="text-sm text-gray-500">
                Todos los datos en un solo sistema integrado
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
