import React, { useState } from 'react';
import { AI_MATCH_DATA, NEIGHBORHOODS } from '../data/mockData';
import { NotificationItem, Pet, RouteId } from '../types';
import { SafeImage } from './SafeImage';

interface RegionModalProps {
  open: boolean;
  currentNeighborhood: string;
  radiusKm: number;
  onClose: () => void;
  onSelect: (neighborhood: string, radiusKm: number) => void;
}

export const RegionModal: React.FC<RegionModalProps> = ({
  open,
  currentNeighborhood,
  radiusKm,
  onClose,
  onSelect,
}) => {
  const [selected, setSelected] = useState(currentNeighborhood);
  const [radius, setRadius] = useState(radiusKm);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-on-surface">
              Região e Raio de Busca
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              Personalize alertas da rede solidária no seu bairro
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
          {NEIGHBORHOODS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSelected(n)}
              className={`flex items-center justify-between p-3 rounded-xl text-left transition-all ${
                selected === n
                  ? 'bg-primary-fixed text-on-primary-fixed ring-2 ring-primary'
                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-secondary-container">
                  location_on
                </span>
                <span className="text-[14px] font-semibold">{n}</span>
              </div>
              {selected === n && (
                <span className="material-symbols-outlined text-[18px] text-primary">
                  check_circle
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-xl p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-on-surface">
              Raio de alerta
            </span>
            <span className="text-[13px] font-bold text-primary tabular-nums">
              {radius} km
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-outline">
            <span>1 km (Rua)</span>
            <span>5 km (Bairro)</span>
            <span>15 km (Região)</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelect(selected, radius);
            onClose();
          }}
          className="w-full h-12 rounded-full bg-primary hover:bg-primary-container text-on-primary font-bold text-[14px] shadow-md active:scale-[0.98] transition-all"
        >
          Aplicar Região
        </button>
      </div>
    </div>
  );
};

interface NotificationsModalProps {
  open: boolean;
  notifications: NotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (n: NotificationItem) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  open,
  notifications,
  onClose,
  onMarkAllRead,
  onSelectNotification,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[18px] font-bold text-on-surface">
              Notificações da Rede
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              Pistas, correspondências por IA e alertas próximos
            </p>
          </div>
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-[12px] font-bold text-primary hover:underline"
          >
            Marcar lidas
          </button>
        </div>

        <div className="flex flex-col gap-2.5 overflow-y-auto">
          {notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                onSelectNotification(n);
                onClose();
              }}
              className={`p-3.5 rounded-xl text-left flex items-start gap-3 transition-colors ${
                n.unread
                  ? 'bg-primary-fixed/40 hover:bg-primary-fixed/60'
                  : 'bg-surface-container-low hover:bg-surface-container'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  n.tone === 'secondary'
                    ? 'bg-secondary-fixed text-secondary'
                    : n.tone === 'tertiary'
                    ? 'bg-tertiary-fixed text-tertiary'
                    : 'bg-primary-fixed text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {n.icon}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-bold text-on-surface truncate">
                    {n.title}
                  </span>
                  <span className="text-[11px] font-semibold text-outline shrink-0">
                    {n.time}
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-0.5 leading-snug">
                  {n.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-full bg-surface-container text-on-surface font-semibold text-[14px]"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};

interface AiMatchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenPet: (petId: string) => void;
  onOpenChat: (conversationId: string) => void;
}

export const AiMatchModal: React.FC<AiMatchModalProps> = ({
  open,
  onClose,
  onOpenPet,
  onOpenChat,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4 max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-[18px]">
                psychology
              </span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                Comparação por Biometria Visual
              </h3>
              <p className="text-[12px] text-tertiary font-semibold">
                {AI_MATCH_DATA.similarity}% de similaridade identificada
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface-container-low rounded-xl p-2 flex flex-col gap-1.5">
            <div className="relative h-36 rounded-lg overflow-hidden">
              <SafeImage
                src={AI_MATCH_DATA.lostPet.photo}
                alt="Thor perdido"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-error text-on-error text-[10px] font-bold">
                Perdido
              </span>
            </div>
            <p className="text-[13px] font-bold text-on-surface">
              {AI_MATCH_DATA.lostPet.name}
            </p>
            <p className="text-[11px] text-outline">
              {AI_MATCH_DATA.lostPet.subtitle}
            </p>
          </div>

          <div className="bg-surface-container-low rounded-xl p-2 flex flex-col gap-1.5">
            <div className="relative h-36 rounded-lg overflow-hidden">
              <SafeImage
                src={AI_MATCH_DATA.foundSighting.photo}
                alt="Avistamento no Centro"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary text-[10px] font-bold">
                Encontrado
              </span>
            </div>
            <p className="text-[13px] font-bold text-on-surface">
              {AI_MATCH_DATA.foundSighting.name}
            </p>
            <p className="text-[11px] text-outline">
              {AI_MATCH_DATA.foundSighting.subtitle}
            </p>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-2.5">
          <span className="text-[12px] font-bold text-on-surface">
            Pontos Biométricos Comparados
          </span>
          {AI_MATCH_DATA.metrics.map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <div className="flex justify-between text-[12px]">
                <span className="text-on-surface-variant">{m.label}</span>
                <span className="font-bold text-tertiary tabular-nums">
                  {m.score}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div
                  className="h-full bg-tertiary-container rounded-full"
                  style={{ width: `${m.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              onOpenPet(AI_MATCH_DATA.lostPet.petId);
              onClose();
            }}
            className="h-11 rounded-full bg-surface-container-high text-on-surface font-bold text-[13px]"
          >
            Ver Anúncio de Thor
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenChat(AI_MATCH_DATA.foundSighting.conversationId);
              onClose();
            }}
            className="h-11 rounded-full bg-secondary-container text-on-secondary font-bold text-[13px] shadow-sm"
          >
            Falar com Mariana
          </button>
        </div>
      </div>
    </div>
  );
};

interface SightingModalProps {
  pet: Pet | null;
  onClose: () => void;
  onSubmitSighting: (petId: string, location: string, note: string) => void;
}

export const SightingModal: React.FC<SightingModalProps> = ({
  pet,
  onClose,
  onSubmitSighting,
}) => {
  const [location, setLocation] = useState('Av. Paulista, próximo ao Parque Trianon');
  const [note, setNote] = useState('');

  if (!pet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    onSubmitSighting(
      pet.id,
      location.trim(),
      note.trim() || 'Animal avistado na região informada.'
    );
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">
                visibility
              </span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-on-surface">
                Informar Avistamento
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                Referente a {pet.name} ({pet.breed})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-bold text-on-surface">
            Onde você viu o pet?
          </span>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] font-bold text-on-surface">
            Detalhes do avistamento
          </span>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Direção em que estava indo, comportamento, se está com coleira..."
            className="p-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
        </label>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-secondary-container text-on-secondary font-bold text-[14px] shadow-md flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">send</span>
          <span>Enviar Pista ao Tutor</span>
        </button>
      </form>
    </div>
  );
};

interface AdvancedFilterModalProps {
  open: boolean;
  speciesFilter: 'all' | 'dog' | 'cat';
  statusFilter: 'all' | 'lost' | 'found';
  maxDistance: number;
  onClose: () => void;
  onApply: (
    species: 'all' | 'dog' | 'cat',
    status: 'all' | 'lost' | 'found',
    maxDistance: number
  ) => void;
}

export const AdvancedFilterModal: React.FC<AdvancedFilterModalProps> = ({
  open,
  speciesFilter,
  statusFilter,
  maxDistance,
  onClose,
  onApply,
}) => {
  const [species, setSpecies] = useState(speciesFilter);
  const [status, setStatus] = useState(statusFilter);
  const [dist, setDist] = useState(maxDistance);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-bold text-on-surface">
            Filtros Avançados
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-bold text-on-surface">Situação</span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['all', 'Todos'],
                ['lost', 'Perdidos'],
                ['found', 'Encontrados'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatus(val)}
                className={`py-2.5 rounded-full text-[13px] font-bold transition-all ${
                  status === val
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-bold text-on-surface">Espécie</span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['all', 'Cães e Gatos'],
                ['dog', 'Cachorros'],
                ['cat', 'Gatos'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setSpecies(val)}
                className={`py-2.5 rounded-full text-[13px] font-bold transition-all ${
                  species === val
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span className="text-[12px] font-bold text-on-surface">
              Distância máxima
            </span>
            <span className="text-[12px] font-bold text-primary tabular-nums">
              Até {dist} km
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            value={dist}
            onChange={(e) => setDist(Number(e.target.value))}
            className="w-full accent-primary cursor-pointer"
          />
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              onApply('all', 'all', 10);
              onClose();
            }}
            className="flex-1 h-11 rounded-full bg-surface-container text-on-surface font-semibold text-[13px]"
          >
            Limpar
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(species, status, dist);
              onClose();
            }}
            className="flex-[1.5] h-11 rounded-full bg-primary text-on-primary font-bold text-[13px] shadow-md"
          >
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  );
};
