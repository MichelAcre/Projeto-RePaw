import React, { useState } from 'react';
import { ANNOUNCE_SAMPLE_PHOTO, DETAIL_MAP_IMAGE } from '../data/mockData';
import { Pet, PetGender, PetSize, PetSpecies } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AnnouncePetScreenProps {
  initialType: 'lost' | 'found';
  onPublish: (pet: Pet) => void;
  onBack: () => void;
}

export const AnnouncePetScreen: React.FC<AnnouncePetScreenProps> = ({
  initialType,
  onPublish,
  onBack,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [type, setType] = useState<'lost' | 'found'>(initialType);
  const [photos, setPhotos] = useState<string[]>([ANNOUNCE_SAMPLE_PHOTO]);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('dog');
  const [size, setSize] = useState<PetSize>('Médio');
  const [gender, setGender] = useState<PetGender>('Macho');
  const [features, setFeatures] = useState('');
  const [breed, setBreed] = useState('Sem raça definida (SRD)');
  const [color, setColor] = useState('Caramelo e branco');
  const [location, setLocation] = useState(
    'Perdizes, próximo à Praça Benedito Calixto'
  );
  const [dateSeen, setDateSeen] = useState('2026-11-30');
  const [timeSeen, setTimeSeen] = useState('14:30');
  const [hasReward, setHasReward] = useState(false);
  const [collarInfo, setCollarInfo] = useState('');
  const [tutorMessage, setTutorMessage] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((prev) => [...prev.slice(0, 4), reader.result as string]);
      }
    };
    reader.readAsDataURL(file);
  };

  const fillCurrentLocation = () => {
    setLocation('Localização Atual (Rua Harmonia, Vila Madalena - SP)');
  };

  const handlePublish = () => {
    const finalName =
      name.trim() ||
      (type === 'lost' ? 'Pet Sem Nome' : 'Pet Encontrado na Região');
    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      name: finalName,
      status: type,
      species,
      speciesLabel:
        species === 'dog'
          ? gender === 'Fêmea'
            ? 'Cadela'
            : 'Cão'
          : species === 'cat'
          ? gender === 'Fêmea'
            ? 'Gata'
            : 'Gato'
          : 'Pet',
      breed: breed.trim() || 'Sem raça definida (SRD)',
      gender,
      size,
      sizeDetail:
        size === 'Pequeno'
          ? 'Pequeno (até 8kg)'
          : size === 'Médio'
          ? 'Médio (12kg)'
          : 'Grande (+20kg)',
      age: 'Não informada',
      neutered: 'Não informado',
      color: color.trim() || 'Não informada',
      subtitle:
        features.trim().slice(0, 56) ||
        `${species === 'dog' ? 'Cão' : species === 'cat' ? 'Gato' : 'Pet'} ${
          type === 'lost' ? 'desaparecido' : 'encontrado'
        } na região`,
      neighborhood: location.split(',')[0].trim() || 'Vila Madalena',
      distanceKm: 0.4,
      distanceLabel: `${location.split(',')[0].trim() || 'Perto'} • 400m`,
      timeLabel: `Hoje às ${timeSeen}`,
      badgeNote: hasReward
        ? 'Recompensa oferecida'
        : collarInfo.trim() || 'Alerta recém-publicado',
      badgeIcon: hasReward ? 'verified' : 'pets',
      hasReward,
      collar: collarInfo.trim() || undefined,
      photos: photos.length > 0 ? photos : [ANNOUNCE_SAMPLE_PHOTO],
      tutorName: 'Ana Clara Martins',
      tutorVerified: true,
      distinctiveMarks:
        features.trim() ||
        'Características detalhadas pelo anunciante no momento do cadastro.',
      lastSeenLocation: location,
      lastSeenMapImage: DETAIL_MAP_IMAGE,
      tutorMessage:
        tutorMessage.trim() ||
        `"Publicado em ${dateSeen} às ${timeSeen}. Qualquer informação segura pelo chat do RePaw ajuda muito!"`,
      mapPin: { top: '49%', left: '38%' },
      isMine: true,
      isUrgent: type === 'lost',
      views: 1,
      shares: 0,
      contacts: 0,
      sightings: [],
    };
    onPublish(newPet);
  };

  const stepLabels: Record<1 | 2 | 3, string> = {
    1: 'Identificação do Pet',
    2: 'Segurança e Detalhes',
    3: 'Revisão e Publicar',
  };

  return (
    <div className="flex flex-col w-full max-w-3xl mx-auto pb-12 md:px-6">
      {/* Desktop Back Bar */}
      <div className="hidden md:flex items-center justify-between pt-4 pb-2">
        <button
          type="button"
          onClick={step === 1 ? onBack : () => setStep((s) => (s - 1) as 1 | 2)}
          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[20px]">
            arrow_back
          </span>
          <span>{step === 1 ? 'Cancelar e voltar' : 'Voltar ao passo anterior'}</span>
        </button>
      </div>

      {/* Progress Tracker */}
      <div className="px-4 md:px-6 pt-4 pb-3 bg-surface-container-lowest shadow-sm md:rounded-2xl md:mt-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary font-bold text-[12px]">
              {step}
            </span>
            <span className="text-[14px] text-primary font-bold">
              Passo {step} de 3
            </span>
          </div>
          <span className="text-[12px] text-on-surface-variant font-medium">
            {stepLabels[step]}
          </span>
        </div>
        <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden flex">
          <div
            className="bg-primary h-full rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <div className="px-4 md:px-0 flex flex-col gap-5 pt-5">
          {/* Header Message */}
          <div className="flex flex-col gap-1.5">
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
              <span className="material-symbols-outlined text-[16px] text-secondary material-symbols-filled">
                favorite
              </span>
              <span>Estamos aqui com você</span>
            </div>
            <h2 className="text-[24px] text-on-surface tracking-tight font-extrabold">
              O que aconteceu com seu amigo de quatro patas?
            </h2>
            <p className="text-[14px] text-on-surface-variant">
              Escolha a opção que melhor descreve o momento para acionarmos a rede certa no seu bairro.
            </p>
          </div>

          {/* Mode Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType('lost')}
              className={`text-left relative rounded-xl p-4 transition-all duration-200 bg-surface-container-lowest ${
                type === 'lost'
                  ? 'shadow-md ring-2 ring-primary'
                  : 'shadow-sm opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="w-12 h-12 rounded-xl bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[28px] material-symbols-filled">
                    pets
                  </span>
                </div>
                {type === 'lost' && (
                  <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      check
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-2.5">
                <h3 className="text-[18px] text-on-surface font-bold">
                  Perdi meu animal
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  Meu bichinho fugiu ou sumiu de casa. Quero alertar quem está perto agora mesmo.
                </p>
              </div>
              <div className="mt-2.5 inline-flex items-center gap-1.5 text-error text-[11px] font-semibold">
                <span className="w-2 h-2 rounded-full bg-error animate-ping" />
                <span>Alerta prioritário no raio local</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setType('found')}
              className={`text-left relative rounded-xl p-4 transition-all duration-200 bg-surface-container-lowest ${
                type === 'found'
                  ? 'shadow-md ring-2 ring-primary'
                  : 'shadow-sm opacity-90 hover:opacity-100'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="w-12 h-12 rounded-xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[28px] material-symbols-filled">
                    volunteer_activism
                  </span>
                </div>
                {type === 'found' && (
                  <div className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      check
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-2.5">
                <h3 className="text-[18px] text-on-surface font-bold">
                  Encontrei um animal
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  Vi ou resgatei um pet sozinho na rua e quero achar o tutor dele o mais rápido possível.
                </p>
              </div>
            </button>
          </div>

          {/* Photos Upload Section */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="text-[18px] text-on-surface font-bold">
                  Fotos do Animal
                </h4>
                <p className="text-[12px] text-on-surface-variant">
                  Fotos nítidas aumentam em até 80% as chances de reconhecimento
                </p>
              </div>
              <span className="text-[11px] font-bold bg-surface-container px-2.5 py-1 rounded-full text-on-surface-variant shrink-0">
                {photos.length} de 5
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="relative col-span-2 aspect-[4/3] rounded-lg overflow-hidden shadow-sm bg-surface-container">
                <SafeImage
                  src={photos[0]}
                  alt="Foto principal do pet"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-bold shadow">
                  Foto Principal
                </span>
                {photos.length > 0 && (
                  <button
                    type="button"
                    aria-label="Remover foto"
                    onClick={() => setPhotos((prev) => prev.slice(1))}
                    className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-surface-container-lowest/85 backdrop-blur-sm text-error flex items-center justify-center shadow"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      delete
                    </span>
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex-1 flex flex-col items-center justify-center rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer text-center p-2">
                  <input
                    accept="image/*"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    add_a_photo
                  </span>
                  <span className="text-[11px] text-primary font-bold mt-1 leading-tight">
                    + Foto
                  </span>
                </label>
                <div className="flex-1 rounded-lg bg-surface-container-low flex flex-col items-center justify-center text-outline-variant overflow-hidden">
                  {photos[1] ? (
                    <SafeImage
                      src={photos[1]}
                      alt="Foto secundária"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px]">
                        photo_camera_back
                      </span>
                      <span className="text-[11px] font-bold">Vazio</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <label className="cursor-pointer flex items-center justify-center gap-1.5 w-full py-2.5 rounded-full bg-surface-container-low text-primary text-[12px] font-bold hover:bg-surface-container transition-all">
              <input
                accept="image/*"
                type="file"
                onChange={handleFileChange}
                className="hidden"
              />
              <span className="material-symbols-outlined text-[20px]">
                add_circle
              </span>
              <span>Adicionar mais fotos (até 5)</span>
            </label>
          </div>

          {/* Animal Core Details */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-4">
            <h4 className="text-[18px] text-on-surface font-bold">
              Características Principais
            </h4>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="petName"
                className="text-[12px] text-on-surface font-bold"
              >
                Nome do Pet
              </label>
              <div className="relative">
                <input
                  id="petName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Thor (ou deixe em branco se não souber)"
                  className="w-full h-12 rounded-xl bg-surface-container-low pl-4 pr-10 text-[14px] text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <span className="material-symbols-outlined absolute right-3 top-3 text-outline-variant text-[22px]">
                  badge
                </span>
              </div>
            </div>

            {/* Species Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-[12px] text-on-surface font-bold">
                Espécie
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ['dog', 'Cachorro', 'pets'],
                    ['cat', 'Gato', 'sound_detection_dog_barking'],
                    ['other', 'Outro', 'cruelty_free'],
                  ] as const
                ).map(([val, label, icon]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSpecies(val)}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-[12px] transition-transform active:scale-95 ${
                      species === val
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'bg-surface-container-low text-on-surface font-semibold'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {icon}
                    </span>
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-[12px] text-on-surface font-bold">
                Porte Aproximado
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ['Pequeno', 'Até 8kg'],
                    ['Médio', '8 a 20kg'],
                    ['Grande', '+20kg'],
                  ] as const
                ).map(([val, sub]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSize(val)}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-center transition-all ${
                      size === val
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-on-surface'
                    }`}
                  >
                    <span className="text-[12px] font-bold">{val}</span>
                    <span
                      className={`text-[11px] ${
                        size === val
                          ? 'text-on-primary-container'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Gender Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-[12px] text-on-surface font-bold">
                Sexo
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['Macho', 'Fêmea', 'Não sei'] as const).map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setGender(val)}
                    className={`py-2 rounded-full text-[12px] transition-all ${
                      gender === val
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'bg-surface-container-low text-on-surface font-semibold'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="petFeatures"
                className="text-[12px] text-on-surface font-bold"
              >
                Características Marcantes
              </label>
              <textarea
                id="petFeatures"
                rows={3}
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                placeholder="Descreva cor dos pelos, manchas específicas, coleira, cicatrizes ou comportamento..."
                className="w-full rounded-xl bg-surface-container-low p-3.5 text-[14px] text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
          </div>

          {/* Location & Time Section */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[24px]">
                location_on
              </span>
              <h4 className="text-[18px] text-on-surface font-bold">
                Onde e Quando foi visto?
              </h4>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="locationInput"
                className="text-[12px] text-on-surface font-bold"
              >
                Ponto de Referência ou Bairro
              </label>
              <div className="relative">
                <input
                  id="locationInput"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-12 rounded-xl bg-surface-container-low pl-10 pr-4 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <span className="material-symbols-outlined absolute left-3 top-3 text-secondary text-[20px]">
                  near_me
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={fillCurrentLocation}
              className="inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-surface-container text-primary text-[12px] font-bold self-start active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">
                my_location
              </span>
              <span>Usar minha localização atual</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="dateSeen"
                  className="text-[12px] text-on-surface font-bold"
                >
                  Data do Ocorrido
                </label>
                <input
                  id="dateSeen"
                  type="date"
                  value={dateSeen}
                  onChange={(e) => setDateSeen(e.target.value)}
                  className="w-full h-11 rounded-xl bg-surface-container-low px-3 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="timeSeen"
                  className="text-[12px] text-on-surface font-bold"
                >
                  Horário Aproximado
                </label>
                <input
                  id="timeSeen"
                  type="time"
                  value={timeSeen}
                  onChange={(e) => setTimeSeen(e.target.value)}
                  className="w-full h-11 rounded-xl bg-surface-container-low px-3 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Security & Privacy Reassurance Notice */}
          <div className="bg-surface-container-high rounded-xl p-4 flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[20px]">
                shield
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-on-surface font-bold">
                Contato Protegido RePaw
              </span>
              <p className="text-[12px] text-on-surface-variant mt-0.5">
                Seu telefone pessoal não fica visível publicamente. Todas as mensagens são intermediadas pelo chat seguro contra golpes de resgate.
              </p>
            </div>
          </div>

          {/* Next Step CTA */}
          <div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-4 px-6 rounded-full bg-secondary-container text-on-secondary text-[14px] font-bold shadow-lg shadow-secondary/20 hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Continuar para Detalhes e Segurança</span>
              <span className="material-symbols-outlined text-[22px]">
                arrow_forward
              </span>
            </button>
            <p className="text-center text-[12px] text-on-surface-variant mt-2">
              Sem custos. Nossa comunidade voluntária será notificada imediatamente.
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="px-4 md:px-0 flex flex-col gap-5 pt-5">
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-4">
            <h3 className="text-[18px] font-bold text-on-surface">
              Informações Complementares
            </h3>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                Raça ou Padrão
              </span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                Cor predominante
              </span>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                Coleira ou identificação (opcional)
              </span>
              <input
                type="text"
                value={collarInfo}
                onChange={(e) => setCollarInfo(e.target.value)}
                placeholder="Ex: Coleira azul sem placa, possui microchip..."
                className="h-11 px-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-bold text-on-surface">
                Relato para a vizinhança
              </span>
              <textarea
                rows={3}
                value={tutorMessage}
                onChange={(e) => setTutorMessage(e.target.value)}
                placeholder="Conte como o pet se comporta, se tem medo de fogos ou se aceita petiscos..."
                className="p-3.5 rounded-xl bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </label>

            {type === 'lost' && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <div>
                  <span className="text-[13px] font-bold text-on-surface block">
                    Oferecer recompensa simbólica
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Nunca faça pagamentos adiantados antes do reencontro presencial.
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hasReward}
                  onClick={() => setHasReward((r) => !r)}
                  className={`w-12 h-7 rounded-full p-0.5 transition-colors shrink-0 ${
                    hasReward ? 'bg-primary-container' : 'bg-surface-variant'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full bg-surface-container-lowest block transition-transform shadow-sm ${
                      hasReward ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 h-12 rounded-full bg-surface-container text-on-surface font-bold text-[14px]"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex-[1.6] h-12 rounded-full bg-primary text-on-primary font-bold text-[14px] shadow-md flex items-center justify-center gap-1.5"
            >
              <span>Revisar Anúncio</span>
              <span className="material-symbols-outlined text-[20px]">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="px-4 md:px-0 flex flex-col gap-5 pt-5">
          <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md">
            <div className="relative h-52 bg-surface-container">
              <SafeImage
                src={photos[0]}
                alt="Pré-visualização do anúncio"
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold ${
                  type === 'lost'
                    ? 'bg-error text-on-error'
                    : 'bg-tertiary-container text-on-tertiary'
                }`}
              >
                {type === 'lost' ? 'PERDIDO' : 'ENCONTRADO'}
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-inverse-surface/80 text-inverse-on-surface text-[11px] font-bold">
                {location.split(',')[0]}
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-[20px] font-bold text-on-surface">
                {name.trim() ||
                  (type === 'lost' ? 'Pet Perdido' : 'Pet Encontrado')}
              </h3>
              <p className="text-[13px] text-on-surface-variant">
                {species === 'dog'
                  ? 'Cachorro'
                  : species === 'cat'
                  ? 'Gato'
                  : 'Outro'}{' '}
                • {breed} • {gender} • Porte {size}
              </p>
              <p className="text-[13px] text-on-surface leading-relaxed bg-surface-container-low p-3 rounded-xl">
                {features.trim() ||
                  'Sem características adicionais informadas.'}
              </p>
              <div className="flex items-center gap-2 text-[12px] text-primary font-semibold">
                <span className="material-symbols-outlined text-[16px]">
                  location_on
                </span>
                <span>
                  {location} • {dateSeen} às {timeSeen}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 h-12 rounded-full bg-surface-container text-on-surface font-bold text-[14px]"
            >
              Editar
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="flex-[1.8] h-12 rounded-full bg-secondary-container text-on-secondary font-bold text-[14px] shadow-lg flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                campaign
              </span>
              <span>Publicar Alerta Agora</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
