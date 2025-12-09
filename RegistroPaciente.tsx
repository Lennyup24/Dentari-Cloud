import { useState } from 'react';
import { Save, X, UserPlus } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function RegistroPaciente() {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    tipoDocumento: '',
    numeroDocumento: '',
    fechaNacimiento: '',
    telefono: '',
    email: '',
    direccion: '',
    eps: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Paciente registrado exitosamente');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">Registro de Pacientes</h2>
          <p className="text-gray-500">Complete la información del nuevo paciente</p>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información Personal</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombres y Apellidos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="nombres" className="text-sm text-gray-700">
                  Nombres <span className="text-red-500">*</span>
                </label>
                <Input
                  id="nombres"
                  placeholder="Nombres completos"
                  value={formData.nombres}
                  onChange={(e) => setFormData({ ...formData, nombres: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="apellidos" className="text-sm text-gray-700">
                  Apellidos <span className="text-red-500">*</span>
                </label>
                <Input
                  id="apellidos"
                  placeholder="Apellidos completos"
                  value={formData.apellidos}
                  onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Documento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label htmlFor="tipoDocumento" className="text-sm text-gray-700">
                  Tipo de Documento <span className="text-red-500">*</span>
                </label>
                <Select
                  value={formData.tipoDocumento}
                  onValueChange={(value) => setFormData({ ...formData, tipoDocumento: value })}
                >
                  <SelectTrigger id="tipoDocumento">
                    <SelectValue placeholder="Seleccione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cc">Cédula de Ciudadanía</SelectItem>
                    <SelectItem value="ti">Tarjeta de Identidad</SelectItem>
                    <SelectItem value="ce">Cédula de Extranjería</SelectItem>
                    <SelectItem value="pasaporte">Pasaporte</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label htmlFor="numeroDocumento" className="text-sm text-gray-700">
                  Número de Documento <span className="text-red-500">*</span>
                </label>
                <Input
                  id="numeroDocumento"
                  placeholder="Número de identificación"
                  value={formData.numeroDocumento}
                  onChange={(e) => setFormData({ ...formData, numeroDocumento: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Fecha de Nacimiento */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="fechaNacimiento" className="text-sm text-gray-700">
                  Fecha de Nacimiento <span className="text-red-500">*</span>
                </label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="telefono" className="text-sm text-gray-700">
                  Teléfono <span className="text-red-500">*</span>
                </label>
                <Input
                  id="telefono"
                  type="tel"
                  placeholder="(123) 456-7890"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-gray-700">
                Correo Electrónico
              </label>
              <Input
                id="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Dirección */}
            <div className="space-y-2">
              <label htmlFor="direccion" className="text-sm text-gray-700">
                Dirección <span className="text-red-500">*</span>
              </label>
              <Input
                id="direccion"
                placeholder="Dirección completa de residencia"
                value={formData.direccion}
                onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                required
              />
            </div>

            {/* EPS */}
            <div className="space-y-2">
              <label htmlFor="eps" className="text-sm text-gray-700">
                EPS / Aseguradora <span className="text-red-500">*</span>
              </label>
              <Select
                value={formData.eps}
                onValueChange={(value) => setFormData({ ...formData, eps: value })}
              >
                <SelectTrigger id="eps">
                  <SelectValue placeholder="Seleccione la EPS" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sura">EPS SURA</SelectItem>
                  <SelectItem value="sanitas">Sanitas</SelectItem>
                  <SelectItem value="compensar">Compensar</SelectItem>
                  <SelectItem value="nueva-eps">Nueva EPS</SelectItem>
                  <SelectItem value="salud-total">Salud Total</SelectItem>
                  <SelectItem value="particular">Particular</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
              <Button 
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar Paciente
              </Button>
              <Button type="button" variant="outline">
                <X className="w-4 h-4 mr-2" />
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
