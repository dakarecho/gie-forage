import { useState } from 'react';
import { Invoice, Client, Project, Quote, InvoiceItem } from '../store';
import { Plus, Trash2 } from 'lucide-react';

interface InvoiceFormProps {
  invoice?: Invoice;
  clients: Client[];
  projects: Project[];
  quotes: Quote[];
  onSave: (data: Omit<Invoice, 'id'>) => void;
  onCancel: () => void;
}

export function InvoiceForm({ invoice, clients, projects, quotes, onSave, onCancel }: InvoiceFormProps) {
  const [formData, setFormData] = useState<Omit<Invoice, 'id'>>(
    invoice || {
      number: `FAC-${new Date().getFullYear()}-${String(Math.floor(Math.random()*900)+100).padStart(3,'0')}`,
      clientId: clients[0]?.id || '',
      projectId: undefined,
      quoteId: undefined,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now()+15*86400000).toISOString().split('T')[0],
      items: [{ description: '', quantity: 1, unitPrice: 0 }],
      taxRate: 18,
      discount: 0,
      status: 'draft' as const,
      paymentMethod: undefined,
      paidAt: undefined,
      notes: ''
    }
  );

  const updateField = (field: keyof Omit<Invoice,'id'|'items'>, value:any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateItem = (idx:number, field: keyof InvoiceItem, value:any) => {
    const newItems = [...formData.items];
    newItems[idx] = { ...newItems[idx], [field]: field==='description' ? value : parseFloat(value)||0 };
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => setFormData(prev => ({ ...prev, items: [...prev.items, { description:'', quantity:1, unitPrice:0 }] }));
  const removeItem = (idx:number) => setFormData(prev => ({ ...prev, items: prev.items.filter((_,i)=>i!==idx) }));

  const loadFromQuote = (quoteId: string) => {
    const q = quotes.find(x=>x.id===quoteId);
    if(!q) return;
    setFormData(prev => ({
      ...prev,
      quoteId: q.id,
      clientId: q.clientId,
      projectId: q.projectId,
      items: q.items.map(it => ({ ...it })),
      taxRate: q.taxRate,
      discount: q.discount,
      notes: q.notes
    }));
  };

  const subtotal = formData.items.reduce((s,i)=> s + i.quantity * i.unitPrice, 0);
  const taxable = Math.max(subtotal - formData.discount, 0);
  const tax = taxable * (formData.taxRate/100);
  const total = taxable + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.clientId){ alert('Choisissez un client'); return; }
    onSave({ ...formData, projectId: formData.projectId || undefined, quoteId: formData.quoteId || undefined, paidAt: formData.paidAt || undefined, paymentMethod: formData.paymentMethod || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">N° Facture</label>
          <input type="text" value={formData.number} onChange={e=>updateField('number', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date facture</label>
          <input type="date" value={formData.date} onChange={e=>updateField('date', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Échéance</label>
          <input type="date" value={formData.dueDate} onChange={e=>updateField('dueDate', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"/>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
          <select value={formData.clientId} onChange={e=>updateField('clientId', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none">
            <option value="">-- Choisir --</option>
            {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Projet</label>
          <select value={formData.projectId||''} onChange={e=>updateField('projectId', e.target.value||undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none">
            <option value="">-- Aucun --</option>
            {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select value={formData.status} onChange={e=>updateField('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none">
            <option value="draft">Brouillon</option>
            <option value="sent">Envoyée</option>
            <option value="paid">Payée</option>
            <option value="overdue">En retard</option>
            <option value="cancelled">Annulée</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Importer depuis un devis</label>
          <select value={formData.quoteId||''} onChange={e=> e.target.value && loadFromQuote(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none">
            <option value="">-- Choisir un devis --</option>
            {quotes.filter(q=>q.status==='accepted' || q.status==='sent').map(q=>
              <option key={q.id} value={q.id}>{q.number} - {clients.find(c=>c.id===q.clientId)?.name}</option>
            )}
          </select>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-800">Lignes de facturation</span>
          <button type="button" onClick={addItem} className="text-sm text-blue-600 flex items-center gap-1">
            <Plus className="h-4 w-4"/> Ajouter
          </button>
        </div>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {formData.items.map((it, idx)=>(
            <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-gray-50 p-3 rounded-lg">
              <input className="col-span-12 md:col-span-6 px-3 py-2 border rounded text-sm" placeholder="Description"
                value={it.description} onChange={e=>updateItem(idx,'description',e.target.value)} required />
              <input type="number" min="0" step="0.1" className="col-span-4 md:col-span-2 px-2 py-2 border rounded text-sm"
                value={it.quantity} onChange={e=>updateItem(idx,'quantity',e.target.value)} />
              <input type="number" min="0" step="100" className="col-span-6 md:col-span-3 px-2 py-2 border rounded text-sm"
                value={it.unitPrice} onChange={e=>updateItem(idx,'unitPrice',e.target.value)} />
              <button type="button" onClick={()=>removeItem(idx)} disabled={formData.items.length===1}
                className="col-span-2 md:col-span-1 p-2 text-red-500 disabled:opacity-30"><Trash2 className="h-4 w-4"/></button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm text-gray-700 mb-1">TVA %</label>
          <input type="number" value={formData.taxRate} onChange={e=>updateField('taxRate', parseFloat(e.target.value)||0)}
            className="w-full px-3 py-2 border rounded outline-none"/>
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">Remise FCFA</label>
          <input type="number" value={formData.discount} onChange={e=>updateField('discount', parseFloat(e.target.value)||0)}
            className="w-full px-3 py-2 border rounded outline-none"/>
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">Mode paiement</label>
          <select value={formData.paymentMethod||''} onChange={e=>updateField('paymentMethod', e.target.value||undefined)}
            className="w-full px-3 py-2 border rounded outline-none text-sm">
            <option value="">—</option>
            <option value="cash">Espèces</option>
            <option value="bank">Virement</option>
            <option value="mobile">Mobile Money</option>
            <option value="check">Chèque</option>
            <option value="other">Autre</option>
          </select>
        </div>
        <div className="bg-blue-50 rounded-lg p-3 text-sm">
          <div>Sous-total: {subtotal.toLocaleString()}</div>
          <div>TVA: {Math.round(tax).toLocaleString()}</div>
          <div className="font-bold text-blue-700">Total: {Math.round(total).toLocaleString()} FCFA</div>
        </div>
      </div>

      {formData.status==='paid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Date de paiement</label>
            <input type="date" value={formData.paidAt||''} onChange={e=>updateField('paidAt', e.target.value||undefined)}
              className="w-full px-3 py-2 border rounded outline-none"/>
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm text-gray-700 mb-1">Notes</label>
        <textarea value={formData.notes||''} onChange={e=>updateField('notes', e.target.value)} rows={2}
          className="w-full px-3 py-2 border rounded outline-none"/>
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 border rounded text-gray-700">Annuler</button>
        <button type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Enregistrer</button>
      </div>
    </form>
  );
}
