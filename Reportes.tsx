import { useState } from 'react';
import { FileDown, FileSpreadsheet, Filter, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function Reportes() {
  const [filters, setFilters] = useState({
    fechaInicio: '',
    fechaFin: '',
    tipoReporte: '',
    profesional: '',
    busqueda: ''
  });

  const reportData = [
    { id: 'R001', paciente: 'María González', fecha: '20/11/2025', tipo: 'Limpieza dental', profesional: 'Dr. Juan Pérez', estado: 'Completado' },
    { id: 'R002', paciente: 'Carlos Ramírez', fecha: '19/11/2025', tipo: 'Ortodoncia', profesional: 'Dra. Ana López', estado: 'En proceso' },
    { id: 'R003', paciente: 'Alejandra Ruiz', fecha: '18/11/2025', tipo: 'Endodoncia', profesional: 'Dr. Juan Pérez', estado: 'Completado' },
    { id: 'R004', paciente: 'Luis Torres', fecha: '17/11/2025', tipo: 'Implante', profesional: 'Dr. Pedro Gómez', estado: 'Pendiente' },
    { id: 'R005', paciente: 'Juliana Ortegon', fecha: '16/11/2025', tipo: 'Extracción', profesional: 'Dr. Juan Pérez', estado: 'Completado' },
    { id: 'R006', paciente: 'Diego Herrera', fecha: '15/11/2025', tipo: 'Blanqueamiento', profesional: 'Dra. Ana López', estado: 'Completado' },
    { id: 'R007', paciente: 'Laura Sánchez', fecha: '14/11/2025', tipo: 'Restauración', profesional: 'Dr. Juan Pérez', estado: 'Completado' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">Reportes</h2>
          <p className="text-gray-500">Generación y exportación de reportes clínicos</p>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtros de Búsqueda
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Fecha Inicio</label>
              <Input
                type="date"
                value={filters.fechaInicio}
                onChange={(e) => setFilters({ ...filters, fechaInicio: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Fecha Fin</label>
              <Input
                type="date"
                value={filters.fechaFin}
                onChange={(e) => setFilters({ ...filters, fechaFin: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Tipo de Reporte</label>
              <Select
                value={filters.tipoReporte}
                onValueChange={(value) => setFilters({ ...filters, tipoReporte: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="limpieza">Limpieza dental</SelectItem>
                  <SelectItem value="ortodoncia">Ortodoncia</SelectItem>
                  <SelectItem value="endodoncia">Endodoncia</SelectItem>
                  <SelectItem value="implante">Implante</SelectItem>
                  <SelectItem value="extraccion">Extracción</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-700">Profesional</label>
              <Select
                value={filters.profesional}
                onValueChange={(value) => setFilters({ ...filters, profesional: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="perez">Dr. Juan Pérez</SelectItem>
                  <SelectItem value="lopez">Dra. Ana López</SelectItem>
                  <SelectItem value="gomez">Dr. Pedro Gómez</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por paciente, ID o tipo de tratamiento..."
                value={filters.busqueda}
                onChange={(e) => setFilters({ ...filters, busqueda: e.target.value })}
                className="pl-10"
              />
            </div>
            <Button 
              variant="outline"
              onClick={() => setFilters({ fechaInicio: '', fechaFin: '', tipoReporte: '', profesional: '', busqueda: '' })}
            >
              Limpiar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de Resultados */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Resultados ({reportData.length})</CardTitle>
            <div className="flex gap-2">
              <Button className="bg-red-600 hover:bg-red-700">
                <FileDown className="w-4 h-4 mr-2" />
                Generar PDF
              </Button>
              <Button className="bg-green-600 hover:bg-green-700">
                <FileSpreadsheet className="w-4 h-4 mr-2" />
                Exportar Excel
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 text-sm text-gray-600">ID</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Paciente</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Fecha</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Tipo de Atención</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Profesional</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Estado</th>
                  <th className="text-left py-4 px-4 text-sm text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 text-sm text-gray-900">{item.id}</td>
                    <td className="py-4 px-4 text-sm text-gray-900">{item.paciente}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{item.fecha}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{item.tipo}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{item.profesional}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
                        item.estado === 'Completado' ? 'bg-green-100 text-green-700' :
                        item.estado === 'En proceso' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {item.estado}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <Button variant="ghost" size="sm">
                        Ver Detalles
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Mostrando 1 a {reportData.length} de {reportData.length} resultados
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-cyan-600 text-white hover:bg-cyan-700">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Siguiente
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estadísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-2">Total Reportes</p>
            <p className="text-3xl text-gray-900">{reportData.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-2">Completados</p>
            <p className="text-3xl text-green-600">
              {reportData.filter(r => r.estado === 'Completado').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-2">En Proceso</p>
            <p className="text-3xl text-blue-600">
              {reportData.filter(r => r.estado === 'En proceso').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-2">Pendientes</p>
            <p className="text-3xl text-yellow-600">
              {reportData.filter(r => r.estado === 'Pendiente').length}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
