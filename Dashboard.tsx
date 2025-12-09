import { Users, FileText, Calendar, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../AuthContext';

export function Dashboard() {
  const { usuario } = useAuth();

  // Determinar el título según el rol del usuario
  const tituloUsuario = usuario 
    ? `${usuario.rol === 'odontologo' ? 'Dr.' : 'Dra.'} ${usuario.nombre}`
    : 'Usuario';

  const stats = [
    {
      title: 'Total Pacientes',
      value: '1,247',
      change: '+12.5%',
      icon: Users,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Historias Creadas',
      value: '856',
      change: '+8.2%',
      icon: FileText,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Atenciones del Mes',
      value: '342',
      change: '+15.3%',
      icon: Calendar,
      color: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Alertas Clínicas',
      value: '18',
      change: '-5.1%',
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-600'
    }
  ];

  const chartData = [
    { mes: 'Ene', pacientes: 280 },
    { mes: 'Feb', pacientes: 310 },
    { mes: 'Mar', pacientes: 295 },
    { mes: 'Abr', pacientes: 330 },
    { mes: 'May', pacientes: 342 },
    { mes: 'Jun', pacientes: 365 },
  ];

  const recentPatients = [
    { name: 'María González', date: '22/11/2025', status: 'Completado', type: 'Limpieza dental' },
    { name: 'Carlos Ramírez', date: '22/11/2025', status: 'En proceso', type: 'Ortodoncia' },
    { name: 'Alejandra Ruiz', date: '21/11/2025', status: 'Completado', type: 'Endodoncia' },
    { name: 'Luis Torres', date: '21/11/2025', status: 'Pendiente', type: 'Implante' },
    { name: 'Juliana Ortegon', date: '20/11/2025', status: 'Completado', type: 'Extracción' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl text-gray-900 mb-2">Bienvenido, {tituloUsuario}</h2>
        <p className="text-gray-500">Resumen general del sistema</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-3xl text-gray-900 mb-2">{stat.value}</p>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Atenciones Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="mes" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="pacientes" 
                    stroke="url(#colorGradient)" 
                    strokeWidth={3}
                    dot={{ fill: '#0891b2', r: 5 }}
                  />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Estadísticas Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Citas Hoy</p>
                <p className="text-2xl text-gray-900">24</p>
              </div>
              <Calendar className="w-8 h-8 text-cyan-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Tratamientos Activos</p>
                <p className="text-2xl text-gray-900">156</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Nuevos Pacientes</p>
                <p className="text-2xl text-gray-900">38</p>
              </div>
              <Users className="w-8 h-8 text-indigo-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm text-gray-600">Paciente</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-600">Fecha</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-600">Tipo de Atención</th>
                  <th className="text-left py-3 px-4 text-sm text-gray-600">Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map((patient, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{patient.name}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{patient.date}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{patient.type}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
                        patient.status === 'Completado' ? 'bg-green-100 text-green-700' :
                        patient.status === 'En proceso' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}