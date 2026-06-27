import { useState } from 'react';
import { Quote, Client, Project, QuoteItem } from '../store';
import { Plus, Trash2 } from 'lucide-react';

interface QuoteFormProps {
  quote?: Quote;
  clients: Client[];
  projects: Project[];
  onSave: (data: Omit<Quote, 'id'>) => void;
  onCancel: () => void;
}

export function QuoteForm({ quote, clients, projects, onSave, onCancel }: QuoteFormProps) {
  const [formData, setFormData] = useState<Omit<Quote, 'id'>>(
    quote || {
      number: `DEV-${new Date().getFullYear()}-${String(Math.floor(Math.random()*900)+100).padStart(3,'0')}`,
      clientId: clients[0]?.id || '',
      projectId: undefined,
      date: new Date().toISOString().split('T')[0],
      validUntil: new Date(Date.now()+30*86400000).toISOString().split('T')[0],
      items: [{ description: '', quantity: 1, unitPrice: 0 }],
      taxRate: 18,
      discount: 0,
      status: 'draft' as const,
      notes: ''
    }
  );

  const updateField = (field: keyof Omit<Quote,'id'|'items'>, value:any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateItem = (idx:number, field: keyof QuoteItem, value:any) => {
    const newItems = [...formData.items];
    newItems[idx] = { ...newItems[idx], [field]: field==='description' ? value : parseFloat(value)||0 };
    setFormData(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    setFormData(prev => ({ ...prev, items: [...prev.items, { description: '', quantity: 1, unitPrice: 0 }] }));
  };

  const removeItem = (idx:number) => {
    setFormData(prev => ({ ...prev, items: prev.items.filter((_,i)=>i!==idx) }));
  };

  const subtotal = formData.items.reduce((s,i)=> s + i.quantity * i.unitPrice, 0);
  const taxable = Math.max(subtotal - formData.discount, 0);
  const tax = taxable * (formData.taxRate/100);
  const total = taxable + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientId) { alert('Sélectionnez un client'); return; }
    if (formData.items.some(it=>!it.description.trim())) { alert('Remplissez toutes les descriptions'); return; }
    onSave({ ...formData, projectId: formData.projectId || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">N° Devis</label>
          <input type="text" value={formData.number} onChange={e=>updateField('number', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input type="date" value={formData.date} onChange={e=>updateField('date', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Valide jusqu'au</label>
          <input type="date" value={formData.validUntil} onChange={e=>updateField('validUntil', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Client *</label>
          <select value={formData.clientId} onChange={e=>updateField('clientId', e.target.value)} required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">-- Choisir --</option>
            {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Projet (optionnel)</label>
          <select value={formData.projectId||''} onChange={e=>updateField('projectId', e.target.value||undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">-- Aucun --</option>
            {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
          <select value={formData.status} onChange={e=>updateField('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="draft">Brouillon</option>
            <option value="sent">Envoyé</option>
            <option value="accepted">Accepté</option>
            <option value="rejected">Refusé</option>
            <option value="expired">Expiré</option>
          </select>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-semibold text-gray-800">Lignes du devis</label>
          <button type="button" onClick={addItem} className="text-sm flex items-center gap-1 text-blue-600 hover:text-blue-800">
            <Plus className="h-4 w-4" /> Ajouter ligne
          </button>
        </div>
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {formData.items.map((item, idx)=>(
            <div key={idx} className="grid grid-cols-12 gap-2 items-end bg-gray-50 p-3 rounded-lg">
              <div className="col-span-12 md:col-span-6">
                <input
                  type="text"
                  placeholder="Description de la prestation"
                  value={item.description}
                  onChange={e=>updateItem(idx,'description',e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="col-span-4 md:col-span-2">
                <label className="text-xs text-gray-500">Qté</label>
                <input type="number" min="0" step="0.1"
                  value={item.quantity}
                  onChange={e=>updateItem(idx,'quantity',e.target.value)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm outline-none"
                />
              </div>
              <div className="col-span-6 md:col-span-3">
                <label className="text-xs text-gray-500">P.U. FCFA</label>
                <input type="number" min="0" step="100"
                  value={item.unitPrice}
                  onChange={e=>updateItem(idx,'unitPrice',e.target.value)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm outline-none"
                />
              </div>
              <div className="col-span-2 md:col-span-1 text-right">
                <button type="button" onClick={()=>removeItem(idx)} disabled={formData.items.length===1}
                  className="p-2 text-red-500 hover:bg-red-50 rounded disabled:opacity-30">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="col-span-12 text-right text-xs text-gray-600">
                Total ligne: <span className="font-semibold">{(item.quantity*item.unitPrice).toLocaleString()} FCFA</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">TVA (%)</label>
          <input type="number" min="0" max="30" value={formData.taxRate}
            onChange={e=>updateField('taxRate', parseFloat(e.target.value)||0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Remise (FCFA)</label>
          <input type="number" min="0" value={formData.discount}
            onChange={e=>updateField('discount', parseFloat(e.target.value)||0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"
          />
        </div>
        <div className="bg-blue-50 rounded-lg px-4 py-3">
          <div className="text-xs text-gray-600">Sous-total: {subtotal.toLocaleString()} FCFA</div>
          <div className="text-xs text-gray-600">TVA: {Math.round(tax).toLocaleString()} FCFA</div>
          <div className="text-lg font-bold text-blue-700">Total: {Math.round(total).toLocaleString()} FCFA</div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea value={formData.notes||''} onChange={e=>updateField('notes', e.target.value)} rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none"
          placeholder="Conditions, validité, modalités..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Annuler</button>
        <button type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Enregistrer</button>
      </div>
    </form>
  );
}
