import React, { useState } from 'react';
import { Pet, RouteId, UserProfile } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ProfileScreenProps {
  user: UserProfile;
  pets: Pet[];
  favorites: string[];
  unreadNotifications: number;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onNavigate: (route: RouteId) => void;
  onOpenAiMatch: () => void;
  onOpenNotifications: () => void;
  onSelectPet: (petId: string) => void;
  onShowToast: (msg: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  pets,
  favorites,
  unreadNotifications,
  onUpdateUser,
  onNavigate,
  onOpenAiMatch,
  onOpenNotifications,
  onSelectPet,
  onShowToast,
}) => {
  const [editOpen, setEditOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [draftEmail, setDraftEmail] = useState(user.email);

  const myPets = pets.filter((p) => p.isMine);
  const activeListingsCount = myPets.filter(
    (p) => p.status !== 'reunited'
  ).length;
  const reunitedCount = myPets.filter((p) => p.status === 'reunited').length;
  const favPets = pets.filter((p) => favorites.includes(p.id));

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      name: draftName.trim() || user.name,
      email: draftEmail.trim() || user.email,
    });
    setEditOpen(false);
    onShowToast('Perfil atualizado com sucesso!');
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 md:px-6 pb-10">
      {/* Profile Hero Header */}
      <div className="flex flex-col items-center text-center mt-4 mb-6 relative">
        <div className="relative mb-2">
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-md bg-surface-container">
            <SafeImage
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
              fallbackIcon="person"
            />
          </div>
          <div className="absolute bottom-0 right-0 bg-primary-container text-on-primary w-7 h-7 rounded-full flex items-center justify-center shadow-md">
            <span className="material-symbols-outlined text-[16px] material-symbols-filled">
              verified
            </span>
          </div>
        </div>
        <h2 className="text-[24px] font-bold text-on-surface mb-0.5">
          {user.name}
        </h2>
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary text-[11px] font-bold mb-1.5 shadow-sm">
          <span className="material-symbols-outlined text-[14px] material-symbols-filled">
            check_circle
          </span>
          <span>Tutor Verificado</span>
        </div>
        <p className="text-[12px] text-on-surface-variant mb-1">{user.email}</p>
        <p className="text-[11px] font-bold text-outline mb-4">
          Membro desde {user.memberSince}
        </p>
        <button
          type="button"
          onClick={() => {
            setDraftName(user.name);
            setDraftEmail(user.email);
            setEditOpen(true);
          }}
          className="w-full max-w-xs py-2.5 px-4 rounded-full bg-surface-container-low hover:bg-surface-container text-primary font-semibold text-[14px] shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
          <span>Editar Perfil</span>
        </button>
      </div>

      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        <button
          type="button"
          onClick={() => onNavigate('meus-anuncios')}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary mb-1.5">
            <span className="material-symbols-outlined text-[18px]">
              campaign
            </span>
          </div>
          <span className="text-[18px] font-semibold text-on-surface leading-tight tabular-nums">
            {activeListingsCount}
          </span>
          <span className="text-[11px] font-bold text-on-surface-variant leading-tight">
            Anúncios Ativos
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('meus-anuncios')}
          className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary mb-1.5">
            <span className="material-symbols-outlined text-[18px] material-symbols-filled">
              celebration
            </span>
          </div>
          <span className="text-[18px] font-semibold text-tertiary leading-tight tabular-nums">
            {reunitedCount}
          </span>
          <span className="text-[11px] font-bold text-on-surface-variant leading-tight">
            Reencontrado 🎉
          </span>
        </button>

        <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-surface-container-lowest shadow-sm text-center">
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-1.5">
            <span className="material-symbols-outlined text-[18px] material-symbols-filled">
              groups
            </span>
          </div>
          <span className="text-[18px] font-semibold text-on-surface leading-tight tabular-nums">
            {user.supportersCount}
          </span>
          <span className="text-[11px] font-bold text-on-surface-variant leading-tight">
            Apoiadores
          </span>
        </div>
      </div>

      {/* Two Column Menu Layout on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Menu Group 1 */}
        <div className="flex flex-col rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => onNavigate('meus-anuncios')}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  feed
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Meus Anúncios
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-primary text-[11px] font-bold">
                {activeListingsCount} ativos
              </span>
              <span className="material-symbols-outlined text-outline text-[20px]">
                chevron_right
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFavoritesOpen(true)}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                  favorite
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Animais Salvos / Favoritos
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary text-[11px] font-bold">
                {favorites.length} pets
              </span>
              <span className="material-symbols-outlined text-outline text-[20px]">
                chevron_right
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenAiMatch}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  auto_awesome
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[14px] font-semibold text-on-surface truncate">
                  Correspondências por IA
                </span>
                <span className="text-[12px] text-outline truncate">
                  Reconhecimento fotográfico
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-full bg-tertiary text-on-tertiary text-[11px] font-bold animate-pulse">
                1 novo par!
              </span>
              <span className="material-symbols-outlined text-outline text-[20px]">
                chevron_right
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  notifications
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Notificações
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {unreadNotifications > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
              )}
              <span className="material-symbols-outlined text-outline text-[20px]">
                chevron_right
              </span>
            </div>
          </button>
        </div>

        {/* Menu Group 2: Governance, Privacy, Commitment, Transparency, Moderation */}
        <div className="flex flex-col rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => onNavigate('privacidade')}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  settings
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Central de Privacidade e LGPD
              </span>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px]">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('compromisso')}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  shield
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Compromisso Animal &amp; Denúncias
              </span>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px]">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('como-nos-mantemos')}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  volunteer_activism
                </span>
              </div>
              <span className="text-[14px] font-semibold text-on-surface truncate">
                Como nos Mantemos (Transparência)
              </span>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px]">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('moderacao')}
            className="flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  admin_panel_settings
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[14px] font-semibold text-on-surface truncate">
                  Painel de Moderação Voluntária
                </span>
                <span className="text-[11px] text-primary font-semibold truncate">
                  Acesso de voluntário verificado
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() =>
            onShowToast('Sessão mantida ativa para receber alertas urgentes.')
          }
          className="w-full flex items-center justify-between p-4 rounded-xl bg-error-container/40 text-error hover:bg-error-container/70 transition-colors shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-error-container flex items-center justify-center text-error shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                logout
              </span>
            </div>
            <span className="text-[14px] font-semibold">Sair da Conta</span>
          </div>
          <span className="material-symbols-outlined text-[20px]">
            chevron_right
          </span>
        </button>
      </div>

      {/* Rede Solidária Gradient Card */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-primary-container p-5 text-on-primary shadow-md">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-surface-container-lowest/10 pointer-events-none" />
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-surface-container-lowest/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                share
              </span>
            </div>
            <span className="text-[18px] font-semibold text-on-primary">
              Rede Solidária
            </span>
          </div>
          <p className="text-[13px] text-on-primary-container leading-relaxed max-w-xl">
            Compartilhe o RePaw e salve vidas na sua vizinhança. Quanto mais tutores conectados, mais reencontros felizes acontecem.
          </p>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              onShowToast('Convite da Rede Solidária copiado para compartilhar!');
            }}
            className="mt-1 self-start px-4 py-2 rounded-full bg-surface-container-lowest text-primary font-semibold text-[12px] shadow-sm active:scale-95 transition-transform flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">send</span>
            <span>Convidar Vizinhos</span>
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditOpen(false)}
        >
          <form
            onSubmit={saveProfile}
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-[18px] font-bold text-on-surface">
              Editar Perfil
            </h3>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                Nome público
              </span>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                E-mail de notificações
              </span>
              <input
                type="email"
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="flex-1 h-11 rounded-full bg-surface-container text-on-surface font-semibold text-[13px]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 h-11 rounded-full bg-primary text-on-primary font-bold text-[13px]"
              >
                Salvar Alterações
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Favorites Modal */}
      {favoritesOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setFavoritesOpen(false)}
        >
          <div
            className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-on-surface">
                Animais Salvos ({favPets.length})
              </h3>
              <button
                type="button"
                onClick={() => setFavoritesOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>
            {favPets.length === 0 ? (
              <p className="text-[13px] text-on-surface-variant py-6 text-center">
                Você ainda não salvou nenhum animal. Toque no coração nos cards para acompanhar um caso.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5 overflow-y-auto">
                {favPets.map((pet) => (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => {
                      setFavoritesOpen(false);
                      onSelectPet(pet.id);
                    }}
                    className="p-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center gap-3 text-left"
                  >
                    <SafeImage
                      src={pet.photos[0]}
                      alt={pet.name}
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-bold text-on-surface truncate">
                        {pet.name}
                      </p>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {pet.distanceLabel}
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-outline text-[20px]">
                      chevron_right
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
