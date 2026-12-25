import SalFace from './SalFace';
import { ReactNode, useEffect, useState } from 'react';
import { Page } from '../types';
import { Home, Target, ChefHat, Clock, Settings, Pill, BarChart3 } from 'lucide-react';
import InstallHint from './InstallHint';
import UpdateBanner from './UpdateBanner';

interface LayoutProps {
  children: ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  profileName: string;
}

export default function Layout({ children, currentPage, setCurrentPage, profileName }: LayoutProps) {
  const [showRecipes] = useState(() => localStorage.getItem('sal-show-recipes') === 'true');

  const navItems: { page: Page; label: string; icon: typeof Home }[] = [
    { page: 'dashboard', label: 'Home', icon: Home },
    { page: 'meds', label: 'Meds', icon: Pill },
    { page: 'goals', label: 'Goals', icon: Target },
  ];

  if (showRecipes) {
    navItems.push({ page: 'recipes', label: 'Recipes', icon: ChefHat });
  }

  navItems.push(
    { page: 'history', label: 'History', icon: Clock },
    { page: 'stats', label: 'Stats', icon: BarChart3 },
    { page: 'settings', label: 'Settings', icon: Settings },
  );

  return (
    <div
      className="sal-app min-h-screen"
      style={{
        paddingTop: 'var(--sal-safe-top)',
        paddingLeft: 'var(--sal-safe-left)',
        paddingRight: 'var(--sal-safe-right)',
      }}
    >
      <div
        aria-hidden="true"
        className="sal-status-scrim fixed top-0 left-0 right-0 z-[70]"
        style={{ height: 'var(--sal-safe-top)' }}
      />
      <header className="sal-header sticky z-50" style={{ top: 'var(--sal-safe-top)' }}>
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SalFace size={38} />
            <h1 className="text-2xl font-semibold">Sal</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/90">
            <span>Hi, {profileName}!</span>
            <span className="text-lg">👋</span>
          </div>
        </div>
      </header>
      <UpdateBanner />
      <InstallHint />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-32">
        {children}
      </main>

      <nav style={{ paddingBottom: 'var(--sal-safe-bottom)' }} className="sal-nav fixed bottom-0 left-0 right-0 border-t border-amber-100 z-50">
        <div className="max-w-4xl mx-auto px-2 py-2 flex justify-around overflow-x-auto">
          {navItems.map(({ page, label, icon: Icon }) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 min-w-12 rounded-xl transition-all shrink-0 ${
                currentPage === page ? 'text-amber-600 bg-amber-50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon size={20} strokeWidth={currentPage === page ? 2.5 : 1.5} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
