import React from 'react';
import { RouteId } from '../types';

interface BottomNavProps {
  currentRoute: RouteId;
  unreadMessages: number;
  onNavigate: (route: RouteId) => void;
}

const TAB_ROUTES: RouteId[] = ['inicio', 'explorar', 'mensagens', 'perfil'];

export const BottomNav: React.FC<BottomNavProps> = ({
  currentRoute,
  unreadMessages,
  onNavigate,
}) => {
  if (!TAB_ROUTES.includes(currentRoute)) {
    return null;
  }

  return (
    <nav
      aria-label="Navegação principal"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(19,27,46,0.06)]"
    >
      <div className="flex justify-around items-center h-16 px-1 max-w-lg mx-auto relative">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          aria-current={currentRoute === 'inicio' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] h-12 active:scale-95 transition-all ${
            currentRoute === 'inicio'
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              currentRoute === 'inicio' ? 'material-symbols-filled' : ''
            }`}
          >
            pets
          </span>
          <span className="text-[11px] font-bold">Início</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('explorar')}
          aria-current={currentRoute === 'explorar' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] h-12 active:scale-95 transition-all ${
            currentRoute === 'explorar'
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              currentRoute === 'explorar' ? 'material-symbols-filled' : ''
            }`}
          >
            explore
          </span>
          <span className="text-[11px] font-bold">Explorar</span>
        </button>

        <div className="relative flex items-center justify-center px-1">
          <button
            type="button"
            aria-label="Anunciar Pet Perdido ou Encontrado"
            onClick={() => onNavigate('anunciar-pet')}
            className="flex items-center justify-center w-12 h-12 -mt-5 rounded-full bg-secondary-container text-surface-container-lowest shadow-[0_8px_20px_-2px_rgba(253,118,26,0.45)] active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-[28px]">add</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('mensagens')}
          aria-current={currentRoute === 'mensagens' ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] h-12 active:scale-95 transition-all ${
            currentRoute === 'mensagens'
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <div className="relative">
            <span
              className={`material-symbols-outlined text-[24px] ${
                currentRoute === 'mensagens' ? 'material-symbols-filled' : ''
              }`}
            >
              chat_bubble
            </span>
            {unreadMessages > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-secondary-container text-on-secondary text-[10px] font-bold flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold">Mensagens</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('perfil')}
          aria-current={currentRoute === 'perfil' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 min-w-[56px] h-12 active:scale-95 transition-all ${
            currentRoute === 'perfil'
              ? 'text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[24px] ${
              currentRoute === 'perfil' ? 'material-symbols-filled' : ''
            }`}
          >
            account_circle
          </span>
          <span className="text-[11px] font-bold">Perfil</span>
        </button>
      </div>
    </nav>
  );
};
