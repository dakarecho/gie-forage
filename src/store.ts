import { create } from 'zustand';

export interface Project {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  budget: number;
  spent: number;
  depth: number;
  diameter: number;
  client: string;
  clientId?: string;
  description: string;
}

export interface Team {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  projects: string[];
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: 'available' | 'in_use' | 'maintenance' | 'damaged';
  acquisitionDate: string;
  acquisitionCost: number;
  currentLocation: string;
  projectId?: string;
}

export interface Expense {
  id: string;
  projectId: string;
  description: string;
  amount: number;
  category: 'labor' | 'equipment' | 'materials' | 'transport' | 'other';
  date: string;
}

export interface Client {
  id: string;
  name: string;
  company?: string;
  type: 'particulier' | 'entreprise' | 'ong' | 'institution';
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  ice?: string;
  ifu?: string;
  notes?: string;
  createdAt: string;
}

export interface QuoteItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Quote {
  id: string;
  number: string;
  clientId: string;
  projectId?: string;
  date: string;
  validUntil: string;
  items: QuoteItem[];
  taxRate: number;
  discount: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  notes?: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  number: string;
  clientId: string;
  projectId?: string;
  quoteId?: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  taxRate: number;
  discount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  paymentMethod?: 'cash' | 'bank' | 'mobile' | 'check' | 'other';
  paidAt?: string;
  notes?: string;
}

export interface AccountingEntry {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  reference?: string;
  projectId?: string;
  clientId?: string;
  invoiceId?: string;
  paymentMethod: 'cash' | 'bank' | 'mobile' | 'check' | 'other';
  validated: boolean;
}

interface Store {
  projects: Project[];
  teams: Team[];
  equipment: Equipment[];
  expenses: Expense[];
  clients: Client[];
  quotes: Quote[];
  invoices: Invoice[];
  accounting: AccountingEntry[];
  activeTab: string;
  
  // Project methods
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Team methods
  addTeam: (team: Omit<Team, 'id'>) => void;
  updateTeam: (id: string, team: Partial<Team>) => void;
  deleteTeam: (id: string) => void;
  
  // Equipment methods
  addEquipment: (equipment: Omit<Equipment, 'id'>) => void;
  updateEquipment: (id: string, equipment: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;
  
  // Expense methods
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;

  // Client methods
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;

  // Quote methods
  addQuote: (quote: Omit<Quote, 'id'>) => void;
  updateQuote: (id: string, quote: Partial<Quote>) => void;
  deleteQuote: (id: string) => void;

  // Invoice methods
  addInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  updateInvoice: (id: string, invoice: Partial<Invoice>) => void;
  deleteInvoice: (id: string) => void;

  // Accounting methods
  addAccountingEntry: (entry: Omit<AccountingEntry, 'id'>) => void;
  updateAccountingEntry: (id: string, entry: Partial<AccountingEntry>) => void;
  deleteAccountingEntry: (id: string) => void;
  
  // UI methods
  setActiveTab: (tab: string) => void;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useStore = create<Store>((set) => ({
  projects: [
    {
      id: '1',
      name: 'Forage Puits 1 - Cotonou',
      location: 'Cotonou, Benin',
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      status: 'completed',
      budget: 150000,
      spent: 145000,
      depth: 50,
      diameter: 6,
      client: 'Mairie de Cotonou',
      clientId: 'c1',
      description: 'Construction d\'un puits pour l\'alimentation en eau potable'
    },
    {
      id: '2',
      name: 'Forage Mini - Abomey',
      location: 'Abomey, Benin',
      startDate: '2024-02-01',
      endDate: '2024-05-01',
      status: 'in_progress',
      budget: 200000,
      spent: 85000,
      depth: 60,
      diameter: 8,
      client: 'Commune d\'Abomey',
      clientId: 'c2',
      description: 'Mini forage pour l\'irrigation agricole'
    }
  ],
  teams: [
    {
      id: '1',
      name: 'Jean Dupont',
      role: 'Chef de projet',
      email: 'jean.dupont@gie.bj',
      phone: '+229 95 00 00 00',
      projects: ['1', '2']
    },
    {
      id: '2',
      name: 'Marie Sow',
      role: 'Foreur',
      email: 'marie.sow@gie.bj',
      phone: '+229 97 00 00 00',
      projects: ['1', '2']
    }
  ],
  equipment: [
    {
      id: '1',
      name: 'Perceuse Hydraulique Pro',
      type: 'Perceuse',
      status: 'in_use',
      acquisitionDate: '2023-06-15',
      acquisitionCost: 5000000,
      currentLocation: 'Site Abomey',
      projectId: '2'
    },
    {
      id: '2',
      name: 'Générateur 50 kVA',
      type: 'Générateur',
      status: 'available',
      acquisitionDate: '2023-03-20',
      acquisitionCost: 3000000,
      currentLocation: 'Dépôt Central',
    }
  ],
  expenses: [
    {
      id: '1',
      projectId: '1',
      description: 'Carburant',
      amount: 15000,
      category: 'transport',
      date: '2024-01-20'
    },
    {
      id: '2',
      projectId: '1',
      description: 'Salaires équipe',
      amount: 50000,
      category: 'labor',
      date: '2024-02-01'
    }
  ],

  clients: [
    {
      id: 'c1',
      name: 'Mairie de Cotonou',
      company: 'Mairie de Cotonou',
      type: 'institution',
      email: 'contact@mairie-cotonou.bj',
      phone: '+229 21 30 00 00',
      address: 'Avenue Clozel, Cotonou',
      city: 'Cotonou',
      country: 'Bénin',
      ifu: '3201400145218',
      notes: 'Client institutionnel - paiement 45 jours',
      createdAt: '2023-12-01'
    },
    {
      id: 'c2',
      name: 'Commune d\'Abomey',
      company: 'Commune d\'Abomey',
      type: 'institution',
      email: 'info@commune-abomey.bj',
      phone: '+229 22 50 00 00',
      address: 'Hôtel de Ville, Abomey',
      city: 'Abomey',
      country: 'Bénin',
      ifu: '3201400256314',
      notes: 'Projet agricole - priorité haute',
      createdAt: '2023-12-15'
    },
    {
      id: 'c3',
      name: 'Koffi Agbodohoun',
      type: 'particulier',
      email: 'koffi.agro@gmail.com',
      phone: '+229 96 45 78 12',
      address: 'Quartier Zongo, Parakou',
      city: 'Parakou',
      country: 'Bénin',
      notes: 'Agriculteur - forage irrigation 40m',
      createdAt: '2024-01-10'
    },
    {
      id: 'c4',
      name: 'ONG Eau pour Tous',
      company: 'Eau pour Tous International',
      type: 'ong',
      email: 'benin@eaupourtous.org',
      phone: '+229 91 22 33 44',
      address: 'BP 542, Porto-Novo',
      city: 'Porto-Novo',
      country: 'Bénin',
      ice: '001852741000045',
      ifu: '5201400892342',
      notes: 'ONG - 3 projets annuels',
      createdAt: '2024-01-20'
    }
  ],

  quotes: [
    {
      id: 'q1',
      number: 'DEV-2024-001',
      clientId: 'c3',
      projectId: '2',
      date: '2024-01-12',
      validUntil: '2024-02-12',
      items: [
        { description: 'Forage 40m - diamètre 6"', quantity: 1, unitPrice: 120000 },
        { description: 'Tubage PVC', quantity: 40, unitPrice: 2500 },
        { description: 'Pompe immergée', quantity: 1, unitPrice: 85000 },
      ],
      taxRate: 18,
      discount: 5000,
      status: 'accepted',
      notes: 'Installation incluse'
    },
    {
      id: 'q2',
      number: 'DEV-2024-002',
      clientId: 'c4',
      date: '2024-02-05',
      validUntil: '2024-03-07',
      items: [
        { description: 'Forage villageois 60m', quantity: 1, unitPrice: 180000 },
        { description: 'Analyse eau laboratoire', quantity: 1, unitPrice: 25000 },
        { description: 'Château d\'eau 5m3', quantity: 1, unitPrice: 450000 },
      ],
      taxRate: 18,
      discount: 0,
      status: 'sent',
      notes: 'Projet ONG - exonération possible'
    }
  ],

  invoices: [
    {
      id: 'i1',
      number: 'FAC-2024-008',
      clientId: 'c1',
      projectId: '1',
      date: '2024-03-01',
      dueDate: '2024-04-15',
      items: [
        { description: 'Forage 50m complet', quantity: 1, unitPrice: 95000 },
        { description: 'Installation pompe', quantity: 1, unitPrice: 35000 },
        { description: 'Test de pompage', quantity: 1, unitPrice: 15000 },
      ],
      taxRate: 18,
      discount: 0,
      status: 'paid',
      paymentMethod: 'bank',
      paidAt: '2024-03-28',
      notes: 'Merci pour votre confiance'
    },
    {
      id: 'i2',
      number: 'FAC-2024-012',
      clientId: 'c2',
      projectId: '2',
      quoteId: 'q1',
      date: '2024-02-15',
      dueDate: '2024-03-30',
      items: [
        { description: 'Acompte forage 40%', quantity: 1, unitPrice: 80000 },
      ],
      taxRate: 18,
      discount: 0,
      status: 'sent',
      notes: 'Acompte - solde à la livraison'
    },
    {
      id: 'i3',
      number: 'FAC-2024-015',
      clientId: 'c3',
      date: '2024-02-20',
      dueDate: '2024-03-05',
      items: [
        { description: 'Étude hydrogéologique', quantity: 1, unitPrice: 45000 },
        { description: 'Déplacement équipe', quantity: 1, unitPrice: 15000 },
      ],
      taxRate: 18,
      discount: 0,
      status: 'overdue',
      notes: 'Relance envoyée'
    }
  ],

  accounting: [
    {
      id: 'a1',
      date: '2024-03-28',
      type: 'income',
      category: 'vente_service',
      description: 'Encaissement Facture FAC-2024-008 - Mairie Cotonou',
      amount: 171100,
      reference: 'FAC-2024-008',
      projectId: '1',
      clientId: 'c1',
      invoiceId: 'i1',
      paymentMethod: 'bank',
      validated: true
    },
    {
      id: 'a2',
      date: '2024-02-01',
      type: 'expense',
      category: 'salaires',
      description: 'Salaires équipe janvier',
      amount: 50000,
      reference: 'SAL-01-2024',
      projectId: '1',
      paymentMethod: 'bank',
      validated: true
    },
    {
      id: 'a3',
      date: '2024-02-10',
      type: 'expense',
      category: 'carburant',
      description: 'Gasoil chantier Abomey',
      amount: 35000,
      reference: 'CARB-023',
      projectId: '2',
      paymentMethod: 'cash',
      validated: true
    },
    {
      id: 'a4',
      date: '2024-02-18',
      type: 'expense',
      category: 'materiel',
      description: 'Achat tubage PVC 6"',
      amount: 78000,
      reference: 'ACH-125',
      paymentMethod: 'bank',
      validated: false
    },
    {
      id: 'a5',
      date: '2024-03-05',
      type: 'income',
      category: 'acompte',
      description: 'Acompte projet Abomey',
      amount: 60000,
      reference: 'ACC-004',
      projectId: '2',
      clientId: 'c2',
      paymentMethod: 'mobile',
      validated: true
    }
  ],

  activeTab: 'dashboard',

  addProject: (project) => set((state) => ({
    projects: [...state.projects, { ...project, id: generateId() }]
  })),

  updateProject: (id, project) => set((state) => ({
    projects: state.projects.map((p) => p.id === id ? { ...p, ...project } : p)
  })),

  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter((p) => p.id !== id)
  })),

  addTeam: (team) => set((state) => ({
    teams: [...state.teams, { ...team, id: generateId() }]
  })),

  updateTeam: (id, team) => set((state) => ({
    teams: state.teams.map((t) => t.id === id ? { ...t, ...team } : t)
  })),

  deleteTeam: (id) => set((state) => ({
    teams: state.teams.filter((t) => t.id !== id)
  })),

  addEquipment: (equipment) => set((state) => ({
    equipment: [...state.equipment, { ...equipment, id: generateId() }]
  })),

  updateEquipment: (id, equipment) => set((state) => ({
    equipment: state.equipment.map((e) => e.id === id ? { ...e, ...equipment } : e)
  })),

  deleteEquipment: (id) => set((state) => ({
    equipment: state.equipment.filter((e) => e.id !== id)
  })),

  addExpense: (expense) => set((state) => ({
    expenses: [...state.expenses, { ...expense, id: generateId() }]
  })),

  deleteExpense: (id) => set((state) => ({
    expenses: state.expenses.filter((e) => e.id !== id)
  })),

  addClient: (client) => set((state) => ({
    clients: [...state.clients, { ...client, id: generateId(), createdAt: new Date().toISOString().split('T')[0] }]
  })),

  updateClient: (id, client) => set((state) => ({
    clients: state.clients.map((c) => c.id === id ? { ...c, ...client } : c)
  })),

  deleteClient: (id) => set((state) => ({
    clients: state.clients.filter((c) => c.id !== id)
  })),

  addQuote: (quote) => set((state) => ({
    quotes: [...state.quotes, { ...quote, id: generateId() }]
  })),

  updateQuote: (id, quote) => set((state) => ({
    quotes: state.quotes.map((q) => q.id === id ? { ...q, ...quote } : q)
  })),

  deleteQuote: (id) => set((state) => ({
    quotes: state.quotes.filter((q) => q.id !== id)
  })),

  addInvoice: (invoice) => set((state) => ({
    invoices: [...state.invoices, { ...invoice, id: generateId() }]
  })),

  updateInvoice: (id, invoice) => set((state) => ({
    invoices: state.invoices.map((i) => i.id === id ? { ...i, ...invoice } : i)
  })),

  deleteInvoice: (id) => set((state) => ({
    invoices: state.invoices.filter((i) => i.id !== id)
  })),

  addAccountingEntry: (entry) => set((state) => ({
    accounting: [...state.accounting, { ...entry, id: generateId() }]
  })),

  updateAccountingEntry: (id, entry) => set((state) => ({
    accounting: state.accounting.map((a) => a.id === id ? { ...a, ...entry } : a)
  })),

  deleteAccountingEntry: (id) => set((state) => ({
    accounting: state.accounting.filter((a) => a.id !== id)
  })),

  setActiveTab: (tab) => set(() => ({ activeTab: tab }))
}));
