import { useState } from 'react';
import { Save, Info } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

export function Odontograma() {
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [toothStates, setToothStates] = useState<{ [key: number]: string }>({});

  // Numeración universal de dientes
  const upperTeeth = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
  const lowerTeeth = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

  const estados = [
    { label: 'Sano', value: 'sano', color: 'bg-green-100 text-green-700 hover:bg-green-200' },
    { label: 'Caries', value: 'caries', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
    { label: 'Fractura', value: 'fractura', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
    { label: 'Restauración', value: 'restauracion', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200' },
    { label: 'Ausente', value: 'ausente', color: 'bg-gray-100 text-gray-700 hover:bg-gray-200' },
  ];

  const handleToothClick = (toothNumber: number) => {
    setSelectedTooth(toothNumber);
  };

  const handleStateChange = (state: string) => {
    if (selectedTooth) {
      setToothStates({ ...toothStates, [selectedTooth]: state });
    }
  };

  const getToothColor = (toothNumber: number) => {
    const state = toothStates[toothNumber];
    switch (state) {
      case 'sano': return 'bg-green-200 border-green-400';
      case 'caries': return 'bg-red-200 border-red-400';
      case 'fractura': return 'bg-orange-200 border-orange-400';
      case 'restauracion': return 'bg-blue-200 border-blue-400';
      case 'ausente': return 'bg-gray-300 border-gray-500';
      default: return 'bg-white border-gray-300';
    }
  };

  const ToothComponent = ({ number }: { number: number }) => (
    <button
      onClick={() => handleToothClick(number)}
      className={`relative w-12 h-16 rounded-lg border-2 transition-all hover:scale-110 ${
        getToothColor(number)
      } ${selectedTooth === number ? 'ring-2 ring-cyan-500 scale-110' : ''}`}
    >
      <span className="absolute inset-0 flex items-center justify-center text-xs">{number}</span>
    </button>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">Odontograma</h2>
          <p className="text-gray-500">Paciente: María González - CC 1234567890</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            <Info className="w-4 h-4 mr-2" />
            Haga clic en un diente para seleccionarlo
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Odontograma */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Diagrama Dental</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Upper Teeth */}
              <div>
                <p className="text-sm text-gray-600 mb-4 text-center">Maxilar Superior</p>
                <div className="flex justify-center gap-2">
                  {upperTeeth.map((tooth) => (
                    <ToothComponent key={tooth} number={tooth} />
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t-2 border-gray-300 relative">
                <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-sm text-gray-500">
                  Arcada Dental
                </span>
              </div>

              {/* Lower Teeth */}
              <div>
                <div className="flex justify-center gap-2 mb-4">
                  {lowerTeeth.map((tooth) => (
                    <ToothComponent key={tooth} number={tooth} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 text-center">Maxilar Inferior</p>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-700 mb-3">Leyenda:</p>
              <div className="flex flex-wrap gap-3">
                {estados.map((estado) => (
                  <div key={estado.value} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded ${estado.color.split(' ')[0]}`} />
                    <span className="text-sm text-gray-600">{estado.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Panel de Estado */}
        <Card>
          <CardHeader>
            <CardTitle>Información del Diente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedTooth ? (
              <>
                <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Diente Seleccionado</p>
                  <p className="text-4xl text-gray-900">{selectedTooth}</p>
                  {toothStates[selectedTooth] && (
                    <Badge className="mt-4 capitalize">
                      {toothStates[selectedTooth]}
                    </Badge>
                  )}
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-gray-700">Estado del Diente:</p>
                  <div className="space-y-2">
                    {estados.map((estado) => (
                      <button
                        key={estado.value}
                        onClick={() => handleStateChange(estado.value)}
                        className={`w-full px-4 py-3 rounded-lg text-sm transition-colors ${estado.color} ${
                          toothStates[selectedTooth] === estado.value ? 'ring-2 ring-offset-2 ring-cyan-500' : ''
                        }`}
                      >
                        {estado.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-700">Observaciones:</p>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    rows={4}
                    placeholder="Notas adicionales sobre el diente..."
                  />
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Info className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Seleccione un diente para ver su información</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Historial de Tratamientos */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Tratamientos Dentales</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">Restauración - Diente #16</p>
                <p className="text-xs text-gray-500">15/11/2025 - Dr. Juan Pérez</p>
              </div>
              <Badge>Completado</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">Extracción - Diente #38</p>
                <p className="text-xs text-gray-500">10/11/2025 - Dr. Juan Pérez</p>
              </div>
              <Badge>Completado</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Buttons */}
      <div className="flex items-center gap-4">
        <Button 
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
          size="lg"
        >
          <Save className="w-4 h-4 mr-2" />
          Guardar Odontograma
        </Button>
        <Button variant="outline" size="lg">
          Cancelar
        </Button>
      </div>
    </div>
  );
}
