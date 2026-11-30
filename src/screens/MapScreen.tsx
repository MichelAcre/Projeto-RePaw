import React, { useMemo, useState } from 'react';
import { MAP_CANVAS_IMAGE } from '../data/mockData';
import { Pet } from '../types';
import { SafeImage } from '../components/SafeImage';

interface MapScreenProps {
  pets: Pet[];
  neighborhood: string;
  radiusKm: number;
  onRadiusChange: (r: number) => void;
  onSelectPet: (petId: string) => void;
  onOpenSighting: (pet: Pet) => void;
  onStartChatForPet: (pet: Pet) => void;
  onSharePet: (pet: Pet) => void;
  onOpenAdvancedFilters: () => void;
  speciesFilter: 'all' | 'dog' | 'cat';
  statusFilter: 'all' | 'lost' | 'found';
}

export const MapScreen: React.FC<MapScreenProps> = ({
  pets,
  neighborhood,
  radiusKm,
  onRadiusChange,
  onSelectPet,
  onOpenSighting,
  onStartChatForPet,
  onSharePet,
  onOpenAdvancedFilters,
  speciesFilter,
  statusFilter,
}) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUrgent, setOnlyUrgent] = useState(false);
  const [localStatus, setLocalStatus] = useState<'all' | 'lost' | 'found'>(
    statusFilter
  );
  const [localSpecies, setLocalSpecies] = useState<'all' | 'dog' | 'cat'>(
    speciesFilter
  );
  const [selectedPinId, setSelectedPinId] = useState<string | null>('thor');
  const [zoomScale, setZoomScale] = useState(1);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'distance'>('recent');

  const filteredPets = useMemo(() => {
    const list = pets.filter((p) => {
      if (p.status === 'reunited') return false;
      if (localStatus !== 'all' && p.status !== localStatus) return false;
      if (localSpecies !== 'all' && p.species !== localSpecies) return false;
      if (onlyUrgent && !p.isUrgent) return false;
      if (p.distanceKm > radiusKm) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const text = `${p.name} ${p.breed} ${p.neighborhood} ${p.distinctiveMarks}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'distance') {
      return [...list].sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return list;
  }, [pets, localStatus, localSpecies, onlyUrgent, radiusKm, searchQuery, sortBy]);

  const selectedPet = useMemo(
    () =>
      filteredPets.find((p) => p.id === selectedPinId) ||
      pets.find((p) => p.id === selectedPinId) ||
      null,
    [filteredPets, pets, selectedPinId]
  );

  const cycleRadius = () => {
    const options = [3, 5, 10, 15];
    const next = options[(options.indexOf(radiusKm) + 1) % options.length];
    onRadiusChange(next);
  };

  const cycleStatus = () => {
    const order: ('all' | 'lost' | 'found')[] = ['all', 'lost', 'found'];
    setLocalStatus(order[(order.indexOf(localStatus) + 1) % order.length]);
  };

  const cycleSpecies = () => {
    const order: ('all' | 'dog' | 'cat')[] = ['all', 'dog', 'cat'];
    setLocalSpecies(order[(order.indexOf(localSpecies) + 1) % order.length]);
  };

  const activeFiltersCount =
    (localStatus !== 'all' ? 1 : 0) +
    (localSpecies !== 'all' ? 1 : 0) +
    (onlyUrgent ? 1 : 0);

  return (
    <div className="flex flex-col w-full relative max-w-6xl mx-auto md:px-6">
      {/* Top Floating Controls: Search & Segmented Switch */}
      <div className="sticky top-16 z-30 px-4 md:px-0 pt-2 pb-3 bg-surface/90 backdrop-blur-md flex flex-col gap-2.5 shadow-sm md:shadow-none">
        <div className="flex items-center gap-2 w-full">
          <div className="flex-1 flex items-center bg-surface-container-low rounded-xl px-4 py-2 gap-2 shadow-sm">
            <span className="material-symbols-outlined text-outline text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por bairro, raça ou características..."
              className="w-full bg-transparent text-on-surface placeholder:text-outline text-[14px] focus:outline-none"
            />
            <button
              type="button"
              aria-label="Abrir filtros avançados"
              onClick={onOpenAdvancedFilters}
              className="flex items-center justify-center text-outline hover:text-on-surface active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[18px]">
                tune
              </span>
            </button>
          </div>

          {/* Segmented View Toggle (Lista | Mapa) */}
          <div className="flex items-center bg-surface-container-high rounded-full p-1 shadow-sm shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                viewMode === 'list'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                format_list_bulleted
              </span>
              <span>Lista</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all ${
                viewMode === 'map'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] material-symbols-filled">
                map
              </span>
              <span>Mapa</span>
            </button>
          </div>
        </div>

        {/* Quick Filter Chips Rail */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <button
            type="button"
            onClick={cycleRadius}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high active:scale-95 transition-all text-[11px] font-bold whitespace-nowrap shadow-sm"
          >
            <span className="material-symbols-outlined text-[15px] text-primary">
              radar
            </span>
            <span>
              Raio: <strong>{radiusKm} km</strong>
            </span>
            <span className="material-symbols-outlined text-[14px] text-outline">
              expand_more
            </span>
          </button>

          <button
            type="button"
            onClick={cycleStatus}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container active:scale-95 transition-all text-[11px] font-bold whitespace-nowrap shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-secondary-container" />
            <span>
              Status:{' '}
              <strong>
                {localStatus === 'all'
                  ? 'Todos'
                  : localStatus === 'lost'
                  ? 'Perdidos'
                  : 'Encontrados'}
              </strong>
            </span>
            <span className="material-symbols-outlined text-[14px]">
              expand_more
            </span>
          </button>

          <button
            type="button"
            onClick={cycleSpecies}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high active:scale-95 transition-all text-[11px] font-bold whitespace-nowrap shadow-sm"
          >
            <span className="material-symbols-outlined text-[15px] text-secondary">
              pets
            </span>
            <span>
              Espécie:{' '}
              <strong>
                {localSpecies === 'all'
                  ? 'Cães e Gatos'
                  : localSpecies === 'dog'
                  ? 'Cachorros'
                  : 'Gatos'}
              </strong>
            </span>
            <span className="material-symbols-outlined text-[14px] text-outline">
              expand_more
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyUrgent((u) => !u)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full active:scale-95 transition-all text-[11px] font-bold whitespace-nowrap shadow-sm ${
              onlyUrgent
                ? 'bg-error text-on-error'
                : 'bg-error-container text-on-error-container'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">
              priority_high
            </span>
            <span>Apenas Urgentes</span>
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="px-4 md:px-0 py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
          {filteredPets.map((pet) => (
            <article
              key={pet.id}
              onClick={() => onSelectPet(pet.id)}
              className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-3.5"
            >
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                <SafeImage
                  src={pet.photos[0]}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute bottom-0 inset-x-0 text-[9px] font-bold uppercase text-center py-0.5 ${
                    pet.status === 'lost'
                      ? 'bg-error/90 text-on-error'
                      : 'bg-tertiary-container/90 text-on-tertiary'
                  }`}
                >
                  {pet.status === 'lost' ? 'Perdido' : 'Encontrado'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-bold text-on-surface truncate">
                    {pet.name}
                  </h3>
                  <span className="text-[11px] font-bold text-secondary-container shrink-0">
                    {pet.distanceKm} km
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant truncate">
                  {pet.gender} • {pet.breed}
                </p>
                <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-primary">
                  <span className="material-symbols-outlined text-[14px]">
                    location_on
                  </span>
                  <span className="truncate">{pet.lastSeenLocation}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 lg:mt-3">
          {/* Interactive Map Canvas Area */}
          <div className="lg:col-span-8 relative w-full h-[500px] lg:h-[580px] overflow-hidden select-none bg-surface-container-low lg:rounded-2xl lg:shadow-md">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-300"
              style={{
                backgroundImage: `url('${MAP_CANVAS_IMAGE}')`,
                transform: `scale(${zoomScale})`,
                filter: 'saturate(0.85) contrast(1.05)',
              }}
            />
            {showHeatmap && (
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_48%_46%,rgba(253,118,26,0.32),transparent_38%),radial-gradient(circle_at_24%_32%,rgba(186,26,26,0.28),transparent_30%),radial-gradient(circle_at_75%_28%,rgba(0,127,54,0.24),transparent_30%)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-surface/60 pointer-events-none" />

            {/* Map Interactive Action Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button
                type="button"
                aria-label="Minha Localização"
                onClick={() => {
                  setZoomScale(1);
                  setSelectedPinId('thor');
                }}
                className="w-10 h-10 rounded-xl bg-surface/95 backdrop-blur-md text-on-surface flex items-center justify-center shadow-md active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined text-[20px] text-primary">
                  my_location
                </span>
              </button>
              <div className="flex flex-col rounded-xl bg-surface/95 backdrop-blur-md shadow-md overflow-hidden">
                <button
                  type="button"
                  aria-label="Aumentar Zoom"
                  onClick={() => setZoomScale((z) => Math.min(1.5, z + 0.15))}
                  className="w-10 h-10 text-on-surface flex items-center justify-center hover:bg-surface-container-high active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    add
                  </span>
                </button>
                <div className="h-px bg-surface-container-highest w-full" />
                <button
                  type="button"
                  aria-label="Diminuir Zoom"
                  onClick={() => setZoomScale((z) => Math.max(0.9, z - 0.15))}
                  className="w-10 h-10 text-on-surface flex items-center justify-center hover:bg-surface-container-high active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    remove
                  </span>
                </button>
              </div>
              <button
                type="button"
                aria-label="Camadas de Calor"
                onClick={() => setShowHeatmap((h) => !h)}
                className={`w-10 h-10 rounded-xl backdrop-blur-md flex items-center justify-center shadow-md active:scale-90 transition-all ${
                  showHeatmap
                    ? 'bg-secondary-container text-on-secondary'
                    : 'bg-surface/95 text-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  layers
                </span>
              </button>
            </div>

            {/* Map Search Radius Visualizer */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="w-72 h-72 animate-[spin_40s_linear_infinite]"
                fill="none"
                viewBox="0 0 288 288"
              >
                <circle
                  cx="144"
                  cy="144"
                  r="130"
                  stroke="rgba(37,99,235,0.22)"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                />
                <circle
                  cx="144"
                  cy="144"
                  r="80"
                  stroke="rgba(37,99,235,0.3)"
                  strokeWidth="1"
                />
                <circle
                  cx="144"
                  cy="144"
                  fill="rgba(37,99,235,0.03)"
                  r="130"
                />
              </svg>
            </div>

            {/* PIN 0: Você está aqui */}
            <div className="absolute top-[52%] left-[48%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center pointer-events-none">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 rounded-full bg-primary/30 animate-ping" />
                <span className="absolute w-5 h-5 rounded-full bg-primary/50" />
                <span className="w-3.5 h-3.5 rounded-full bg-primary ring-2 ring-surface shadow-md" />
              </div>
              <div className="mt-1 px-2 py-0.5 rounded-md bg-inverse-surface/90 text-inverse-on-surface text-[10px] font-bold tracking-wide shadow-sm whitespace-nowrap">
                Você está aqui
              </div>
            </div>

            {/* Dynamic Pet Pins */}
            {filteredPets.map((pet) => {
              const isSelected = selectedPet?.id === pet.id;
              const isLost = pet.status === 'lost';
              return (
                <div
                  key={pet.id}
                  style={{ top: pet.mapPin.top, left: pet.mapPin.left }}
                  className={`absolute -translate-x-1/2 -translate-y-full ${
                    isSelected ? 'z-20' : 'z-10'
                  } flex flex-col items-center`}
                >
                  {isSelected && (
                    <div className="mb-2 w-64 bg-surface rounded-2xl p-2 shadow-xl flex items-center gap-2 transition-all">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-surface-container-high">
                        <SafeImage
                          src={pet.photos[0]}
                          alt={pet.name}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute bottom-0 inset-x-0 text-[8px] font-bold uppercase tracking-wider text-center py-0.5 ${
                            isLost
                              ? 'bg-error/90 text-on-error'
                              : 'bg-tertiary-container/90 text-on-tertiary'
                          }`}
                        >
                          {isLost ? 'Perdido' : 'Encontrado'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-[14px] font-semibold text-on-surface truncate">
                            {pet.name}
                          </h4>
                          <span className="text-[10px] font-bold bg-error-container/70 text-on-error-container px-1.5 py-0.5 rounded-full shrink-0">
                            a {pet.distanceKm < 1 ? `${Math.round(pet.distanceKm * 1000)}m` : `${pet.distanceKm}km`}
                          </span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant truncate">
                          {pet.breed}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectPet(pet.id)}
                            className="flex items-center gap-0.5 px-2 py-1 rounded-lg bg-primary text-on-primary text-[11px] font-bold active:scale-95 transition-transform shadow-xs"
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              visibility
                            </span>
                            <span>Ver detalhes</span>
                          </button>
                          <button
                            type="button"
                            aria-label="Fechar popover"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPinId(null);
                            }}
                            className="flex items-center justify-center w-6 h-6 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface active:scale-90"
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              close
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    aria-label={`Selecionar ${pet.name}`}
                    onClick={() => setSelectedPinId(pet.id)}
                    className="relative flex flex-col items-center cursor-pointer active:scale-90 transition-transform"
                  >
                    {isSelected && (
                      <span className="absolute -top-1 -inset-x-1 h-12 w-12 rounded-full bg-secondary-container/30 animate-ping pointer-events-none" />
                    )}
                    <div
                      className={`${
                        isSelected
                          ? 'w-12 h-12 bg-secondary-container text-surface-container-lowest ring-4 ring-surface shadow-xl'
                          : isLost
                          ? 'w-10 h-10 bg-error text-on-error shadow-lg'
                          : 'w-10 h-10 bg-tertiary-container text-on-tertiary shadow-lg'
                      } rounded-full flex items-center justify-center`}
                    >
                      <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                        pets
                      </span>
                    </div>
                    <div
                      className={`w-2.5 h-2.5 -mt-1.5 rotate-45 ${
                        isSelected
                          ? 'bg-secondary-container ring-2 ring-surface'
                          : isLost
                          ? 'bg-error'
                          : 'bg-tertiary-container'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Sheet / Desktop Side Panel */}
          <div className="lg:col-span-4 relative -mt-6 lg:mt-0 z-20 bg-surface lg:bg-surface-container-low rounded-t-3xl lg:rounded-2xl shadow-[0_-8px_30px_rgba(19,27,46,0.12)] lg:shadow-sm pt-2 lg:pt-4 pb-6 flex flex-col lg:max-h-[580px]">
            <div className="w-full flex justify-center py-2 lg:hidden">
              <div className="w-12 h-1.5 rounded-full bg-surface-container-highest" />
            </div>

            <div className="px-4 flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-fixed text-on-primary-fixed shrink-0">
                  <span className="material-symbols-outlined text-[16px]">
                    pin_drop
                  </span>
                </span>
                <div>
                  <h3 className="text-[14px] font-semibold text-on-surface leading-tight">
                    {filteredPets.length} animais no raio de {radiusKm} km
                  </h3>
                  <p className="text-[12px] text-on-surface-variant truncate">
                    {neighborhood.split(',')[0]} e arredores
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSortBy((s) => (s === 'recent' ? 'distance' : 'recent'))
                }
                className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-bold flex items-center gap-1 active:scale-95 transition-transform shrink-0"
              >
                <span>
                  {sortBy === 'recent' ? 'Mais recentes' : 'Mais próximos'}
                </span>
                <span className="material-symbols-outlined text-[14px]">
                  sort
                </span>
              </button>
            </div>

            <div className="flex lg:flex-col items-stretch gap-2.5 overflow-x-auto lg:overflow-y-auto no-scrollbar px-4 pb-2">
              {filteredPets.map((pet) => {
                const isSelected = selectedPet?.id === pet.id;
                const isLost = pet.status === 'lost';
                return (
                  <article
                    key={pet.id}
                    onClick={() => setSelectedPinId(pet.id)}
                    className={`flex-shrink-0 w-72 lg:w-full bg-surface-container-lowest rounded-2xl p-2.5 shadow-md flex flex-col gap-2 transition-all cursor-pointer ${
                      isSelected ? 'ring-2 ring-secondary-container' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                        <SafeImage
                          src={pet.photos[0]}
                          alt={pet.name}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-1 left-1 px-1.5 py-0.5 rounded-md text-[9px] tracking-wider uppercase font-bold shadow-xs ${
                            isLost
                              ? 'bg-error text-on-error'
                              : 'bg-tertiary-container text-on-tertiary'
                          }`}
                        >
                          {isLost ? 'Perdido' : 'Encontrado'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[16px] font-bold text-on-surface truncate">
                            {pet.name}
                          </h4>
                          <span
                            className={`text-[11px] font-bold shrink-0 ${
                              isLost ? 'text-secondary-container' : 'text-tertiary'
                            }`}
                          >
                            {pet.distanceKm < 1
                              ? `${Math.round(pet.distanceKm * 1000)}m`
                              : `${pet.distanceKm} km`}
                          </span>
                        </div>
                        <p className="text-[12px] text-on-surface-variant truncate">
                          {pet.gender} • {pet.breed}
                        </p>
                        <div className="flex items-center gap-1 mt-1 text-[11px] font-bold text-primary">
                          <span className="material-symbols-outlined text-[14px]">
                            {isLost ? 'location_on' : 'home_pin'}
                          </span>
                          <span className="truncate">
                            {pet.lastSeenLocation}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 gap-2">
                      <span className="text-[11px] text-outline flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[13px]">
                          schedule
                        </span>
                        {pet.timeLabel}
                      </span>
                      <div
                        className="flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {isLost ? (
                          <button
                            type="button"
                            onClick={() => onOpenSighting(pet)}
                            className="px-3 py-1 rounded-full bg-secondary-container text-surface-container-lowest text-[11px] font-bold active:scale-95 transition-all shadow-xs"
                          >
                            Eu Vi!
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onStartChatForPet(pet)}
                            className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-bold active:scale-95 transition-all shadow-xs"
                          >
                            É meu Pet!
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={`Compartilhar ${pet.name}`}
                          onClick={() => onSharePet(pet)}
                          className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant active:scale-90"
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            share
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mx-4 mt-2 flex items-center gap-1.5 bg-surface-container-lowest lg:bg-surface-container py-2 px-3 rounded-xl text-outline text-[11px]">
              <span className="material-symbols-outlined text-[16px] text-secondary">
                verified_user
              </span>
              <span className="truncate">
                Alerta georreferenciado em tempo real pela rede solidária RePaw.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Advanced Filter Action Button (Mobile Bottom Right) */}
      <div className="fixed bottom-24 right-4 z-40 lg:hidden">
        <button
          type="button"
          onClick={onOpenAdvancedFilters}
          aria-label="Abrir filtros avançados de busca"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary shadow-[0_8px_20px_-2px_rgba(0,74,198,0.4)] active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-[20px]">
            filter_alt
          </span>
          <span className="text-[12px] font-bold">Filtros</span>
          <span className="w-5 h-5 rounded-full bg-surface-container-lowest text-primary text-[11px] font-bold flex items-center justify-center shadow-xs">
            {activeFiltersCount || 3}
          </span>
        </button>
      </div>
    </div>
  );
};
