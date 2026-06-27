import { Droplet } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-400 p-2 rounded-lg">
            <Droplet className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Gestion GIE</h1>
            <p className="text-blue-100">Système de gestion des mini forages</p>
          </div>
        </div>
      </div>
    </header>
  );
}
