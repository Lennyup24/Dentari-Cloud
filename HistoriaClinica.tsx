import { useState } from 'react';
import { Save, Upload, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function HistoriaClinica() {
  const [formData, setFormData] = useState({
    motivoConsulta: '',
    antecedentesPersonales: '',
    antecedentesFamiliares: '',
    diagnostico: '',
    planTratamiento: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Historia clínica guardada exitosamente');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-2">Historia Clínica del Paciente</h2>
          <p className="text-gray-500">Paciente: María González - CC 1234567890</p>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
          <FileText className="w-6 h-6 text-white" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Motivo de Consulta */}
        <Card>
          <CardHeader>
            <CardTitle>Motivo de Consulta</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Describa el motivo principal de la consulta..."
              value={formData.motivoConsulta}
              onChange={(e) => setFormData({ ...formData, motivoConsulta: e.target.value })}
              rows={4}
              className="resize-none"
            />
          </CardContent>
        </Card>

        {/* Antecedentes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Antecedentes Personales</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enfermedades previas, alergias, medicamentos..."
                value={formData.antecedentesPersonales}
                onChange={(e) => setFormData({ ...formData, antecedentesPersonales: e.target.value })}
                rows={6}
                className="resize-none"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Antecedentes Familiares</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enfermedades hereditarias, condiciones relevantes..."
                value={formData.antecedentesFamiliares}
                onChange={(e) => setFormData({ ...formData, antecedentesFamiliares: e.target.value })}
                rows={6}
                className="resize-none"
              />
            </CardContent>
          </Card>
        </div>

        {/* Diagnóstico */}
        <Card>
          <CardHeader>
            <CardTitle>Diagnóstico</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Diagnóstico clínico detallado..."
              value={formData.diagnostico}
              onChange={(e) => setFormData({ ...formData, diagnostico: e.target.value })}
              rows={5}
              className="resize-none"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Código CIE-10</label>
                <Input placeholder="K02.0" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Severidad</label>
                <Input placeholder="Moderado" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Fecha de Diagnóstico</label>
                <Input type="date" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan de Tratamiento */}
        <Card>
          <CardHeader>
            <CardTitle>Plan de Tratamiento</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Descripción detallada del plan de tratamiento..."
              value={formData.planTratamiento}
              onChange={(e) => setFormData({ ...formData, planTratamiento: e.target.value })}
              rows={6}
              className="resize-none"
            />
          </CardContent>
        </Card>

        {/* Archivos Adjuntos */}
        <Card>
          <CardHeader>
            <CardTitle>Archivos Adjuntos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-cyan-500 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Arrastre archivos aquí o haga clic para seleccionar</p>
              <p className="text-sm text-gray-400">Imágenes, radiografías, documentos (máx. 10MB)</p>
              <Button type="button" variant="outline" className="mt-4">
                Seleccionar Archivos
              </Button>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-900">radiografia_panoramica.jpg</p>
                    <p className="text-xs text-gray-500">2.4 MB</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">Eliminar</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Buttons */}
        <div className="flex items-center gap-4 pt-6">
          <Button 
            type="submit"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
            size="lg"
          >
            <Save className="w-4 h-4 mr-2" />
            Guardar Historia Clínica
          </Button>
          <Button type="button" variant="outline" size="lg">
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  );
}
