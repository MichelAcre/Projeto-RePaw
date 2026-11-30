import React, { useMemo, useState } from 'react';
import { AI_MATCH_DATA } from '../data/mockData';
import { Pet, PetStatus, RouteId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomeScreenProps {
  pets: Pet[];
  favorites: string[];
  neighborhood: string;
  radiusKm: number;
  onToggleFavorite: (petId: string) => void;
  onSelectPet: (petId: string) => void;
  onStartAnnounce: (type: 'lost' | 'found') => void;
  onNavigate: (route: RouteId) => void;
  onOpenAiMatch: () => void;
  onOpenSighting: (pet: Pet) => void;
  onStartChatForPet: (pet: Pet) => void;
  onSharePet: (pet: Pet) => void;
  onOpenAdvancedFilters: () => void;
  speciesFilter: 'all' | 'dog' | 'cat';
  statusFilter: 'all' | 'lost' | 'found';
  maxDistance: number;
}

type ChipFilter = 'all' | 'lost' | 'found' | 'dogs' | 'cats' | 'near';

export const HomeScreen: React.FC<HomeScreenProps> = ({
  pets,
  favorites,
  neighborhood,
  radiusKm,
  onToggleFavorite,
  onSelectPet,
  onStartAnnounce,
  onNavigate,
  onOpenAiMatch,
  onOpenSighting,
  onStartChatForPet,
  onSharePet,
  onOpenAdvancedFilters,
  speciesFilter,
  statusFilter,
  maxDistance,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState<ChipFilter>('all');

  const activePets = useMemo(
    () => pets.filter((p) => p.status !== 'reunited'),
    [pets]
  );

  const lostCount = activePets.filter((p) => p.status === 'lost').length;
  const foundCount = activePets.filter((p) => p.status === 'found').length;

  const filteredPets = useMemo(() => {
    return activePets.filter((pet) => {
      if (activeChip === 'lost' && pet.status !== 'lost') return false;
      if (activeChip === 'found' && pet.status !== 'found') return false;
      if (activeChip === 'dogs' && pet.species !== 'dog') return false;
      if (activeChip === 'cats' && pet.species !== 'cat') return false;
      if (activeChip === 'near' && pet.distanceKm > 3) return false;

      if (speciesFilter !== 'all' && pet.species !== speciesFilter) return false;
      if (statusFilter !== 'all' && pet.status !== statusFilter) return false;
      if (pet.distanceKm > maxDistance) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hay = `${pet.name} ${pet.breed} ${pet.speciesLabel} ${pet.color} ${pet.neighborhood} ${pet.distinctiveMarks} ${pet.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activePets, activeChip, speciesFilter, statusFilter, maxDistance, searchQuery]);

  const neighborhoodShort = neighborhood.split(',')[0];

  return (
    <div className="flex flex-col w-full max-w-6xl mx-auto md:px-6">
      {/* Search & Neighborhood Header Inset */}
      <div className="px-4 md:px-0 pt-4 pb-2">
        <div className="relative flex items-center w-full shadow-sm rounded-full bg-surface-container-lowest">
          <div className="absolute left-4 flex items-center justify-center pointer-events-none text-primary">
            <span className="material-symbols-outlined text-[22px]">search</span>
          </div>
          <input
            id="pet-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Procure por raça, cor, características..."
            className="w-full h-12 pl-12 pr-12 rounded-full bg-transparent text-on-surface placeholder:text-outline text-[14px] outline-none"
          />
          <button
            type="button"
            aria-label="Abrir filtros avançados"
            onClick={onOpenAdvancedFilters}
            className="absolute right-2 w-9 h-9 rounded-full bg-surface-container hover:bg-surface-variant flex items-center justify-center text-on-surface active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>
      </div>

      {/* Top Grid on Desktop: Dual Fast Action Cards + AI Smart Match Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 px-4 md:px-0 py-2">
        {/* Dual Fast Action Cards */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-2.5 sm:gap-4">
          {/* Action 1: Perdi meu pet */}
          <button
            type="button"
            onClick={() => onStartAnnounce('lost')}
            className="group relative overflow-hidden flex flex-col justify-between p-4 rounded-xl bg-secondary-container text-on-secondary shadow-md active:scale-[0.98] transition-all text-left"
          >
            <div className="absolute -right-3 -bottom-3 text-on-secondary/15 pointer-events-none">
              <span className="material-symbols-outlined text-[80px]">
                campaign
              </span>
            </div>
            <div className="relative z-10">
              <div className="w-8 h-8 rounded-full bg-surface-container-lowest/20 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-[20px] text-on-secondary">
                  warning
                </span>
              </div>
              <h2 className="text-[18px] font-semibold tracking-tight text-on-secondary leading-snug">
                Perdi meu pet
              </h2>
              <p className="text-[12px] text-on-secondary/90 mt-1 line-clamp-2">
                Cadastre em 1 min e alerte toda a região agora
              </p>
            </div>
            <div className="relative z-10 mt-4 pt-1 flex items-center gap-1 text-[12px] text-on-secondary font-bold">
              <span>Alerte já</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </div>
          </button>

          {/* Action 2: Encontrei um animal */}
          <button
            type="button"
            onClick={() => onStartAnnounce('found')}
            className="group relative overflow-hidden flex flex-col justify-between p-4 rounded-xl bg-tertiary-container text-on-tertiary shadow-md active:scale-[0.98] transition-all text-left"
          >
            <div className="absolute -right-3 -bottom-3 text-on-tertiary/15 pointer-events-none">
              <span className="material-symbols-outlined text-[80px]">
                volunteer_activism
              </span>
            </div>
            <div className="relative z-10">
              <div className="w-8 h-8 rounded-full bg-surface-container-lowest/20 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-[20px] text-on-tertiary">
                  pets
                </span>
              </div>
              <h2 className="text-[18px] font-semibold tracking-tight text-on-tertiary leading-snug">
                Encontrei pet
              </h2>
              <p className="text-[12px] text-on-tertiary/90 mt-1 line-clamp-2">
                Ajude a reencontrar a família em instantes
              </p>
            </div>
            <div className="relative z-10 mt-4 pt-1 flex items-center gap-1 text-[12px] text-on-tertiary font-bold">
              <span>Publicar</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </div>
          </button>
        </div>

        {/* AI Smart Match Spotlight Card */}
        <div className="lg:col-span-6">
          <div className="rounded-xl bg-surface-variant/70 shadow-sm p-4 flex flex-col gap-2.5 relative overflow-hidden h-full justify-between">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[15px]">
                    psychology
                  </span>
                </div>
                <span className="text-[12px] text-primary font-bold">
                  Correspondência por IA
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-bold">
                Novo
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 items-center">
              <button
                type="button"
                onClick={() => onSelectPet(AI_MATCH_DATA.lostPet.petId)}
                className="flex flex-col bg-surface-container-lowest rounded-lg p-1.5 shadow-sm text-left hover:shadow-md transition-shadow"
              >
                <div className="relative w-full h-24 rounded-lg overflow-hidden bg-surface-container">
                  <SafeImage
                    src={AI_MATCH_DATA.lostPet.photo}
                    alt="Thor perdido"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-error text-on-error text-[10px] font-bold">
                    Perdido
                  </span>
                </div>
                <p className="text-[12px] text-on-surface mt-1.5 font-bold truncate">
                  {AI_MATCH_DATA.lostPet.name}
                </p>
                <p className="text-[11px] text-outline truncate">
                  {AI_MATCH_DATA.lostPet.subtitle}
                </p>
              </button>

              <button
                type="button"
                onClick={onOpenAiMatch}
                className="flex flex-col bg-surface-container-lowest rounded-lg p-1.5 shadow-sm text-left hover:shadow-md transition-shadow"
              >
                <div className="relative w-full h-24 rounded-lg overflow-hidden bg-surface-container">
                  <SafeImage
                    src={AI_MATCH_DATA.foundSighting.photo}
                    alt="Cão visto no Centro"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-tertiary-container text-on-tertiary text-[10px] font-bold">
                    Encontrado
                  </span>
                </div>
                <p className="text-[12px] text-on-surface mt-1.5 font-bold truncate">
                  {AI_MATCH_DATA.foundSighting.name}
                </p>
                <p className="text-[11px] text-outline truncate">
                  {AI_MATCH_DATA.foundSighting.subtitle}
                </p>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-tertiary-container" />
                <span className="text-[12px] text-tertiary font-bold tabular-nums">
                  {AI_MATCH_DATA.similarity}% de similaridade
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAiMatch}
                className="text-[12px] text-primary font-bold hover:underline flex items-center"
              >
                Comparar fotos
                <span className="material-symbols-outlined text-[16px]">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="p-2 rounded-lg bg-surface-container-highest/80 flex items-start gap-2">
              <span className="material-symbols-outlined text-outline text-[16px] shrink-0 mt-0.5">
                info
              </span>
              <p className="text-[11px] text-on-surface-variant leading-snug">
                Identificação preliminar por biometria visual. Compare detalhes como manchas e marcas únicas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Filter Chips Carousel */}
      <div className="w-full pt-3 pb-2 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 px-4 md:px-0 min-w-max">
          {(
            [
              { id: 'all', label: `Todos (${activePets.length})`, icon: 'apps' },
              { id: 'lost', label: `Perdidos (${lostCount})`, dot: 'error' },
              {
                id: 'found',
                label: `Encontrados (${foundCount})`,
                dot: 'tertiary',
              },
              {
                id: 'dogs',
                label: 'Cachorros',
                icon: 'sound_detection_dog_barking',
              },
              { id: 'cats', label: 'Gatos', icon: 'cruelty_free' },
              {
                id: 'near',
                label: 'Próximos (< 3km)',
                icon: 'near_me',
                iconColor: 'text-secondary-container',
              },
            ] as const
          ).map((chip) => {
            const isActive = activeChip === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveChip(chip.id)}
                className={`px-4 h-9 rounded-full text-[12px] font-semibold shadow-sm flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                {'dot' in chip && chip.dot === 'error' && (
                  <span className="w-2 h-2 rounded-full bg-error" />
                )}
                {'dot' in chip && chip.dot === 'tertiary' && (
                  <span className="w-2 h-2 rounded-full bg-tertiary-container" />
                )}
                {'icon' in chip && chip.icon && (
                  <span
                    className={`material-symbols-outlined text-[16px] ${
                      isActive
                        ? 'text-on-primary'
                        : 'iconColor' in chip && chip.iconColor
                        ? chip.iconColor
                        : 'text-outline'
                    }`}
                  >
                    {chip.icon}
                  </span>
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feed Header */}
      <div className="px-4 md:px-0 pt-4 pb-2 flex items-center justify-between">
        <div>
          <h2 className="text-[20px] font-bold text-on-surface">
            Animais na sua região
          </h2>
          <p className="text-[12px] text-outline">
            Raio de busca: {radiusKm} km de {neighborhoodShort}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('explorar')}
          className="flex items-center gap-1 text-[13px] text-primary font-semibold active:opacity-75 transition-opacity px-3 py-1.5 rounded-full hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-[18px]">map</span>
          <span>Mapa</span>
        </button>
      </div>

      {/* Feed Grid (1 col mobile, 2 cols md, 3 cols lg) */}
      {filteredPets.length === 0 ? (
        <div className="mx-4 md:mx-0 my-6 p-8 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col items-center text-center gap-2">
          <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[28px]">
              search_off
            </span>
          </div>
          <h3 className="text-[16px] font-bold text-on-surface">
            Nenhum pet encontrado neste filtro
          </h3>
          <p className="text-[13px] text-on-surface-variant max-w-xs">
            Tente ampliar o raio de busca ou limpar os filtros selecionados.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveChip('all');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 rounded-full bg-primary text-on-primary text-[12px] font-bold"
          >
            Mostrar todos os alertas
          </button>
        </div>
      ) : (
        <div className="px-4 md:px-0 py-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPets.map((pet) => {
            const isFav = favorites.includes(pet.id);
            const isLost = pet.status === 'lost';
            return (
              <article
                key={pet.id}
                className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md justify-between"
              >
                <div>
                  <div
                    onClick={() => onSelectPet(pet.id)}
                    className="relative w-full h-52 bg-surface-container overflow-hidden cursor-pointer"
                  >
                    <SafeImage
                      src={pet.photos[0]}
                      alt={`${pet.name} - ${pet.breed}`}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      {isLost ? (
                        <span className="px-3 py-1 rounded-full bg-error text-on-error text-[11px] font-bold shadow-md flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest animate-pulse" />
                          PERDIDO
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold shadow-md flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">
                            check_circle
                          </span>
                          ENCONTRADO
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 backdrop-blur-md text-inverse-on-surface text-[11px] font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px] text-secondary-container">
                        near_me
                      </span>
                      <span>{pet.distanceLabel}</span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        onClick={() => onSelectPet(pet.id)}
                        className="cursor-pointer min-w-0"
                      >
                        <h3 className="text-[18px] text-on-surface font-bold truncate">
                          {pet.name}
                        </h3>
                        <p className="text-[12px] text-outline mt-0.5 truncate">
                          {pet.speciesLabel} • {pet.breed} • {pet.gender} •{' '}
                          {pet.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Salvar favorito"
                        onClick={() => onToggleFavorite(pet.id)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                          isFav
                            ? 'bg-error-container text-error'
                            : 'bg-surface-container hover:bg-surface-variant text-outline hover:text-error'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            isFav ? 'material-symbols-filled' : ''
                          }`}
                        >
                          {isFav ? 'favorite' : 'favorite_border'}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1 text-[11px] font-bold text-on-surface-variant flex-wrap">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-primary">
                          schedule
                        </span>
                        <span>{pet.timeLabel}</span>
                      </div>
                      <span className="text-outline">•</span>
                      <div className="flex items-center gap-1">
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            isLost
                              ? 'text-tertiary-container'
                              : pet.badgeIcon === 'notification_important'
                              ? 'text-error'
                              : 'text-tertiary'
                          }`}
                        >
                          {pet.badgeIcon}
                        </span>
                        <span>{pet.badgeNote}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPet(pet.id)}
                    className="flex-1 h-11 rounded-full bg-primary hover:bg-primary-container text-on-primary text-[12px] flex items-center justify-center font-bold active:scale-[0.98] transition-all shadow-sm whitespace-nowrap"
                  >
                    Ver Detalhes
                  </button>
                  <button
                    type="button"
                    aria-label={`Compartilhar aviso de ${pet.name}`}
                    onClick={() => onSharePet(pet)}
                    className="w-11 h-11 rounded-full bg-surface-container hover:bg-surface-variant text-on-surface flex items-center justify-center active:scale-95 transition-transform shrink-0"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      share
                    </span>
                  </button>
                  {isLost ? (
                    <button
                      type="button"
                      onClick={() => onOpenSighting(pet)}
                      className="h-11 px-4 rounded-full bg-surface-variant hover:bg-surface-container-highest text-on-surface-variant text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition-transform whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px] text-secondary-container">
                        visibility
                      </span>
                      <span>Eu Vi</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartChatForPet(pet)}
                      className="h-11 px-4 rounded-full bg-tertiary-fixed hover:brightness-95 text-on-tertiary-fixed text-[12px] font-bold flex items-center gap-1 active:scale-95 transition-transform whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        chat
                      </span>
                      <span>É meu pet!</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Neighborhood Community Assurance Callout & Institutional Links */}
      <div className="px-4 md:px-0 pt-6 pb-8 flex flex-col gap-4">
        <div className="p-4 rounded-xl bg-surface-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[24px]">
                diversity_1
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] text-on-surface font-bold truncate">
                Rede Solidária em SP
              </p>
              <p className="text-[12px] text-outline">
                Mais de 1.840 voluntários alertas nos bairros próximos de você.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap text-[12px] font-semibold text-primary shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('compromisso')}
              className="hover:underline"
            >
              Compromisso Animal
            </button>
            <span className="text-outline-variant">·</span>
            <button
              type="button"
              onClick={() => onNavigate('como-nos-mantemos')}
              className="hover:underline"
            >
              Como nos Mantemos
            </button>
            <span className="text-outline-variant">·</span>
            <button
              type="button"
              onClick={() => onNavigate('privacidade')}
              className="hover:underline"
            >
              Privacidade LGPD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
