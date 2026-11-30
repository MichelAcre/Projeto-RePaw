import React from 'react';
import { REPAW_LOGO_URL, USER_AVATAR_HEADER } from '../data/mockData';
import { RouteId } from '../types';
import { SafeImage } from './SafeImage';

interface TopBarProps {
  currentRoute: RouteId;
  neighborhood: string;
  unreadNotifications: number;
  unreadMessages: number;
  onNavigate: (route: RouteId) => void;
  onBack: () => void;
  onOpenRegionModal: () => void;
  onOpenNotifications: () => void;
}

const STACK_TITLES: Partial<Record<RouteId, string>> = {
  'pet-detalhes': 'Detalhes Do Pet',
  'anunciar-pet': 'Anunciar Pet',
  conversa: 'Conversa',
  'meus-anuncios': 'Meus Anúncios',
  privacidade: 'Central De Privacidade',
  compromisso: 'Compromisso Animal',
  'como-nos-mantemos': 'Como Nos Mantemos',
  moderacao: 'Painel De Moderação',
};

export const TopBar: React.FC<TopBarProps> = ({
  currentRoute,
  neighborhood,
  unreadNotifications,
  unreadMessages,
  onNavigate,
  onBack,
  onOpenRegionModal,
  onOpenNotifications,
}) => {
  const isStack = currentRoute in STACK_TITLES;
  const stackTitle = STACK_TITLES[currentRoute];
  const isShieldHeader =
    currentRoute === 'privacidade' ||
    currentRoute === 'compromisso' ||
    currentRoute === 'como-nos-mantemos' ||
    currentRoute === 'moderacao';
  const isTabBrandVariant =
    currentRoute === 'mensagens' || currentRoute === 'perfil';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_2px_12px_rgba(19,27,46,0.04)] pt-safe">
      {/* Desktop Top Navigation (md and above) */}
      <div className="hidden md:flex h-16 max-w-6xl mx-auto px-6 items-center justify-between gap-8">
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="flex items-center gap-2.5 cursor-pointer active:scale-95 transition-transform"
          >
            <SafeImage
              src={REPAW_LOGO_URL}
              alt="Logo RePaw"
              className="h-8 w-auto object-contain"
              fallbackIcon="pets"
            />
          </button>
          <button
            type="button"
            onClick={onOpenRegionModal}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-surface-container-low transition-colors text-left"
          >
            <span className="material-symbols-outlined text-secondary-container text-[17px]">
              location_on
            </span>
            <span className="text-[12px] font-semibold text-on-surface max-w-[160px] truncate">
              {neighborhood}
            </span>
            <span className="material-symbols-outlined text-outline text-[15px]">
              keyboard_arrow_down
            </span>
          </button>
        </div>

        <nav className="flex items-center gap-6 text-[14px] font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'inicio'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Início
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explorar')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'explorar'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Explorar Mapa
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mensagens')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors flex items-center gap-1.5 ${
              currentRoute === 'mensagens' || currentRoute === 'conversa'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Mensagens</span>
            {unreadMessages > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary text-[10px] font-bold leading-none">
                {unreadMessages}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('perfil')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'perfil' ||
              currentRoute === 'meus-anuncios' ||
              currentRoute === 'privacidade' ||
              currentRoute === 'compromisso' ||
              currentRoute === 'como-nos-mantemos' ||
              currentRoute === 'moderacao'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Meu Perfil
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('anunciar-pet')}
            className="h-10 px-4 rounded-full bg-secondary-container hover:brightness-105 text-on-secondary text-[13px] font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Anunciar Pet</span>
          </button>
          <button
            type="button"
            aria-label="Notificações"
            onClick={onOpenNotifications}
            className="relative w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[22px]">
              notifications
            </span>
            {unreadNotifications > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary-container ring-2 ring-surface" />
            )}
          </button>
          <button
            type="button"
            aria-label="Perfil do usuário"
            onClick={() => onNavigate('perfil')}
            className="w-10 h-10 flex items-center justify-center rounded-full active:scale-95 transition-transform"
          >
            <div className="relative">
              <SafeImage
                src={USER_AVATAR_HEADER}
                alt="Ana Clara Martins"
                className="w-8 h-8 rounded-full object-cover"
                fallbackIcon="person"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-tertiary-container rounded-full ring-2 ring-surface" />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Top Header (< md) */}
      <div className="flex md:hidden h-16 px-4 items-center justify-between gap-2">
        {isStack ? (
          <>
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                aria-label="Voltar"
                onClick={onBack}
                className="w-11 h-11 -ml-2 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container active:scale-95 transition-all shrink-0"
              >
                <span className="material-symbols-outlined text-[22px]">
                  {currentRoute === 'pet-detalhes' || currentRoute === 'anunciar-pet'
                    ? 'arrow_back_ios_new'
                    : currentRoute === 'conversa' || currentRoute === 'meus-anuncios'
                    ? 'chevron_left'
                    : 'arrow_back'}
                </span>
              </button>
              {!isShieldHeader && (
                <h1 className="text-[18px] font-semibold text-on-surface tracking-tight truncate">
                  {stackTitle}
                </h1>
              )}
            </div>
            {isShieldHeader && (
              <h1 className="text-[18px] font-semibold text-on-surface truncate text-center flex-1 px-1">
                {stackTitle}
              </h1>
            )}
            <div className="flex items-center gap-1 shrink-0">
              {isShieldHeader && (
                <button
                  type="button"
                  aria-label="Segurança e Diretrizes"
                  onClick={() => onNavigate('compromisso')}
                  className="w-11 h-11 rounded-full flex items-center justify-center text-primary-container hover:bg-primary-fixed/30 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[22px]">
                    verified_user
                  </span>
                </button>
              )}
              <button
                type="button"
                aria-label="Perfil"
                onClick={() => onNavigate('perfil')}
                className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden"
              >
                <SafeImage
                  src={USER_AVATAR_HEADER}
                  alt="Ana Clara"
                  className="w-8 h-8 rounded-full object-cover"
                  fallbackIcon="person"
                />
              </button>
            </div>
          </>
        ) : isTabBrandVariant ? (
          <>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  pets
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[18px] font-semibold tracking-tight text-on-surface leading-none">
                  RePaw
                </span>
                <span className="text-[11px] font-bold text-on-surface-variant leading-tight">
                  {currentRoute === 'mensagens' ? 'Mensagens' : 'Perfil'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Notificações"
                onClick={onOpenNotifications}
                className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors relative"
              >
                <span className="material-symbols-outlined text-[24px]">
                  notifications
                </span>
                {unreadNotifications > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container ring-2 ring-surface" />
                )}
              </button>
              <button
                type="button"
                aria-label="Perfil"
                onClick={() => onNavigate('perfil')}
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-1 overflow-hidden"
              >
                <SafeImage
                  src={USER_AVATAR_HEADER}
                  alt="Ana Clara"
                  className="w-8 h-8 rounded-full object-cover"
                  fallbackIcon="person"
                />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 min-w-0">
              <SafeImage
                src={REPAW_LOGO_URL}
                alt="Logo RePaw"
                className="h-8 w-auto object-contain shrink-0"
                fallbackIcon="pets"
              />
              <button
                type="button"
                onClick={onOpenRegionModal}
                className="flex flex-col text-left justify-center min-w-0 max-w-[165px] h-11 px-1 rounded-lg active:scale-95 transition-transform"
              >
                <span className="text-[11px] font-bold text-outline flex items-center gap-0.5 truncate">
                  Região atual
                </span>
                <div className="flex items-center gap-0.5 min-w-0">
                  <span className="material-symbols-outlined text-secondary-container text-[16px] shrink-0">
                    location_on
                  </span>
                  <span className="text-[12px] font-semibold text-on-surface truncate">
                    {neighborhood}
                  </span>
                  <span className="material-symbols-outlined text-outline text-[14px] shrink-0">
                    keyboard_arrow_down
                  </span>
                </div>
              </button>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Notificações"
                onClick={onOpenNotifications}
                className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[22px]">
                  notifications
                </span>
                {unreadNotifications > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container" />
                )}
              </button>
              <button
                type="button"
                aria-label="Perfil do usuário"
                onClick={() => onNavigate('perfil')}
                className="w-11 h-11 flex items-center justify-center rounded-full active:scale-95 transition-transform pl-1"
              >
                <div className="relative">
                  <SafeImage
                    src={USER_AVATAR_HEADER}
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                    fallbackIcon="person"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-tertiary-container rounded-full ring-2 ring-surface" />
                </div>
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
};
