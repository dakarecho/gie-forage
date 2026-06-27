import { useStore } from './store';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ProjectsTab } from './components/ProjectsTab';
import { TeamsTab } from './components/TeamsTab';
import { EquipmentTab } from './components/EquipmentTab';
import { ExpensesTab } from './components/ExpensesTab';
import { DashboardTab } from './components/DashboardTab';
import { ClientsTab } from './components/ClientsTab';
import { QuotesTab } from './components/QuotesTab';
import { InvoicesTab } from './components/InvoicesTab';
import { AccountingTab } from './components/AccountingTab';

export default function App() {
  const { activeTab } = useStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return <ProjectsTab />;
      case 'clients':
        return <ClientsTab />;
      case 'quotes':
        return <QuotesTab />;
      case 'invoices':
        return <InvoicesTab />;
      case 'accounting':
        return <AccountingTab />;
      case 'teams':
        return <TeamsTab />;
      case 'equipment':
        return <EquipmentTab />;
      case 'expenses':
        return <ExpensesTab />;
      case 'dashboard':
        return <DashboardTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}
