export type RouteId =
  | 'inicio'
  | 'explorar'
  | 'anunciar-pet'
  | 'mensagens'
  | 'perfil'
  | 'pet-detalhes'
  | 'conversa'
  | 'meus-anuncios'
  | 'privacidade'
  | 'compromisso'
  | 'como-nos-mantemos'
  | 'moderacao';

export type PetStatus = 'lost' | 'found' | 'reunited';
export type PetSpecies = 'dog' | 'cat' | 'other';
export type PetSize = 'Pequeno' | 'Médio' | 'Grande';
export type PetGender = 'Macho' | 'Fêmea' | 'Não sei';

export interface Sighting {
  id: string;
  author: string;
  location: string;
  time: string;
  note: string;
}

export interface Pet {
  id: string;
  name: string;
  status: PetStatus;
  species: PetSpecies;
  speciesLabel: string;
  breed: string;
  gender: PetGender;
  size: PetSize;
  sizeDetail: string;
  age: string;
  neutered: string;
  color: string;
  subtitle: string;
  neighborhood: string;
  distanceKm: number;
  distanceLabel: string;
  timeLabel: string;
  badgeNote: string;
  badgeIcon: string;
  hasReward?: boolean;
  collar?: string;
  photos: string[];
  tutorName: string;
  tutorVerified: boolean;
  distinctiveMarks: string;
  lastSeenLocation: string;
  lastSeenMapImage: string;
  tutorMessage: string;
  mapPin: {
    top: string;
    left: string;
  };
  isMine?: boolean;
  isUrgent?: boolean;
  views?: number;
  shares?: number;
  contacts?: number;
  reunitedDate?: string;
  sightings?: Sighting[];
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  senderName: string;
  text: string;
  time: string;
  read?: boolean;
  image?: string;
  imageLocation?: string;
  isConfirmedBadge?: boolean;
}

export interface Conversation {
  id: string;
  contactName: string;
  contactAvatar?: string;
  contactInitials?: string;
  isVerified: boolean;
  isOnline: boolean;
  roleTag?: string;
  clinicName?: string;
  petId: string;
  petName: string;
  petStatus: PetStatus;
  petBreed: string;
  petLocation: string;
  petPhoto: string;
  neighborhoodTag?: string;
  lastMessage: string;
  lastTime: string;
  unread: boolean;
  type: 'lost' | 'found' | 'general';
  photoCountNote?: string;
  deliveryStatus?: string;
  suggestedMeetingPoint?: string;
  messages: ChatMessage[];
}

export interface ModerationCase {
  id: string;
  protocol: string;
  category: 'suspicious' | 'chat' | 'ownership';
  priorityLabel: string;
  priorityTone: 'error' | 'primary' | 'secondary';
  title: string;
  subtitle: string;
  image?: string;
  tags: { label: string; tone: 'error' | 'neutral' | 'primary' | 'tertiary' }[];
  reasonTitle: string;
  reasonText: string;
  visionNote?: string;
  quoteText?: string;
  infractionText?: string;
  evidences?: { icon: string; label: string }[];
  status: 'pending' | 'resolved' | 'hidden' | 'observing';
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  icon: string;
  tone: 'primary' | 'secondary' | 'tertiary' | 'error';
  targetRoute: RouteId;
  petId?: string;
  conversationId?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  neighborhood: string;
  memberSince: string;
  avatar: string;
  verified: boolean;
  supportersCount: number;
  profileVisible: boolean;
  proximityAlerts: boolean;
}
