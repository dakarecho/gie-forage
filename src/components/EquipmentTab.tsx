import { useState } from 'react';
import { useStore, Equipment } from '../store';
import { Plus, Edit2, Trash2, Wrench, AlertCircle } from 'lucide-react';
import { Modal } from './Modal';
import { EquipmentForm } from './EquipmentForm';

const statusConfig = {
  available: { label: 'Disponible', color: 'bg-green-100 text-green-800' },
  in_use: { label: 'En utilisation', color: 'bg-blue-100 text-blue-800' },
  maintenance: { label: 'En maintenance', color: 'bg-yellow-100 text-yellow-800' },
  damaged: { label: 'Endommagé', color: 'bg-red-100 text-red-800' },
};

export function EquipmentTab() {
  const { equipment, addEquipment, updateEquipment, deleteEquipment, projects } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingEquipment = editingId ? equipment.find(e => e.id === editingId) : null;

  const handleSave = (data: Omit<Equipment, 'id'>) => {
    if (editingId) {
      updateEquipment(editingId, data);
      setEditingId(null);
    } else {
      addEquipment(data);
    }
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const getProjectName = (projectId?: string) => {
    if (!projectId) return '-';
    return projects.find(p => p.id === projectId)?.name || 'Projet inconnu';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Équipements</h2>
          <p className="text-gray-600 mt-1">Gérez votre parc d'équipements</p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Ajouter Équipement
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200">
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Nom</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Type</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Statut</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Acquisition</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Coût (FCFA)</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Localisation</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Projet</th>
              <th className="px-4 py-3 text-right font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {equipment.map((item) => {
              const statusInfo = statusConfig[item.status];
              return (
                <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{item.type}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{new Date(item.acquisitionDate).toLocaleDateString('fr-FR')}</td>
                  <td className="px-4 py-3 text-gray-600">{item.acquisitionCost.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600">{item.currentLocation}</td>
                  <td className="px-4 py-3 text-gray-600">{getProjectName(item.projectId)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setShowModal(true);
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteEquipment(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {equipment.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Aucun équipement enregistré</p>
        </div>
      )}

      <Modal isOpen={showModal} onClose={handleClose} title={editingId ? 'Modifier l\'équipement' : 'Ajouter un équipement'}>
        <EquipmentForm
          equipment={editingEquipment || undefined}
          onSave={handleSave}
          onCancel={handleClose}
          projects={projects}
        />
      </Modal>
    </div>
  );
}
