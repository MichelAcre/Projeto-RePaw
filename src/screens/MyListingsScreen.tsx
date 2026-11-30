import React, { useMemo, useState } from 'react';
import { Pet } from '../types';
import { SafeImage } from '../components/SafeImage';

interface MyListingsScreenProps {
  pets: Pet[];
  onBack: () => void;
  onSelectPet: (petId: string) => void;
  onMarkReunited: (petId: string) => void;
  onSharePet: (pet: Pet) => void;
  onShowToast: (msg: string) => void;
}

type ListingTab = 'todos' | 'lost' | 'found' | 'reunited';

export const MyListingsScreen: React.FC<MyListingsScreenProps> = ({
  pets,
  onBack,
  onSelectPet,
  onMarkReunited,
  onSharePet,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<ListingTab>('todos');
  const [modalPet, setModalPet] = useState<Pet | null>(null);

  const myPets = useMemo(() => pets.filter((p) => p.isMine), [pets]);
  const lostCount = myPets.filter((p) => p.status === 'lost').length;
  const foundCount = myPets.filter((p) => p.status === 'found').length;
  const reunitedCount = myPets.filter((p) => p.status === 'reunited').length;

  const filtered = useMemo(() => {
    if (activeTab === 'todos') return myPets;
    return myPets.filter((p) => p.status === activeTab);
  }, [myPets, activeTab]);

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto md:px-6 pb-12">
      {/* Desktop Back Bar */}
      <div className="hidden md:flex items-center justify-between pt-4 pb-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[20px]">
            arrow_back
          </span>
          <span>Voltar ao Perfil</span>
        </button>
      </div>

      {/* Header */}
      <div className="px-4 md:px-0 pt-4 pb-2 flex items-center justify-between">
        <div>
          <h2 className="text-[24px] font-bold text-on-surface">
            Meus Anúncios
          </h2>
          <p className="text-[12px] text-on-surface-variant">
            Gerencie seus alertas e comemore reencontros
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/15 text-secondary shrink-0">
          <span className="material-symbols-outlined text-[18px] material-symbols-filled">
            pets
          </span>
          <span className="text-[12px] font-bold">
            {lostCount + foundCount} ativos
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="w-full overflow-x-auto no-scrollbar px-4 md:px-0 py-2 mb-2">
        <div className="flex items-center gap-2 whitespace-nowrap">
          {(
            [
              ['todos', `Todos (${myPets.length})`],
              ['lost', `Perdidos (${lostCount})`],
              ['found', `Encontrados (${foundCount})`],
              ['reunited', `Encerrados / Reencontrados (${reunitedCount})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`px-4 py-2 rounded-full text-[12px] transition-all ${
                activeTab === id
                  ? 'bg-primary text-on-primary font-bold shadow-sm'
                  : 'bg-surface-container text-on-surface-variant font-medium hover:bg-surface-container-high'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="px-4 md:px-0 space-y-4">
        {filtered.map((pet) => {
          if (pet.status === 'reunited') {
            return (
              <div
                key={pet.id}
                className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden transition-all"
              >
                <div className="p-2.5 bg-gradient-to-r from-tertiary-fixed to-secondary-fixed flex items-center justify-between px-4">
                  <div className="flex items-center gap-1.5 text-on-tertiary-fixed text-[11px] font-bold tracking-wide uppercase">
                    <span className="text-[16px]">🎊</span>
                    <span>CASO REUNIDO COM SUCESSO</span>
                  </div>
                  <span className="text-[11px] text-on-tertiary-fixed font-bold">
                    {pet.reunitedDate || 'Hoje'}
                  </span>
                </div>
                <div className="p-4 flex gap-4 items-center">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                    <SafeImage
                      src={pet.photos[0]}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-tertiary/10" />
                    <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary">
                      <span className="material-symbols-outlined text-[14px]">
                        favorite
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <h3 className="text-[18px] text-on-surface font-bold truncate">
                        {pet.name}
                      </h3>
                      <span className="text-tertiary text-[11px] font-bold shrink-0">
                        • {pet.breed}
                      </span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant mt-0.5 line-clamp-1">
                      Encerrado após retorno feliz para a família
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed/30 text-tertiary text-[11px] font-semibold">
                      <span className="material-symbols-outlined text-[13px]">
                        celebration
                      </span>
                      Reencontrado via RePaw!
                    </div>
                  </div>
                </div>
                <div className="mx-4 mb-4 p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                    volunteer_activism
                  </span>
                  <p className="text-[12px] text-on-surface leading-snug">
                    Reencontrado em {pet.reunitedDate || 'Hoje'} com a ajuda da rede voluntária RePaw! Parabéns pelo cuidado e união. ❤️
                  </p>
                </div>
                <div className="px-4 pb-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPet(pet.id)}
                    className="flex-1 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[12px] font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      history
                    </span>
                    Ver Histórico
                  </button>
                  <button
                    type="button"
                    onClick={() => onSharePet(pet)}
                    className="flex-1 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-[12px] font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      ios_share
                    </span>
                    Compartilhar História
                  </button>
                </div>
              </div>
            );
          }

          const isLost = pet.status === 'lost';
          return (
            <div
              key={pet.id}
              className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden transition-all"
            >
              <div
                onClick={() => onSelectPet(pet.id)}
                className="relative w-full h-48 bg-surface-container cursor-pointer"
              >
                <SafeImage
                  src={pet.photos[0]}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent" />
                <div
                  className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full shadow-sm ${
                    isLost
                      ? 'bg-error text-on-error'
                      : 'bg-tertiary-container text-on-tertiary'
                  }`}
                >
                  {isLost ? (
                    <span className="w-2 h-2 rounded-full bg-on-error animate-ping" />
                  ) : (
                    <span className="material-symbols-outlined text-[14px]">
                      check_circle
                    </span>
                  )}
                  <span className="text-[11px] tracking-wider uppercase font-bold">
                    {isLost ? 'PERDIDO' : 'ENCONTRADO'}
                  </span>
                </div>
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-inverse-surface/70 backdrop-blur-md text-inverse-on-surface flex items-center gap-1 text-[11px] font-bold">
                  <span className="material-symbols-outlined text-[14px]">
                    {isLost ? 'location_on' : 'place'}
                  </span>
                  {pet.neighborhood}, SP
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 text-inverse-on-surface">
                  <h3 className="text-[18px] text-surface-container-lowest font-bold truncate">
                    {pet.name} — {pet.breed}
                  </h3>
                  <p className="text-[12px] text-surface-container-high/90">
                    {pet.timeLabel} • {pet.gender}, Porte {pet.size}
                  </p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 py-2 px-2 rounded-lg bg-surface-container-low text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-[18px] text-primary font-bold tabular-nums">
                      {pet.views ?? 120}
                    </span>
                    <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">
                        visibility
                      </span>{' '}
                      Vistos
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[18px] text-secondary font-bold tabular-nums">
                      {pet.shares ?? 4}
                    </span>
                    <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">
                        share
                      </span>{' '}
                      Envios
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[18px] text-tertiary font-bold tabular-nums">
                      {pet.contacts ?? 1}
                    </span>
                    <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">
                        chat
                      </span>{' '}
                      Contatos
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {isLost ? (
                    <button
                      type="button"
                      onClick={() => setModalPet(pet)}
                      className="w-full h-12 rounded-full bg-secondary-container hover:bg-secondary text-on-primary font-semibold text-[14px] flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-md shadow-secondary-container/20"
                    >
                      <span className="text-[18px]">🎉</span>
                      <span>Marcar como Reencontrado!</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalPet(pet)}
                      className="w-full h-11 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98]"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        verified
                      </span>
                      <span>Marcar como Devolvido ao Tutor</span>
                    </button>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onShowToast(
                          `Anúncio de ${pet.name} atualizado para destaque na região.`
                        )
                      }
                      className="flex-1 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-[12px] flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        edit
                      </span>
                      Editar Anúncio
                    </button>
                    <button
                      type="button"
                      aria-label="Compartilhar"
                      onClick={() => onSharePet(pet)}
                      className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        share
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reunited Celebration Modal */}
      {modalPet && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse-surface/60 backdrop-blur-sm p-4"
          onClick={() => setModalPet(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-surface-container-lowest p-6 shadow-2xl space-y-4 text-center relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-secondary-fixed/40 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-tertiary-fixed/30 blur-2xl pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-secondary-fixed mx-auto flex items-center justify-center text-secondary shadow-inner">
              <span className="text-[32px] animate-bounce">🎉</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-[20px] font-bold text-on-surface">
                Que notícia maravilhosa!
              </h3>
              <p className="text-[14px] text-on-surface-variant">
                Seu pet &quot;{modalPet.name}&quot; voltou são e salvo para casa?
              </p>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low text-left space-y-1">
              <p className="text-[11px] font-bold text-on-surface flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-tertiary">
                  check_circle
                </span>
                O que acontece a seguir:
              </p>
              <p className="text-[12px] text-on-surface-variant">
                O alerta na sua região será encerrado e a comunidade vizinha receberá uma notificação de agradecimento!
              </p>
            </div>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  onMarkReunited(modalPet.id);
                  setModalPet(null);
                  setActiveTab('reunited');
                }}
                className="w-full h-12 rounded-full bg-secondary-container hover:bg-secondary text-on-primary font-semibold text-[14px] flex items-center justify-center gap-1.5 shadow-md shadow-secondary-container/30 transition-transform active:scale-95"
              >
                <span>Sim, foi Reencontrado! ❤️</span>
              </button>
              <button
                type="button"
                onClick={() => setModalPet(null)}
                className="w-full h-11 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-semibold text-[13px] transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
