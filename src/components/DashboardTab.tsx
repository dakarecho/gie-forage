import { useStore } from '../store';
import { Briefcase, Users, Wrench, TrendingUp, AlertCircle, UserCheck, FileText, FileSpreadsheet, Calculator } from 'lucide-react';

export function DashboardTab() {
  const { projects, teams, equipment, expenses, clients, quotes, invoices, accounting } = useStore();

  const stats = [
    {
      title: 'Projets Totaux',
      value: projects.length,
      icon: Briefcase,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Clients',
      value: clients.length,
      icon: UserCheck,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      title: 'Devis',
      value: quotes.length,
      icon: FileSpreadsheet,
      color: 'bg-amber-100 text-amber-600'
    },
    {
      title: 'Factures',
      value: invoices.length,
      icon: FileText,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Équipe Totale',
      value: teams.length,
      icon: Users,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Équipements',
      value: equipment.length,
      icon: Wrench,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Projets en Cours',
      value: projects.filter(p => p.status === 'in_progress').length,
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Écritures',
      value: accounting.length,
      icon: Calculator,
      color: 'bg-rose-100 text-rose-600'
    },
  ];

  const getTotalBudget = () => projects.reduce((sum, p) => sum + p.budget, 0);
  const getTotalSpent = () => projects.reduce((sum, p) => sum + p.spent, 0);
  const getTotalExpenses = () => expenses.reduce((sum, e) => sum + e.amount, 0);

  // New modules
  const invoiceTotals = invoices.map(inv=>{
    const subtotal = inv.items.reduce((s,it)=> s + it.quantity * it.unitPrice, 0);
    const taxable = subtotal - inv.discount;
    const tax = taxable * (inv.taxRate/100);
    return { total: taxable + tax, status: inv.status };
  });
  const chiffreAffaires = invoiceTotals.reduce((s,t)=>s+t.total,0);
  const encaisse = invoiceTotals.filter((_,i)=>invoices[i].status==='paid').reduce((s,t)=>s+t.total,0);
  const attenteEncaissement = chiffreAffaires - encaisse;

  const accountingIncome = accounting.filter(a=>a.type==='income').reduce((s,a)=>s+a.amount,0);
  const accountingExpense = accounting.filter(a=>a.type==='expense').reduce((s,a)=>s+a.amount,0);
  const soldeCompta = accountingIncome - accountingExpense;

  const quotesAccepted = quotes.filter(q=>q.status==='accepted').length;

  const projectStatus = [
    { status: 'Complétés', count: projects.filter(p => p.status === 'completed').length, color: 'text-green-600' },
    { status: 'En cours', count: projects.filter(p => p.status === 'in_progress').length, color: 'text-blue-600' },
    { status: 'Planification', count: projects.filter(p => p.status === 'planning').length, color: 'text-yellow-600' },
    { status: 'En attente', count: projects.filter(p => p.status === 'on_hold').length, color: 'text-red-600' },
  ];

  const equipmentStatus = [
    { status: 'Disponibles', count: equipment.filter(e => e.status === 'available').length, color: 'text-green-600' },
    { status: 'En utilisation', count: equipment.filter(e => e.status === 'in_use').length, color: 'text-blue-600' },
    { status: 'En maintenance', count: equipment.filter(e => e.status === 'maintenance').length, color: 'text-yellow-600' },
    { status: 'Endommagés', count: equipment.filter(e => e.status === 'damaged').length, color: 'text-red-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Tableau de Bord</h2>
        <p className="text-gray-600 mt-1">Vue d'ensemble de vos opérations</p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm font-medium">Chiffre d'Affaires</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{Math.round(chiffreAffaires).toLocaleString()} FCFA</p>
          <p className="text-xs text-gray-500 mt-2">{invoices.length} factures • {quotesAccepted} devis acceptés</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
          <p className="text-gray-600 text-sm font-medium">Encaissements</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{Math.round(encaisse).toLocaleString()} FCFA</p>
          <p className="text-xs text-gray-500 mt-2">
            Reste à encaisser: {Math.round(attenteEncaissement).toLocaleString()} FCFA
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
          <p className="text-gray-600 text-sm font-medium">Trésorerie</p>
          <p className={`text-2xl font-bold mt-2 ${soldeCompta>=0 ? 'text-gray-900' : 'text-red-600'}`}>{soldeCompta.toLocaleString()} FCFA</p>
          <p className="text-xs text-gray-500 mt-2">{accountingIncome.toLocaleString()} entrées • {accountingExpense.toLocaleString()} sorties</p>
        </div>
      </div>

      {/* Second row financial */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-600">
          <p className="text-gray-600 text-sm font-medium">Budget Projets</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{getTotalBudget().toLocaleString()} FCFA</p>
          <p className="text-xs text-gray-500 mt-2">{projects.length} projets • {getTotalSpent().toLocaleString()} dépensé</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-amber-600">
          <p className="text-gray-600 text-sm font-medium">Clients Actifs</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{clients.length}</p>
          <p className="text-xs text-gray-500 mt-2">{clients.filter(c=>c.type==='entreprise' || c.type==='institution').length} entreprises/institutions</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-rose-600">
          <p className="text-gray-600 text-sm font-medium">Dépenses Opérationnelles</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{getTotalExpenses().toLocaleString()} FCFA</p>
          <p className="text-xs text-gray-500 mt-2">{expenses.length} dépenses enregistrées</p>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Project Status */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">État des Projets</h3>
          <div className="space-y-3">
            {projectStatus.map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color.replace('text-', 'bg-')}`}></div>
                  <span className="text-gray-700">{item.status}</span>
                </div>
                <span className={`font-bold ${item.color}`}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment Status */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">État des Équipements</h3>
          <div className="space-y-3">
            {equipmentStatus.map((item) => (
              <div key={item.status} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color.replace('text-', 'bg-')}`}></div>
                  <span className="text-gray-700">{item.status}</span>
                </div>
                <span className={`font-bold ${item.color}`}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Projets Récents</h3>
        {projects.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="h-8 w-8 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500">Aucun projet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.slice(0, 5).map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border-b border-gray-200 last:border-b-0">
                <div>
                  <h4 className="font-semibold text-gray-900">{project.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{project.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {project.spent.toLocaleString()} / {project.budget.toLocaleString()} FCFA
                  </p>
                  <div className="w-24 h-2 bg-gray-200 rounded-full mt-2">
                    <div
                      className="h-2 bg-blue-600 rounded-full"
                      style={{ width: `${Math.min((project.spent / project.budget) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
