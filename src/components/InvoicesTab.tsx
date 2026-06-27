import { useState } from 'react';
import { useStore, Invoice } from '../store';
import { Plus, Edit2, Trash2, FileText, CheckCircle, AlertTriangle, Clock, Send } from 'lucide-react';
import { Modal } from './Modal';
import { InvoiceForm } from './InvoiceForm';

const statusConfig = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-800', icon: Clock },
  sent: { label: 'Envoyée', color: 'bg-blue-100 text-blue-800', icon: Send },
  paid: { label: 'Payée', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  overdue: { label: 'En retard', color: 'bg-red-100 text-red-800', icon: AlertTriangle },
  cancelled: { label: 'Annulée', color: 'bg-gray-100 text-gray-600', icon: Clock },
};

function calcTotals(items: {quantity:number, unitPrice:number}[], taxRate:number, discount:number) {
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const taxable = Math.max(subtotal - discount, 0);
  const tax = taxable * (taxRate / 100);
  const total = taxable + tax;
  return { subtotal, tax, total };
}

export function InvoicesTab() {
  const { invoices, clients, projects, quotes, updateInvoice, addInvoice, deleteInvoice, addAccountingEntry } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingInvoice = editingId ? invoices.find(i => i.id === editingId) : null;

  const handleSave = (data: Omit<Invoice, 'id'>) => {
    if (editingId) {
      updateInvoice(editingId, data);
      setEditingId(null);
    } else {
      addInvoice(data);
    }
    setShowModal(false);
  };

  const markPaid = (inv: Invoice) => {
    updateInvoice(inv.id, { status: 'paid', paidAt: new Date().toISOString().split('T')[0], paymentMethod: inv.paymentMethod || 'bank' });
    const totals = calcTotals(inv.items, inv.taxRate, inv.discount);
    addAccountingEntry({
      date: new Date().toISOString().split('T')[0],
      type: 'income',
      category: 'vente_service',
      description: `Encaissement ${inv.number} - ${clients.find(c=>c.id===inv.clientId)?.name}`,
      amount: Math.round(totals.total),
      reference: inv.number,
      projectId: inv.projectId,
      clientId: inv.clientId,
      invoiceId: inv.id,
      paymentMethod: inv.paymentMethod || 'bank',
      validated: true
    });
    alert('Facture marquée payée et écriture comptable créée!');
  };

  const getClientName = (id: string) => clients.find(c=>c.id===id)?.name || '—';
  const sumTotals = invoices.reduce((acc, inv)=>{
    const t = calcTotals(inv.items, inv.taxRate, inv.discount);
    acc.total += t.total;
    if(inv.status==='paid') acc.paid += t.total;
    else if(inv.status==='overdue') acc.overdue += t.total;
    else acc.pending += t.total;
    return acc;
  }, { total:0, paid:0, pending:0, overdue:0 });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Factures</h2>
          <p className="text-gray-600 mt-1">Facturation clients et suivi des paiements</p>
        </div>
        <button
          onClick={()=>{setEditingId(null); setShowModal(true);}}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Nouvelle Facture
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
          <p className="text-xs text-gray-600">Chiffre facturé</p>
          <p className="text-xl font-bold">{Math.round(sumTotals.total).toLocaleString()} <span className="text-sm font-normal">FCFA</span></p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <p className="text-xs text-gray-600">Encaissé</p>
          <p className="text-xl font-bold text-green-600">{Math.round(sumTotals.paid).toLocaleString()} <span className="text-sm font-normal">FCFA</span></p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-amber-500">
          <p className="text-xs text-gray-600">En attente</p>
          <p className="text-xl font-bold text-amber-600">{Math.round(sumTotals.pending).toLocaleString()} <span className="text-sm font-normal">FCFA</span></p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500">
          <p className="text-xs text-gray-600">En retard</p>
          <p className="text-xl font-bold text-red-600">{Math.round(sumTotals.overdue).toLocaleString()} <span className="text-sm font-normal">FCFA</span></p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">N° Facture</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Client</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Date</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Échéance</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Montant</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Statut</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv=>{
                const s = statusConfig[inv.status];
                const SIcon = s.icon;
                const t = calcTotals(inv.items, inv.taxRate, inv.discount);
                const isLate = inv.status!=='paid' && new Date(inv.dueDate) < new Date();
                return (
                  <tr key={inv.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-blue-700 font-semibold">{inv.number}</td>
                    <td className="px-4 py-3">{getClientName(inv.clientId)}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(inv.date).toLocaleDateString('fr-FR')}</td>
                    <td className={`px-4 py-3 ${isLate ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
                      {new Date(inv.dueDate).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-4 py-3 font-semibold">{Math.round(t.total).toLocaleString()} FCFA</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                        <SIcon className="h-3 w-3" /> {s.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        {inv.status !== 'paid' && (
                          <button onClick={()=>markPaid(inv)} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200">
                            Payer
                          </button>
                        )}
                        <button onClick={()=>{setEditingId(inv.id); setShowModal(true);}} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button onClick={()=>deleteInvoice(inv.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {invoices.length===0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-2"/>
              <p className="text-gray-500">Aucune facture</p>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={showModal} onClose={()=>{setShowModal(false); setEditingId(null);}} title={editingId ? 'Modifier la facture' : 'Nouvelle facture'}>
        <InvoiceForm
          invoice={editingInvoice || undefined}
          clients={clients}
          projects={projects}
          quotes={quotes}
          onSave={handleSave}
          onCancel={()=>{setShowModal(false); setEditingId(null);}}
        />
      </Modal>
    </div>
  );
}
