import { useState } from 'react';
import { useStore, Expense } from '../store';
import { Plus, Trash2, DollarSign, AlertCircle } from 'lucide-react';
import { Modal } from './Modal';
import { ExpenseForm } from './ExpenseForm';

const categoryConfig = {
  labor: { label: 'Salaires', color: 'bg-purple-100 text-purple-800' },
  equipment: { label: 'Équipements', color: 'bg-blue-100 text-blue-800' },
  materials: { label: 'Matériaux', color: 'bg-green-100 text-green-800' },
  transport: { label: 'Transport', color: 'bg-orange-100 text-orange-800' },
  other: { label: 'Autre', color: 'bg-gray-100 text-gray-800' },
};

export function ExpensesTab() {
  const { expenses, projects, addExpense, deleteExpense } = useStore();
  const [showModal, setShowModal] = useState(false);

  const handleSave = (data: Omit<Expense, 'id'>) => {
    addExpense(data);
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const getProjectName = (projectId: string) => {
    return projects.find(p => p.id === projectId)?.name || 'Projet inconnu';
  };

  const getTotalByProject = (projectId: string) => {
    return expenses
      .filter(e => e.projectId === projectId)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  const getTotalExpenses = () => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dépenses</h2>
          <p className="text-gray-600 mt-1">Suivez les dépenses de vos projets</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Ajouter Dépense
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total des Dépenses</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {getTotalExpenses().toLocaleString()} FCFA
              </p>
            </div>
            <DollarSign className="h-10 w-10 text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Nombre de Dépenses</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{expenses.length}</p>
            </div>
            <DollarSign className="h-10 w-10 text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Moyenne par Dépense</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {expenses.length > 0 ? Math.round(getTotalExpenses() / expenses.length).toLocaleString() : 0} FCFA
              </p>
            </div>
            <DollarSign className="h-10 w-10 text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Expenses by Project */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Dépenses par Projet</h3>
        <div className="space-y-4">
          {projects.map(project => {
            const projectExpenses = expenses.filter(e => e.projectId === project.id);
            const total = getTotalByProject(project.id);
            return (
              <div key={project.id} className="bg-white rounded-lg shadow-md p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-gray-900">{project.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{projectExpenses.length} dépense(s)</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-blue-600">{total.toLocaleString()} FCFA</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {project.budget > 0 ? `${Math.round((total / project.budget) * 100)}% du budget` : ''}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Expenses Table */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Toutes les Dépenses</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Projet</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Description</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Catégorie</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Montant</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <AlertCircle className="h-8 w-8 text-gray-300 mb-2" />
                      <p className="text-gray-500">Aucune dépense enregistrée</p>
                    </div>
                  </td>
                </tr>
              ) : (
                expenses.map(expense => {
                  const categoryInfo = categoryConfig[expense.category];
                  return (
                    <tr key={expense.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-600">{new Date(expense.date).toLocaleDateString('fr-FR')}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{getProjectName(expense.projectId)}</td>
                      <td className="px-4 py-3 text-gray-600">{expense.description}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryInfo.color}`}>
                          {categoryInfo.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-blue-600">{expense.amount.toLocaleString()} FCFA</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => deleteExpense(expense.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={handleClose} title="Ajouter une Dépense">
        <ExpenseForm
          onSave={handleSave}
          onCancel={handleClose}
          projects={projects}
        />
      </Modal>
    </div>
  );
}
