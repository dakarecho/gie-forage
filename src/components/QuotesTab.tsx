import { useState } from 'react';
import { useStore, Quote } from '../store';
import { Plus, Edit2, Trash2, FileSpreadsheet, Send, Check, XCircle, Clock } from 'lucide-react';
import { Modal } from './Modal';
import { QuoteForm } from './QuoteForm';

const statusConfig = {
  draft: { label: 'Brouillon', color: 'bg-gray-100 text-gray-800', icon: Clock },
  sent: { label: 'Envoyé', color: 'bg-blue-100 text-blue-800', icon: Send },
  accepted: { label: 'Accepté', color: 'bg-green-100 text-green-800', icon: Check },
  rejected: { label: 'Refusé', color: 'bg-red-100 text-red-800', icon: XCircle },
  expired: { label: 'Expiré', color: 'bg-amber-100 text-amber-800', icon: Clock },
};

function calcTotals(items: {quantity:number, unitPrice:number}[], taxRate:number, discount:number) {
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const taxable = Math.max(subtotal - discount, 0);
  const tax = taxable * (taxRate / 100);
  const total = taxable + tax;
  return { subtotal, tax, total };
}

export function QuotesTab() {
  const { quotes, clients, projects, addQuote, updateQuote, deleteQuote, addInvoice } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingQuote = editingId ? quotes.find(q => q.id === editingId) : null;

  const handleSave = (data: Omit<Quote, 'id'>) => {
    if (editingId) {
      updateQuote(editingId, data);
      setEditingId(null);
    } else {
      addQuote(data);
    }
    setShowModal(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const getClientName = (id: string) => clients.find(c=>c.id===id)?.name || 'Client inconnu';
  const getProjectName = (id?: string) => id ? projects.find(p=>p.id===id)?.name : '—';

  const convertToInvoice = (quote: Quote) => {
    const num = `FAC-${new Date().getFullYear()}-${String(Math.floor(Math.random()*900)+100)}`;
    addInvoice({
      number: num,
      clientId: quote.clientId,
      projectId: quote.projectId,
      quoteId: quote.id,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now()+15*86400000).toISOString().split('T')[0],
      items: quote.items,
      taxRate: quote.taxRate,
      discount: quote.discount,
      status: 'draft',
      notes: `Issue du devis ${quote.number}`
    });
    alert(`Facture ${num} créée depuis le devis!`);
  };

  const totalsGlobal = quotes.reduce((acc,q)=>{
    const t = calcTotals(q.items, q.taxRate, q.discount);
    acc.count++; acc.amount += t.total;
    if(q.status==='accepted') acc.accepted++;
    return acc;
  }, {count:0, amount:0, accepted:0});

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Devis</h2>
          <p className="text-gray-600 mt-1">Propositions commerciales pour vos clients</p>
        </div>
        <button
          onClick={()=>{setEditingId(null);setShowModal(true);}}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="h-5 w-5" /> Nouveau Devis
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">Total Devis</p>
          <p className="text-2xl font-bold">{totalsGlobal.count}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">Acceptés</p>
          <p className="text-2xl font-bold text-green-600">{totalsGlobal.accepted}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 col-span-2">
          <p className="text-sm text-gray-600">Montant total devisé</p>
          <p className="text-2xl font-bold text-blue-600">{Math.round(totalsGlobal.amount).toLocaleString()} FCFA</p>
        </div>
      </div>

      <div className="space-y-4">
        {quotes.map(q=>{
          const s = statusConfig[q.status];
          const SIcon = s.icon;
          const t = calcTotals(q.items, q.taxRate, q.discount);
          const isExpired = new Date(q.validUntil) < new Date() && q.status==='sent';
          return (
            <div key={q.id} className="bg-white rounded-xl shadow border border-gray-100 p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileSpreadsheet className="h-5 w-5 text-blue-600" />
                    <span className="font-mono font-bold text-blue-700">{q.number}</span>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                      <SIcon className="h-3.5 w-3.5" />
                      {isExpired ? 'Expiré' : s.label}
                    </span>
                  </div>
                  <p className="font-semibold text-gray-900">{getClientName(q.clientId)}</p>
                  <p className="text-sm text-gray-600">Projet: {getProjectName(q.projectId)}</p>
                  <p className="text-xs text-gray-500 mt-1">Émis le {new Date(q.date).toLocaleDateString('fr-FR')} • Valide jusqu'au {new Date(q.validUntil).toLocaleDateString('fr-FR')}</p>
                  <div className="mt-3 text-sm text-gray-700">
                    {q.items.slice(0,2).map((it,idx)=>(
                      <div key={idx} className="truncate">• {it.description} — {it.quantity} × {it.unitPrice.toLocaleString()} FCFA</div>
                    ))}
                    {q.items.length>2 && <div className="text-gray-500 text-xs">+ {q.items.length-2} autre(s) ligne(s)</div>}
                  </div>
                </div>
                <div className="text-right min-w-[190px]">
                  <div className="text-sm text-gray-600">HT: {t.subtotal.toLocaleString()} FCFA</div>
                  <div className="text-sm text-gray-600">TVA {q.taxRate}%: {Math.round(t.tax).toLocaleString()} FCFA</div>
                  {q.discount>0 && <div className="text-sm text-green-600">Remise: -{q.discount.toLocaleString()} FCFA</div>}
                  <div className="text-xl font-bold text-gray-900 mt-1">{Math.round(t.total).toLocaleString()} FCFA</div>
                  <div className="flex gap-2 mt-3 justify-end">
                    {q.status==='accepted' && (
                      <button onClick={()=>convertToInvoice(q)} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700">
                        Facturer
                      </button>
                    )}
                    <button onClick={()=>{setEditingId(q.id);setShowModal(true);}} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button onClick={()=>deleteQuote(q.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              {q.notes && <p className="text-xs text-gray-500 italic mt-3 border-t pt-3">{q.notes}</p>}
            </div>
          );
        })}
        {quotes.length===0 && (
          <div className="text-center py-12 bg-white rounded-xl">
            <FileSpreadsheet className="h-12 w-12 text-gray-300 mx-auto mb-3"/>
            <p className="text-gray-500">Aucun devis</p>
          </div>
        )}
      </div>

      <Modal isOpen={showModal} onClose={handleClose} title={editingId ? 'Modifier le devis' : 'Nouveau devis'}>
        <QuoteForm
          quote={editingQuote || undefined}
          clients={clients}
          projects={projects}
          onSave={handleSave}
          onCancel={handleClose}
        />
      </Modal>
    </div>
  );
}
