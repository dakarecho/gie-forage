import { useState } from 'react';
import { Equipment, Project } from '../store';

interface EquipmentFormProps {
  equipment?: Equipment;
  onSave: (data: Omit<Equipment, 'id'>) => void;
  onCancel: () => void;
  projects: Project[];
}

export function EquipmentForm({ equipment, onSave, onCancel, projects }: EquipmentFormProps) {
  const [formData, setFormData] = useState(
    equipment || {
      name: '',
      type: '',
      status: 'available' as const,
      acquisitionDate: new Date().toISOString().split('T')[0],
      acquisitionCost: 0,
      currentLocation: '',
      projectId: undefined,
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'acquisitionCost' ? parseFloat(value) || 0 : 
              name === 'projectId' ? (value === '' ? undefined : value) :
              value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'équipement</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Perceuse Hydraulique Pro"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Sélectionner un type --</option>
            <option value="Perceuse">Perceuse</option>
            <option value="Générateur">Générateur</option>
            <option value="Compresseur">Compresseur</option>
            <option value="Pompe">Pompe</option>
            <option value="Tuyauterie">Tuyauterie</option>
            <option value="Outils">Outils</option>
            <option value="Véhicule">Véhicule</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="available">Disponible</option>
            <option value="in_use">En utilisation</option>
            <option value="maintenance">En maintenance</option>
            <option value="damaged">Endommagé</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date d'acquisition</label>
          <input
            type="date"
            name="acquisitionDate"
            value={formData.acquisitionDate}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Coût d'acquisition (FCFA)</label>
          <input
            type="number"
            name="acquisitionCost"
            value={formData.acquisitionCost}
            onChange={handleChange}
            required
            min="0"
            step="10000"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 5000000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Localisation Actuelle</label>
          <input
            type="text"
            name="currentLocation"
            value={formData.currentLocation}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: Dépôt Central"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Projet Assigné (optionnel)</label>
          <select
            name="projectId"
            value={formData.projectId || ''}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Aucun projet --</option>
            {projects.map(project => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Enregistrer
        </button>
      </div>
    </form>
  );
}
