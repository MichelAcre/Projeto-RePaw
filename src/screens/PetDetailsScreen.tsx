import React, { useState } from 'react';
import { Pet } from '../types';
import { SafeImage } from '../components/SafeImage';

interface PetDetailsScreenProps {
  pet: Pet;
  isFavorite: boolean;
  onToggleFavorite: (petId: string) => void;
  onBack: () => void;
  onOpenSighting: (pet: Pet) => void;
  onStartChat: (pet: Pet) => void;
  onShare: (pet: Pet) => void;
}

export const PetDetailsScreen: React.FC<PetDetailsScreenProps> = ({
  pet,
  isFavorite,
  onToggleFavorite,
  onBack,
  onOpenSighting,
  onStartChat,
  onShare,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const photos = pet.photos.length > 0 ? pet.photos : [''];
  const isLost = pet.status === 'lost';

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto md:px-6 pb-32 md:pb-12">
      {/* Desktop Back Bar */}
      <div className="hidden md:flex items-center justify-between py-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[20px]">
            arrow_back
          </span>
          <span>Voltar para a descoberta</span>
        </button>
        <span className="text-[12px] text-outline font-semibold">
          ID do Alerta: #{pet.id.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8 items-start">
        {/* Left Column: Photo Carousel + Map */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="relative w-full overflow-hidden bg-surface-container-high rounded-b-xl md:rounded-2xl shadow-sm">
            <div
              className="flex transition-transform duration-300 ease-out w-full"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {photos.map((photo, idx) => (
                <div
                  key={idx}
                  className="w-full shrink-0 relative aspect-square sm:aspect-[4/3] max-h-[420px]"
                >
                  <SafeImage
                    src={photo}
                    alt={`${pet.name} - foto ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Floating Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-[12px] shadow-sm pointer-events-auto ${
                    isLost
                      ? 'bg-error-container text-on-error-container'
                      : 'bg-tertiary-container text-on-tertiary'
                  }`}
                >
                  {isLost && (
                    <span className="w-2 h-2 rounded-full bg-error animate-ping" />
                  )}
                  {isLost ? 'PERDIDO' : 'ENCONTRADO'}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-semibold text-[12px] shadow-sm pointer-events-auto">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    schedule
                  </span>
                  {pet.timeLabel}
                </span>
              </div>
              <button
                type="button"
                aria-label="Favoritar pet"
                onClick={() => onToggleFavorite(pet.id)}
                className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface shadow-sm flex items-center justify-center pointer-events-auto active:scale-90 transition-transform"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite
                      ? 'text-error material-symbols-filled'
                      : 'text-secondary'
                  }`}
                >
                  {isFavorite ? 'favorite' : 'favorite_border'}
                </span>
              </button>
            </div>

            {/* Slide Arrows & Dots */}
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={() =>
                    setSlideIndex(
                      (i) => (i - 1 + photos.length) % photos.length
                    )
                  }
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md items-center justify-center text-on-surface shadow-md hover:bg-surface"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Próxima foto"
                  onClick={() => setSlideIndex((i) => (i + 1) % photos.length)}
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md items-center justify-center text-on-surface shadow-md hover:bg-surface"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_right
                  </span>
                </button>
                <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5">
                  {photos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Ir para foto ${idx + 1}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        slideIndex === idx
                          ? 'w-6 bg-surface-container-lowest'
                          : 'w-2 bg-surface-container-lowest/60'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Protected Location Map (shown here on desktop, below attributes on mobile) */}
          <div className="hidden lg:flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  location_on
                </span>
                Último local visto
              </h3>
              <span className="text-[11px] font-bold text-outline flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  lock
                </span>
                Raio Protegido
              </span>
            </div>
            <div className="relative w-full h-52 rounded-2xl overflow-hidden shadow-sm bg-surface-container">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${pet.lastSeenMapImage}')` }}
              />
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 rounded-full border-2 border-primary/40 bg-primary/15 animate-pulse flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary shadow-lg flex items-center justify-center text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-2 left-2 right-2 bg-surface/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-sm flex items-center justify-between">
                <p className="text-[12px] text-on-surface truncate pr-2">
                  {pet.lastSeenLocation}
                </p>
                <span className="text-[11px] text-primary font-bold shrink-0">
                  ~{Math.round(pet.distanceKm * 1000)}m
                </span>
              </div>
            </div>
            <p className="text-[12px] text-on-surface-variant flex items-center gap-1 px-1">
              <span className="material-symbols-outlined text-[14px]">
                info
              </span>
              Por segurança e privacidade, a localização exata da residência é mantida em sigilo.
            </p>
          </div>
        </div>

        {/* Right Column: Details, Attributes, Sightings, Actions */}
        <div className="lg:col-span-6 px-4 md:px-0 pt-5 lg:pt-0 flex flex-col gap-5">
          {/* Header & Proximity */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-[26px] font-bold text-on-surface tracking-tight">
                {pet.name}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-semibold text-[12px] shrink-0">
                <span className="material-symbols-outlined text-[16px]">
                  near_me
                </span>
                {pet.distanceKm < 1
                  ? `${Math.round(pet.distanceKm * 1000)}m de você`
                  : `${pet.distanceKm}km de você`}
              </span>
            </div>
            <p className="text-[16px] text-on-surface-variant">{pet.subtitle}</p>

            {/* Tutor Info */}
            <div className="flex items-center gap-2.5 pt-2">
              <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">
                  person
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[12px] text-on-surface font-semibold truncate">
                  Tutor: {pet.tutorName}
                </span>
                <span className="text-[12px] text-tertiary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">
                    verified
                  </span>
                  Identidade verificada pela comunidade
                </span>
              </div>
            </div>
          </div>

          {/* 6-Attribute Modular Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[
              { icon: 'pets', label: 'Espécie', value: pet.speciesLabel, tone: 'text-primary' },
              { icon: 'straighten', label: 'Porte', value: pet.sizeDetail, tone: 'text-primary' },
              {
                icon: pet.gender === 'Fêmea' ? 'female' : 'male',
                label: 'Sexo',
                value: pet.gender,
                tone: 'text-primary',
              },
              { icon: 'cake', label: 'Idade', value: pet.age, tone: 'text-primary' },
              {
                icon: 'check_circle',
                label: 'Castrado',
                value: pet.neutered,
                tone: 'text-tertiary',
              },
              { icon: 'palette', label: 'Cor Base', value: pet.color, tone: 'text-secondary' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-surface-container-low rounded-xl p-2.5 flex items-center gap-2.5"
              >
                <div
                  className={`w-9 h-9 rounded-full bg-surface-container flex items-center justify-center shrink-0 ${item.tone}`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] text-on-surface-variant">
                    {item.label}
                  </span>
                  <span className="text-[13px] text-on-surface font-semibold truncate">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Sinais Particulares */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-secondary text-[12px] uppercase tracking-wider font-bold">
              <span className="material-symbols-outlined text-[18px]">
                emergency
              </span>
              Sinais Particulares para Reconhecimento
            </div>
            <p className="text-[14px] text-on-surface leading-relaxed">
              {pet.distinctiveMarks}
            </p>
          </div>

          {/* Mobile Protected Location Map */}
          <div className="flex lg:hidden flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  location_on
                </span>
                Último local visto
              </h3>
              <span className="text-[11px] font-bold text-outline flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  lock
                </span>
                Raio Protegido
              </span>
            </div>
            <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-sm bg-surface-container">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${pet.lastSeenMapImage}')` }}
              />
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 rounded-full border-2 border-primary/40 bg-primary/15 animate-pulse flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary shadow-lg flex items-center justify-center text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-2 left-2 right-2 bg-surface/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-sm flex items-center justify-between">
                <p className="text-[12px] text-on-surface truncate pr-2">
                  {pet.lastSeenLocation}
                </p>
                <span className="text-[11px] text-primary font-bold shrink-0">
                  ~{Math.round(pet.distanceKm * 1000)}m
                </span>
              </div>
            </div>
            <p className="text-[12px] text-on-surface-variant flex items-center gap-1 px-1">
              <span className="material-symbols-outlined text-[14px]">
                info
              </span>
              Por segurança e privacidade, a localização exata da residência é mantida em sigilo.
            </p>
          </div>

          {/* Mensagem do Tutor */}
          <div className="flex flex-col gap-1.5 bg-surface-container-low rounded-xl p-4">
            <h3 className="text-[18px] font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">
                forum
              </span>
              Mensagem do Tutor
            </h3>
            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              {pet.tutorMessage}
            </p>
          </div>

          {/* Sightings Timeline if any */}
          {pet.sightings && pet.sightings.length > 0 && (
            <div className="flex flex-col gap-2 bg-surface-container-lowest rounded-xl p-4 shadow-sm">
              <h3 className="text-[15px] font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  timeline
                </span>
                Avistamentos recentes ({pet.sightings.length})
              </h3>
              <div className="flex flex-col gap-2">
                {pet.sightings.map((s) => (
                  <div
                    key={s.id}
                    className="p-2.5 rounded-lg bg-surface-container-low flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-bold text-on-surface">
                        {s.location}
                      </span>
                      <span className="text-outline">{s.time}</span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant">
                      {s.note}
                    </p>
                    <span className="text-[11px] text-primary font-semibold">
                      Enviado por {s.author}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dica de Segurança */}
          <div className="bg-secondary-fixed/50 rounded-xl p-4 flex gap-3 items-start">
            <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[18px]">
                verified_user
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[14px] text-on-secondary-fixed font-bold">
                Dica de Segurança RePaw
              </h4>
              <p className="text-[12px] text-on-secondary-fixed-variant leading-snug">
                Nunca faça pagamentos antecipados de supostas recompensas ou frete. Sempre marque encontros em locais públicos movimentados e confirme marcas corporais exclusivas antes de qualquer entrega.
              </p>
            </div>
          </div>

          {/* Desktop Inline Action Bar */}
          <div className="hidden md:flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onOpenSighting(pet)}
              className="flex-1 h-12 rounded-full bg-surface-container-highest text-on-surface font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-surface-variant active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-primary text-[20px]">
                visibility
              </span>
              <span>Eu Vi o {pet.name.split(' ')[0]}</span>
            </button>
            <button
              type="button"
              onClick={() => onStartChat(pet)}
              className="flex-[1.4] h-12 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[14px] shadow-md flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                chat
              </span>
              <span>Falar com Tutor</span>
            </button>
            <button
              type="button"
              aria-label="Compartilhar anúncio"
              onClick={() => onShare(pet)}
              className="w-12 h-12 rounded-full bg-surface-container text-on-surface flex items-center justify-center shrink-0 hover:bg-surface-variant active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                share
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-xl shadow-[0_-4px_20px_rgba(19,27,46,0.08)] px-4 py-2.5 pb-safe">
        <div className="flex items-center gap-2 w-full">
          <button
            type="button"
            onClick={() => onOpenSighting(pet)}
            className="flex-1 h-12 rounded-full bg-surface-container-highest text-on-surface font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all hover:bg-surface-variant"
          >
            <span className="material-symbols-outlined text-primary text-[20px]">
              visibility
            </span>
            <span>Eu Vi o {pet.name.split(' ')[0]}</span>
          </button>
          <button
            type="button"
            onClick={() => onStartChat(pet)}
            className="flex-[1.4] h-12 rounded-full bg-secondary-container text-on-secondary-container font-bold text-[13px] shadow-md flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all hover:brightness-105"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Falar com Tutor</span>
          </button>
          <button
            type="button"
            aria-label="Compartilhar anúncio"
            onClick={() => onShare(pet)}
            className="w-12 h-12 rounded-full bg-surface-container text-on-surface flex items-center justify-center shrink-0 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
              share
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
