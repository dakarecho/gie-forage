import { useStore } from '../store';
import { 
  Briefcase, 
  Users, 
  Wrench, 
  DollarSign,
  BarChart3,
  UserCheck,
  Calculator,
  FileText,
  FileSpreadsheet
} from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
  { id: 'projects', label: 'Projets', icon: Briefcase },
  { id: 'clients', label: 'Clients', icon: UserCheck },
  { id: 'quotes', label: 'Devis', icon: FileSpreadsheet },
  { id: 'invoices', label: 'Factures', icon: FileText },
  { id: 'accounting', label: 'Comptabilité', icon: Calculator },
  { id: 'teams', label: 'Équipes', icon: Users },
  { id: 'equipment', label: 'Équipements', icon: Wrench },
  { id: 'expenses', label: 'Dépenses', icon: DollarSign },
];

export function Navigation() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-0 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-4 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
