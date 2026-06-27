import { useState, useMemo } from 'react';
import { useStore, AccountingEntry } from '../store';
import { Plus, TrendingUp, TrendingDown, CheckCircle, Clock, Filter } from 'lucide-react';
import { Modal } from './Modal';

export function AccountingTab() {
  const { accounting, clients, projects, addAccountingEntry, updateAccountingEntry, deleteAccountingEntry } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [typeFilter, setTypeFilter] = useState<'all'|'income'|'expense'>('all');
  const [editing, setEditing] = useState<AccountingEntry | null>(null);

  const [form, setForm] = useState<Omit<AccountingEntry,'id'>>({
    date: new Date().toISOString().split('T')[0],
    type: 'expense',
    category: 'materiel',
    description: '',
    amount: 0,
    reference: '',
    paymentMethod: 'bank',
    validated: false
  });

  const filtered = useMemo(()=>{
    return accounting
      .filter(a => typeFilter==='all' || a.type===typeFilter)
      .sort((a,b)=> new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [accounting, typeFilter]);

  const stats = useMemo(()=>{
    const income = accounting.filter(a=>a.type==='income').reduce((s,a)=>s+a.amount,0);
    const expense = accounting.filter(a=>a.type==='expense').reduce((s,a)=>s+a.amount,0);
    const validated = accounting.filter(a=>a.validated).length;
    const pending = accounting.filter(a=>!a.validated).length;
    return { income, expense, balance: income-expense, validated, pending };
  }, [accounting]);

  const openNew = () => {
    setEditing(null);
    setForm({
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
      category: 'materiel',
      description: '',
      amount: 0,
      reference: '',
      paymentMethod: 'bank',
      validated: false
    });
    setShowModal(true);
  };

  const openEdit = (entry: AccountingEntry) => {
    setEditing(entry);
    setForm({ ...entry });
    // remove id for form state typing, but we kept full object - TS will coerce
    setShowModal(true);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateAccountingEntry(editing.id, form);
    } else {
      addAccountingEntry(form);
    }
    setShowModal(false);
  };

  const toggleValidate = (entry: AccountingEntry) => {
    updateAccountingEntry(entry.id, { validated: !entry.validated });
  };

  const getClientName = (id?: string) => id ? clients.find(c=>c.id===id)?.name : '';
  const getProjectName = (id?: string) => id ? projects.find(p=>p.id===id)?.name : '';

  const categoriesIncome = ['vente_service','acompte','subvention','autre_revenu'];
  const categoriesExpense = ['salaires','carburant','materiel','maintenance','loyer','transport','frais_bancaires','impots','autre'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Comptabilité</h2>
          <p className="text-gray-600 mt-1">Journal des recettes et dépenses</p>
        </div>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Plus className="h-5 w-5" /> Nouvelle écriture
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">Recettes</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.income.toLocaleString()}</p>
              <p className="text-xs text-gray-500">FCFA</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-5 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wide">Dépenses</p>
              <p className="text-2xl font-bold text-red-600 mt-1">{stats.expense.toLocaleString()}</p>
              <p className="text-xs text-gray-500">FCFA</p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-400" />
          </div>
        </div>
        <div className={`bg-white rounded-lg shadow p-5 border-l-4 ${stats.balance>=0?'border-blue-500':'border-amber-500'}`}>
          <p className="text-xs text-gray-600 uppercase tracking-wide">Solde</p>
          <p className={`text-2xl font-bold mt-1 ${stats.balance>=0?'text-blue-600':'text-amber-600'}`}>
            {stats.balance.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500">FCFA</p>
        </div>
        <div className="bg-white rounded-lg shadow p-5">
          <p className="text-xs text-gray-600 uppercase tracking-wide">Validation</p>
          <p className="text-lg font-bold mt-1 text-gray-900">{stats.validated} <span className="text-sm text-gray-500">/ {stats.validated+stats.pending}</span></p>
          <p className="text-xs text-amber-600">{stats.pending} en attente</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-4 flex flex-wrap gap-3 items-center">
        <Filter className="h-4 w-4 text-gray-500" />
        <button onClick={()=>setTypeFilter('all')}
          className={`px-3 py-1.5 rounded-full text-sm ${typeFilter==='all'?'bg-blue-600 text-white':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Tout</button>
        <button onClick={()=>setTypeFilter('income')}
          className={`px-3 py-1.5 rounded-full text-sm ${typeFilter==='income'?'bg-green-600 text-white':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Recettes</button>
        <button onClick={()=>setTypeFilter('expense')}
          className={`px-3 py-1.5 rounded-full text-sm ${typeFilter==='expense'?'bg-red-600 text-white':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Dépenses</button>
        <div className="ml-auto text-sm text-gray-600">{filtered.length} écriture(s)</div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Date</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Type</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Description</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Catégorie</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">Réf.</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700">Montant</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-700">État</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(entry=>{
                const isIncome = entry.type==='income';
                return (
                  <tr key={entry.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-700">{new Date(entry.date).toLocaleDateString('fr-FR')}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${isIncome ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {isIncome ? 'Recette' : 'Dépense'}
                      </span>
                    </td>
                    <td className="px-4 py-3 max-w-xs">
                      <div className="font-medium text-gray-900 truncate">{entry.description}</div>
                      <div className="text-xs text-gray-500">
                        {[getClientName(entry.clientId), getProjectName(entry.projectId)].filter(Boolean).join(' • ')}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 capitalize">{entry.category.replace('_',' ')}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{entry.reference||'—'}</td>
                    <td className={`px-4 py-3 text-right font-semibold ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
                      {isIncome ? '+' : '-'}{entry.amount.toLocaleString()} FCFA
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={()=>toggleValidate(entry)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${entry.validated ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                        {entry.validated ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        {entry.validated ? 'Validé' : 'Attente'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={()=>openEdit(entry)} className="text-blue-600 hover:underline text-xs mr-3">Modifier</button>
                      <button onClick={()=>deleteAccountingEntry(entry.id)} className="text-red-600 hover:underline text-xs">Suppr.</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length===0 && (
            <div className="text-center py-12 text-gray-500">Aucune écriture</div>
          )}
        </div>
      </div>

      <Modal isOpen={showModal} onClose={()=>setShowModal(false)} title={editing ? 'Modifier écriture' : 'Nouvelle écriture comptable'}>
        <form onSubmit={save} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
              <input type="date" value={form.date} onChange={e=>setForm(f=>({...f, date:e.target.value}))} required
                className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
              <select value={form.type} onChange={e=>setForm(f=>({...f, type: e.target.value as any}))}
                className="w-full px-3 py-2 border rounded-lg outline-none">
                <option value="income">Recette</option>
                <option value="expense">Dépense</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Montant (FCFA) *</label>
              <input type="number" min="0" step="100" value={form.amount}
                onChange={e=>setForm(f=>({...f, amount: parseFloat(e.target.value)||0}))} required
                className="w-full px-3 py-2 border rounded-lg outline-none"/>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <input type="text" value={form.description}
                onChange={e=>setForm(f=>({...f, description:e.target.value}))} required
                className="w-full px-3 py-2 border rounded-lg outline-none" placeholder="Libellé de l'écriture"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
              <select value={form.category} onChange={e=>setForm(f=>({...f, category:e.target.value}))}
                className="w-full px-3 py-2 border rounded-lg outline-none">
                {(form.type==='income' ? categoriesIncome : categoriesExpense).map(c=>
                  <option key={c} value={c}>{c.replace('_',' ')}</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Référence</label>
              <input type="text" value={form.reference||''} onChange={e=>setForm(f=>({...f, reference:e.target.value}))}
                className="w-full px-3 py-2 border rounded-lg outline-none" placeholder="N° pièce"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mode paiement</label>
              <select value={form.paymentMethod} onChange={e=>setForm(f=>({...f, paymentMethod: e.target.value as any}))}
                className="w-full px-3 py-2 border rounded-lg outline-none">
                <option value="cash">Espèces</option>
                <option value="bank">Virement</option>
                <option value="mobile">Mobile Money</option>
                <option value="check">Chèque</option>
                <option value="other">Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Projet</label>
              <select value={form.projectId||''} onChange={e=>setForm(f=>({...f, projectId: e.target.value||undefined}))}
                className="w-full px-3 py-2 border rounded-lg outline-none">
                <option value="">— Aucun —</option>
                {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
              <select value={form.clientId||''} onChange={e=>setForm(f=>({...f, clientId: e.target.value||undefined}))}
                className="w-full px-3 py-2 border rounded-lg outline-none">
                <option value="">— Aucun —</option>
                {clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="md:col-span-3 flex items-center gap-2">
              <input type="checkbox" id="validated" checked={form.validated}
                onChange={e=>setForm(f=>({...f, validated: e.target.checked}))}
                className="w-4 h-4 text-blue-600 rounded"/>
              <label htmlFor="validated" className="text-sm text-gray-700">Écriture validée</label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={()=>setShowModal(false)}
              className="px-4 py-2 border rounded-lg text-gray-700">Annuler</button>
            <button type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Enregistrer</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
