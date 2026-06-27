import { useState } from 'react';
import { useStore, Team } from '../store';
import { Plus, Edit2, Trash2, Mail, Phone, Briefcase } from 'lucide-react';
import { Modal } from './Modal';
import { TeamForm } from './TeamForm';

export function TeamsTab() {
  const { teams, projects, addTeam, updateTeam, deleteTeam } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingTeam = editingId ? teams.find(t => t.id === editingId) : null;

  const handleSave = (data: Omit<Team, 'id'>) => {
    if (editingId) {
      updateTeam(editingId, data);
      setEditingId(null);
    } else {
      addTeam(data);
    }
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const getProjectNames = (projectIds: string[]) => {
    return projectIds
      .map(id => projects.find(p => p.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Équipes</h2>
          <p className="text-gray-600 mt-1">Gérez les membres de votre équipe</p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Ajouter Membre
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teams.map((team) => (
          <div
            key={team.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-green-600 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{team.name}</h3>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm mt-1">
                    <Briefcase className="h-4 w-4" />
                    {team.role}
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <a href={`mailto:${team.email}`} className="text-blue-600 hover:underline">
                    {team.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <a href={`tel:${team.phone}`} className="text-blue-600 hover:underline">
                    {team.phone}
                  </a>
                </div>
                {team.projects.length > 0 && (
                  <div>
                    <span className="font-semibold text-gray-700">Projets assignés:</span>
                    <p className="text-gray-600 mt-1">{getProjectNames(team.projects)}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditingId(team.id);
                    setShowModal(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded hover:bg-blue-100 transition text-sm"
                >
                  <Edit2 className="h-4 w-4" /> Modifier
                </button>
                <button
                  onClick={() => deleteTeam(team.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded hover:bg-red-100 transition text-sm"
                >
                  <Trash2 className="h-4 w-4" /> Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={handleClose} title={editingId ? 'Modifier le Membre' : 'Ajouter un Membre'}>
        <TeamForm
          team={editingTeam || undefined}
          onSave={handleSave}
          onCancel={handleClose}
          projects={projects}
        />
      </Modal>
    </div>
  );
}
