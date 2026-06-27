import { useState } from 'react';
import { useStore, Project } from '../store';
import { Plus, Edit2, Trash2, CheckCircle, Clock, AlertCircle, Pause } from 'lucide-react';
import { Modal } from './Modal';
import { ProjectForm } from './ProjectForm';

const statusConfig = {
  completed: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
  in_progress: { icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' },
  planning: { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  on_hold: { icon: Pause, color: 'text-red-600', bg: 'bg-red-100' },
};

export function ProjectsTab() {
  const { projects, addProject, updateProject, deleteProject } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingProject = editingId ? projects.find(p => p.id === editingId) : null;

  const handleSave = (data: Omit<Project, 'id'>) => {
    if (editingId) {
      updateProject(editingId, data);
      setEditingId(null);
    } else {
      addProject(data);
    }
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Projets de Mini Forages</h2>
          <p className="text-gray-600 mt-1">Gérez tous vos projets de forage</p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Nouveau Projet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const statusInfo = statusConfig[project.status];
          const StatusIcon = statusInfo.icon;
          const progress = (project.spent / project.budget) * 100;

          return (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-blue-600 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg text-gray-900 flex-1">{project.name}</h3>
                  <div className={`${statusInfo.bg} p-2 rounded`}>
                    <StatusIcon className={`h-5 w-5 ${statusInfo.color}`} />
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p><span className="font-semibold">Lieu:</span> {project.location}</p>
                  <p><span className="font-semibold">Client:</span> {project.client}</p>
                  <p><span className="font-semibold">Profondeur:</span> {project.depth}m</p>
                  <p><span className="font-semibold">Diamètre:</span> {project.diameter}cm</p>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs font-semibold text-gray-600 mb-2">
                    <span>Budget</span>
                    <span>{project.spent.toLocaleString()} / {project.budget.toLocaleString()} FCFA</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(project.id);
                      setShowModal(true);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 px-3 py-2 rounded hover:bg-blue-100 transition text-sm"
                  >
                    <Edit2 className="h-4 w-4" /> Modifier
                  </button>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded hover:bg-red-100 transition text-sm"
                  >
                    <Trash2 className="h-4 w-4" /> Supprimer
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={showModal} onClose={handleClose} title={editingId ? 'Modifier le Projet' : 'Nouveau Projet'}>
        <ProjectForm
          project={editingProject || undefined}
          onSave={handleSave}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
}
