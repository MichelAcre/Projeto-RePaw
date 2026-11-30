/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import {
  AdvancedFilterModal,
  AiMatchModal,
  NotificationsModal,
  RegionModal,
  SightingModal,
} from './components/Modals';
import { TopBar } from './components/TopBar';
import {
  INITIAL_CONVERSATIONS,
  INITIAL_MODERATION_CASES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PETS,
  INITIAL_USER,
} from './data/mockData';
import { AnimalCommitmentScreen } from './screens/AnimalCommitmentScreen';
import { AnnouncePetScreen } from './screens/AnnouncePetScreen';
import { ChatScreen } from './screens/ChatScreen';
import { HomeScreen } from './screens/HomeScreen';
import { HowWeSustainScreen } from './screens/HowWeSustainScreen';
import { MapScreen } from './screens/MapScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { ModerationPanelScreen } from './screens/ModerationPanelScreen';
import { MyListingsScreen } from './screens/MyListingsScreen';
import { PetDetailsScreen } from './screens/PetDetailsScreen';
import { PrivacyCenterScreen } from './screens/PrivacyCenterScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import {
  Conversation,
  ModerationCase,
  NotificationItem,
  Pet,
  RouteId,
  UserProfile,
} from './types';

const TAB_ROUTES: RouteId[] = ['inicio', 'explorar', 'mensagens', 'perfil'];

export default function App() {
  const [history, setHistory] = useState<RouteId[]>(['inicio']);
  const currentRoute = history[history.length - 1];

  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [favorites, setFavorites] = useState<string[]>([
    'thor',
    'mimi',
    'bidu',
    'luna',
  ]);
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS
  );
  const [moderationCases, setModerationCases] = useState<ModerationCase[]>(
    INITIAL_MODERATION_CASES
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);

  const [selectedPetId, setSelectedPetId] = useState<string>('thor');
  const [selectedConversationId, setSelectedConversationId] =
    useState<string>('conv-mariana');
  const [announceInitialType, setAnnounceInitialType] = useState<
    'lost' | 'found'
  >('lost');

  const [neighborhood, setNeighborhood] = useState<string>(
    INITIAL_USER.neighborhood
  );
  const [radiusKm, setRadiusKm] = useState<number>(5);
  const [speciesFilter, setSpeciesFilter] = useState<'all' | 'dog' | 'cat'>(
    'all'
  );
  const [statusFilter, setStatusFilter] = useState<'all' | 'lost' | 'found'>(
    'all'
  );
  const [maxDistance, setMaxDistance] = useState<number>(10);

  const [regionModalOpen, setRegionModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [aiMatchOpen, setAiMatchOpen] = useState(false);
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);
  const [sightingTargetPet, setSightingTargetPet] = useState<Pet | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentRoute, selectedPetId, selectedConversationId]);

  const navigateTo = useCallback((route: RouteId) => {
    setHistory((prev) => {
      if (TAB_ROUTES.includes(route)) {
        return [route];
      }
      if (prev[prev.length - 1] === route) return prev;
      return [...prev, route];
    });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) return ['inicio'];
      return prev.slice(0, -1);
    });
  }, []);

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const unreadMessages = useMemo(
    () => conversations.filter((c) => c.unread).length,
    [conversations]
  );

  const selectedPet = useMemo(
    () => pets.find((p) => p.id === selectedPetId) || pets[0],
    [pets, selectedPetId]
  );

  const selectedConversation = useMemo(
    () =>
      conversations.find((c) => c.id === selectedConversationId) ||
      conversations[0],
    [conversations, selectedConversationId]
  );

  const handleSelectPet = useCallback(
    (petId: string) => {
      setSelectedPetId(petId);
      navigateTo('pet-detalhes');
    },
    [navigateTo]
  );

  const handleStartAnnounce = useCallback(
    (type: 'lost' | 'found') => {
      setAnnounceInitialType(type);
      navigateTo('anunciar-pet');
    },
    [navigateTo]
  );

  const handleToggleFavorite = useCallback(
    (petId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(petId);
        const next = exists
          ? prev.filter((id) => id !== petId)
          : [...prev, petId];
        showToast(
          exists
            ? 'Removido dos seus alertas salvos.'
            : 'Pet salvo nos seus favoritos para acompanhar pistas!'
        );
        return next;
      });
    },
    [showToast]
  );

  const handleSharePet = useCallback(
    async (pet: Pet) => {
      const shareTitle = `RePaw • ${pet.status === 'lost' ? 'Pet Perdido' : 'Pet Encontrado'}: ${pet.name}`;
      const shareText = `${pet.name} (${pet.breed}) • ${pet.lastSeenLocation}. Ajude compartilhando este alerta na rede RePaw!`;

      if (navigator.share) {
        try {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            url: window.location.href,
          });
          showToast(`Alerta de ${pet.name} compartilhado com a rede!`);
          return;
        } catch {
          // User cancelled native share sheet or unsupported in iframe; fall back gracefully.
        }
      }

      try {
        await navigator.clipboard?.writeText(`${shareTitle} — ${shareText}`);
      } catch {
        // Clipboard unavailable in restricted environment
      }
      showToast(`Link de alerta de ${pet.name} copiado para compartilhar!`);
    },
    [showToast]
  );

  const handleOpenConversation = useCallback(
    (conversationId: string) => {
      setConversations((prev) =>
        prev.map((c) => (c.id === conversationId ? { ...c, unread: false } : c))
      );
      setSelectedConversationId(conversationId);
      navigateTo('conversa');
    },
    [navigateTo]
  );

  const handleStartChatForPet = useCallback(
    (pet: Pet) => {
      const existing = conversations.find((c) => c.petId === pet.id);
      if (existing) {
        handleOpenConversation(existing.id);
        return;
      }

      const newConvId = `conv-${pet.id}-${Date.now()}`;
      const newConversation: Conversation = {
        id: newConvId,
        contactName: pet.tutorName,
        isVerified: pet.tutorVerified,
        isOnline: true,
        contactInitials: pet.tutorName
          .split(' ')
          .slice(0, 2)
          .map((part) => part[0])
          .join('')
          .toUpperCase(),
        petId: pet.id,
        petName: pet.name,
        petStatus: pet.status,
        petBreed: pet.breed,
        petLocation: pet.lastSeenLocation,
        petPhoto: pet.photos[0] || '',
        neighborhoodTag: pet.neighborhood,
        lastMessage:
          pet.status === 'lost'
            ? `Olá ${pet.tutorName.split(' ')[0]}, estou acompanhando o alerta de ${pet.name}.`
            : `Olá! Acredito que este pet seja meu. Podemos confirmar os detalhes?`,
        lastTime: 'Agora',
        unread: false,
        type: pet.status === 'found' ? 'found' : 'lost',
        deliveryStatus: 'Online agora',
        suggestedMeetingPoint: `Ponto Seguro RePaw (${pet.neighborhood})`,
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: 'me',
            senderName: user.name,
            text:
              pet.status === 'lost'
                ? `Olá ${pet.tutorName.split(' ')[0]}, vi o alerta de ${pet.name} e gostaria de ajudar com informações.`
                : `Olá ${pet.tutorName.split(' ')[0]}, acredito reconhecer ${pet.name}! Podemos conversar com segurança por aqui?`,
            time: 'Agora',
            read: true,
          },
        ],
      };

      setConversations((prev) => [newConversation, ...prev]);
      setSelectedConversationId(newConvId);
      navigateTo('conversa');
      showToast(`Conversa segura iniciada com ${pet.tutorName}.`);
    },
    [conversations, handleOpenConversation, navigateTo, showToast, user.name]
  );

  const handleSendMessage = useCallback(
    (conversationId: string, text: string, image?: string) => {
      const nowLabel = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c;
          return {
            ...c,
            lastMessage: text,
            lastTime: nowLabel,
            unread: false,
            messages: [
              ...c.messages,
              {
                id: `msg-${Date.now()}`,
                sender: 'me',
                senderName: user.name,
                text,
                time: nowLabel,
                read: true,
                image,
              },
            ],
          };
        })
      );
    },
    [user.name]
  );

  const handlePublishPet = useCallback(
    (newPet: Pet) => {
      setPets((prev) => [newPet, ...prev]);
      setSelectedPetId(newPet.id);
      navigateTo('inicio');
      showToast(
        `Alerta de ${newPet.name} publicado! Notificamos voluntários no raio de ${radiusKm} km.`
      );
    },
    [navigateTo, radiusKm, showToast]
  );

  const handleSubmitSighting = useCallback(
    (petId: string, location: string, note: string) => {
      setPets((prev) =>
        prev.map((p) => {
          if (p.id !== petId) return p;
          const existingSightings = p.sightings || [];
          return {
            ...p,
            contacts: (p.contacts || 0) + 1,
            sightings: [
              {
                id: `sight-${Date.now()}`,
                author: user.name,
                location,
                time: 'Agora mesmo',
                note,
              },
              ...existingSightings,
            ],
          };
        })
      );
      showToast(
        'Pista enviada com sucesso! O tutor recebeu a localização do avistamento.'
      );
    },
    [showToast, user.name]
  );

  const handleMarkReunited = useCallback(
    (petId: string) => {
      setPets((prev) =>
        prev.map((p) =>
          p.id === petId
            ? {
                ...p,
                status: 'reunited',
                reunitedDate: 'Hoje',
              }
            : p
        )
      );
      showToast(
        'Que notícia maravilhosa! Anúncio atualizado como Reencontrado.'
      );
    },
    [showToast]
  );

  const handleReportToModeration = useCallback(
    (title: string, details: string, category: ModerationCase['category']) => {
      const protocolNum = Math.floor(8500 + Math.random() * 499);
      const newCase: ModerationCase = {
        id: `mod-${Date.now()}`,
        protocol: `#${protocolNum}`,
        category,
        priorityLabel:
          category === 'chat'
            ? 'Segurança no Chat'
            : 'Denúncia de Emergência',
        priorityTone: 'error',
        title,
        subtitle: `Enviado por ${user.name} • Agora`,
        tags: [
          { label: 'Revisão Imediata', tone: 'error' },
          { label: 'Protocolo Ativo', tone: 'primary' },
        ],
        reasonTitle: 'Relato Registrado na Central:',
        reasonText: details,
        status: 'pending',
      };
      setModerationCases((prev) => [newCase, ...prev]);
      showToast(
        `Relato enviado à moderação (Protocolo #${protocolNum}). Nossa equipe já está analisando.`
      );
    },
    [showToast, user.name]
  );

  const handleModerationAction = useCallback(
    (
      caseId: string,
      status: ModerationCase['status'],
      message: string
    ) => {
      setModerationCases((prev) =>
        prev.map((c) => (c.id === caseId ? { ...c, status } : c))
      );
      showToast(message);
    },
    [showToast]
  );

  const handleUpdateUser = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleMarkAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('Todas as notificações foram marcadas como lidas.');
  }, [showToast]);

  const handleSelectNotification = useCallback(
    (n: NotificationItem) => {
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === n.id ? { ...item, unread: false } : item
        )
      );
      if (n.conversationId) {
        handleOpenConversation(n.conversationId);
        return;
      }
      if (n.petId) {
        handleSelectPet(n.petId);
        return;
      }
      navigateTo(n.targetRoute);
    },
    [handleOpenConversation, handleSelectPet, navigateTo]
  );

  const isTabRoute = TAB_ROUTES.includes(currentRoute);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <TopBar
        currentRoute={currentRoute}
        neighborhood={neighborhood}
        unreadNotifications={unreadNotifications}
        unreadMessages={unreadMessages}
        onNavigate={navigateTo}
        onBack={goBack}
        onOpenRegionModal={() => setRegionModalOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      <main
        className={`flex-1 w-full pt-16 ${
          isTabRoute ? 'pb-24 md:pb-8' : 'pb-safe'
        }`}
      >
        {currentRoute === 'inicio' && (
          <HomeScreen
            pets={pets}
            favorites={favorites}
            neighborhood={neighborhood}
            radiusKm={radiusKm}
            onToggleFavorite={handleToggleFavorite}
            onSelectPet={handleSelectPet}
            onStartAnnounce={handleStartAnnounce}
            onNavigate={navigateTo}
            onOpenAiMatch={() => setAiMatchOpen(true)}
            onOpenSighting={(pet) => setSightingTargetPet(pet)}
            onStartChatForPet={handleStartChatForPet}
            onSharePet={handleSharePet}
            onOpenAdvancedFilters={() => setAdvancedFiltersOpen(true)}
            speciesFilter={speciesFilter}
            statusFilter={statusFilter}
            maxDistance={maxDistance}
          />
        )}

        {currentRoute === 'explorar' && (
          <MapScreen
            pets={pets}
            neighborhood={neighborhood}
            radiusKm={radiusKm}
            onRadiusChange={(r) => {
              setRadiusKm(r);
              showToast(`Raio de busca atualizado para ${r} km.`);
            }}
            onSelectPet={handleSelectPet}
            onOpenSighting={(pet) => setSightingTargetPet(pet)}
            onStartChatForPet={handleStartChatForPet}
            onSharePet={handleSharePet}
            onOpenAdvancedFilters={() => setAdvancedFiltersOpen(true)}
            speciesFilter={speciesFilter}
            statusFilter={statusFilter}
          />
        )}

        {currentRoute === 'pet-detalhes' && selectedPet && (
          <PetDetailsScreen
            pet={selectedPet}
            isFavorite={favorites.includes(selectedPet.id)}
            onToggleFavorite={handleToggleFavorite}
            onBack={goBack}
            onOpenSighting={(pet) => setSightingTargetPet(pet)}
            onStartChat={handleStartChatForPet}
            onShare={handleSharePet}
          />
        )}

        {currentRoute === 'anunciar-pet' && (
          <AnnouncePetScreen
            initialType={announceInitialType}
            onPublish={handlePublishPet}
            onBack={goBack}
          />
        )}

        {currentRoute === 'mensagens' && (
          <MessagesScreen
            conversations={conversations}
            onOpenConversation={handleOpenConversation}
          />
        )}

        {currentRoute === 'conversa' && selectedConversation && (
          <ChatScreen
            conversation={selectedConversation}
            onBack={goBack}
            onViewPet={handleSelectPet}
            onSendMessage={handleSendMessage}
            onReportFraud={(contactName, protocolNote) =>
              handleReportToModeration(
                `Denúncia de Chat: ${contactName}`,
                protocolNote,
                'chat'
              )
            }
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'perfil' && (
          <ProfileScreen
            user={user}
            pets={pets}
            favorites={favorites}
            unreadNotifications={unreadNotifications}
            onUpdateUser={handleUpdateUser}
            onNavigate={navigateTo}
            onOpenAiMatch={() => setAiMatchOpen(true)}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onSelectPet={handleSelectPet}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'meus-anuncios' && (
          <MyListingsScreen
            pets={pets}
            onBack={goBack}
            onSelectPet={handleSelectPet}
            onMarkReunited={handleMarkReunited}
            onSharePet={handleSharePet}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'privacidade' && (
          <PrivacyCenterScreen
            user={user}
            onUpdateUser={handleUpdateUser}
            onBack={goBack}
            onShowToast={showToast}
          />
        )}

        {currentRoute === 'compromisso' && (
          <AnimalCommitmentScreen
            onBack={goBack}
            onSubmitReport={(type, locationRef, details) =>
              handleReportToModeration(
                `${type} (${locationRef})`,
                details,
                'suspicious'
              )
            }
          />
        )}

        {currentRoute === 'como-nos-mantemos' && (
          <HowWeSustainScreen onBack={goBack} onShowToast={showToast} />
        )}

        {currentRoute === 'moderacao' && (
          <ModerationPanelScreen
            cases={moderationCases}
            onBack={goBack}
            onCaseAction={handleModerationAction}
          />
        )}
      </main>

      <BottomNav
        currentRoute={currentRoute}
        unreadMessages={unreadMessages}
        onNavigate={navigateTo}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] max-w-md w-[calc(100%-2rem)] pointer-events-none"
        >
          <div className="bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 pointer-events-auto">
            <span className="material-symbols-outlined text-tertiary-fixed text-[20px] shrink-0">
              check_circle
            </span>
            <span className="text-[13px] font-semibold leading-snug flex-1">
              {toastMessage}
            </span>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <RegionModal
        open={regionModalOpen}
        currentNeighborhood={neighborhood}
        radiusKm={radiusKm}
        onClose={() => setRegionModalOpen(false)}
        onSelect={(newNeighborhood, newRadius) => {
          setNeighborhood(newNeighborhood);
          setRadiusKm(newRadius);
          setUser((prev) => ({ ...prev, neighborhood: newNeighborhood }));
          showToast(
            `Região atualizada para ${newNeighborhood} (raio de ${newRadius} km).`
          );
        }}
      />

      <NotificationsModal
        open={notificationsOpen}
        notifications={notifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onSelectNotification={handleSelectNotification}
      />

      <AiMatchModal
        open={aiMatchOpen}
        onClose={() => setAiMatchOpen(false)}
        onOpenPet={handleSelectPet}
        onOpenChat={handleOpenConversation}
      />

      <SightingModal
        pet={sightingTargetPet}
        onClose={() => setSightingTargetPet(null)}
        onSubmitSighting={handleSubmitSighting}
      />

      <AdvancedFilterModal
        open={advancedFiltersOpen}
        speciesFilter={speciesFilter}
        statusFilter={statusFilter}
        maxDistance={maxDistance}
        onClose={() => setAdvancedFiltersOpen(false)}
        onApply={(species, status, dist) => {
          setSpeciesFilter(species);
          setStatusFilter(status);
          setMaxDistance(dist);
          showToast('Filtros de busca atualizados.');
        }}
      />
    </div>
  );
}
