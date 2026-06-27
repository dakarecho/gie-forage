import { useState } from 'react';
import { useStore, Client } from '../store';
import { Plus, Edit2, Trash2, Mail, Phone, MapPin, Building2, User } from 'lucide-react';
import { Modal } from './Modal';
import { ClientForm } from './ClientForm';

const typeConfig = {
  particulier: { label: 'Particulier', color: 'bg-blue-100 text-blue-800', icon: User },
  entreprise: { label: 'Entreprise', color: 'bg-purple-100 text-purple-800', icon: Building2 },
  ong: { label: 'ONG', color: 'bg-green-100 text-green-800', icon: Building2 },
  institution: { label: 'Institution', color: 'bg-amber-100 text-amber-800', icon: Building2 },
};

export function ClientsTab() {
  const { clients, projects, invoices, addClient, updateClient, deleteClient } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingClient = editingId ? clients.find(c => c.id === editingId) : null;
  const [search, setSearch] = useState('');

  const handleSave = (data: Omit<Client, 'id' | 'createdAt'>) => {
    if (editingId) {
      updateClient(editingId, data);
      setEditingId(null);
    } else {
      addClient(data);
    }
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.company && c.company.toLowerCase().includes(search.toLowerCase())) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const getClientStats = (clientId: string) => {
    const clientProjects = projects.filter(p => p.clientId === clientId);
    const clientInvoices = invoices.filter(i => i.clientId === clientId);
    const totalBilled = clientInvoices.reduce((sum, inv) => {
      const subtotal = inv.items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);
      const discountAmount = inv.discount;
      const taxable = subtotal - discountAmount;
      const tax = taxable * (inv.taxRate / 100);
      return sum + taxable + tax;
    }, 0);
    const paidInvoices = clientInvoices.filter(i => i.status === 'paid').length;
    return { projects: clientProjects.length, invoices: clientInvoices.length, totalBilled, paidInvoices };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Clients</h2>
          <p className="text-gray-600 mt-1">Gérez votre portefeuille clients</p>
        </div>
        <button
          onClick={() => { setEditingId(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Nouveau Client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {(['particulier','entreprise','ong','institution'] as const).map(type => {
          const count = clients.filter(c => c.type === type).length;
          const cfg = typeConfig[type];
          const Icon = cfg.icon;
          return (
            <div key={type} className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600">{cfg.label}s</p>
                  <p className="text-2xl font-bold mt-1">{count}</p>
                </div>
                <Icon className="h-8 w-8 text-gray-300" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow p-4">
        <input
          type="text"
          placeholder="Rechercher un client (nom, entreprise, email, ville)..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Client grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredClients.map(client => {
          const typeInfo = typeConfig[client.type];
          const TypeIcon = typeInfo.icon;
          const stats = getClientStats(client.id);
          return (
            <div key={client.id} className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{client.name}</h3>
                    {client.company && client.company !== client.name && (
                      <p className="text-sm text-gray-600">{client.company}</p>
                    )}
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${typeInfo.color}`}>
                    <TypeIcon className="h-3.5 w-3.5" />
                    {typeInfo.label}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <a href={`mailto:${client.email}`} className="text-blue-600 hover:underline">{client.email}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <a href={`tel:${client.phone}`} className="text-blue-600 hover:underline">{client.phone}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{client.address}, {client.city}, {client.country}</span>
                  </div>
                  {(client.ifu || client.ice) && (
                    <div className="text-xs text-gray-500 pt-1">
                      {client.ifu && <span>IFU: {client.ifu} </span>}
                      {client.ice && <span>ICE: {client.ice}</span>}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3 py-3 border-t border-gray-100 text-center">
                  <div>
                    <p className="text-lg font-bold text-gray-900">{stats.projects}</p>
                    <p className="text-xs text-gray-500">Projets</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">{stats.invoices}</p>
                    <p className="text-xs text-gray-500">Factures</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-600">{stats.totalBilled.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">FCFA fact.</p>
                  </div>
                </div>

                {client.notes && (
                  <p className="text-xs text-gray-500 italic border-t border-gray-100 pt-3 mt-3">
                    {client.notes}
                  </p>
                )}

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => { setEditingId(client.id); setShowModal(true); }}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition text-sm font-medium"
                  >
                    <Edit2 className="h-4 w-4" /> Modifier
                  </button>
                  <button
                    onClick={() => deleteClient(client.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition text-sm font-medium"
                  >
                    <Trash2 className="h-4 w-4" /> Supprimer
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl">
          <User className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucun client trouvé</p>
        </div>
      )}

      <Modal isOpen={showModal} onClose={handleClose} title={editingId ? 'Modifier le client' : 'Nouveau client'}>
        <ClientForm client={editingClient || undefined} onSave={handleSave} onCancel={handleClose} />
      </Modal>
    </div>
  );
}
