import React, { useMemo, useState } from 'react';
import { Conversation } from '../types';
import { SafeImage } from '../components/SafeImage';

interface MessagesScreenProps {
  conversations: Conversation[];
  onOpenConversation: (conversationId: string) => void;
}

type MsgFilter = 'all' | 'unread' | 'lost' | 'found';

export const MessagesScreen: React.FC<MessagesScreenProps> = ({
  conversations,
  onOpenConversation,
}) => {
  const [filter, setFilter] = useState<MsgFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = conversations.filter((c) => c.unread).length;

  const filtered = useMemo(() => {
    return conversations.filter((c) => {
      if (filter === 'unread' && !c.unread) return false;
      if (filter === 'lost' && c.type !== 'lost') return false;
      if (filter === 'found' && c.type !== 'found') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${c.contactName} ${c.petName} ${c.lastMessage} ${c.neighborhoodTag || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [conversations, filter, searchQuery]);

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto md:px-6 pb-8">
      {/* Top Community Warmth Banner */}
      <div className="px-4 md:px-0 pt-3 pb-2">
        <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shadow-sm shrink-0">
              <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                volunteer_activism
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-on-surface">
                Rede Solidária Ativa
              </span>
              <span className="text-[12px] text-on-surface-variant">
                2 pistas recebidas nas últimas 2h
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary text-on-tertiary text-[11px] font-bold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed animate-pulse" />
            Online
          </span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 md:px-0 pt-1 pb-2.5">
        <div className="relative flex items-center w-full">
          <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar conversas ou nomes..."
            className="w-full h-12 pl-10 pr-10 rounded-xl bg-surface-container-lowest text-on-surface text-[14px] placeholder:text-outline shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 w-6 h-6 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center active:scale-95"
            >
              <span className="material-symbols-outlined text-[14px]">
                close
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Chips Rail */}
      <div className="w-full overflow-x-auto no-scrollbar py-1 px-4 md:px-0 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`whitespace-nowrap h-9 px-4 rounded-full text-[12px] font-semibold flex items-center gap-1.5 shadow-sm transition-all ${
            filter === 'all'
              ? 'bg-primary-container text-on-primary'
              : 'bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span>Todas</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
              filter === 'all'
                ? 'bg-surface-container-lowest/25'
                : 'bg-surface-container'
            }`}
          >
            {conversations.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('unread')}
          className={`whitespace-nowrap h-9 px-4 rounded-full text-[12px] font-semibold flex items-center gap-1.5 shadow-sm transition-all ${
            filter === 'unread'
              ? 'bg-primary-container text-on-primary'
              : 'bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-secondary-container" />
          <span>Não lidas</span>
          <span
            className={`text-[11px] font-bold ${
              filter === 'unread' ? 'text-on-primary' : 'text-secondary'
            }`}
          >
            ({unreadCount})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('lost')}
          className={`whitespace-nowrap h-9 px-4 rounded-full text-[12px] font-semibold flex items-center gap-1 shadow-sm transition-all ${
            filter === 'lost'
              ? 'bg-primary-container text-on-primary'
              : 'bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[16px] ${
              filter === 'lost' ? 'text-on-primary' : 'text-error'
            }`}
          >
            priority_high
          </span>
          <span>Sobre pets perdidos</span>
        </button>

        <button
          type="button"
          onClick={() => setFilter('found')}
          className={`whitespace-nowrap h-9 px-4 rounded-full text-[12px] font-semibold flex items-center gap-1 shadow-sm transition-all ${
            filter === 'found'
              ? 'bg-primary-container text-on-primary'
              : 'bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[16px] ${
              filter === 'found' ? 'text-on-primary' : 'text-tertiary'
            }`}
          >
            check_circle
          </span>
          <span>Sobre pets encontrados</span>
        </button>
      </div>

      {/* Conversations List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-primary mb-2">
            <span className="material-symbols-outlined text-[32px]">
              mark_chat_read
            </span>
          </div>
          <span className="text-[18px] font-semibold text-on-surface">
            Nenhuma conversa encontrada
          </span>
          <p className="text-[12px] text-on-surface-variant mt-1 max-w-xs">
            Tente buscar por outro termo ou mude o filtro para visualizar outras mensagens.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-full bg-primary-container text-on-primary text-[12px] font-semibold shadow-sm active:scale-95 transition-transform"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 px-4 md:px-0 pt-3 pb-4 gap-3">
          {filtered.map((conv) => (
            <article
              key={conv.id}
              onClick={() => onOpenConversation(conv.id)}
              className="w-full p-4 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md active:scale-[0.99] transition-all cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-2.5">
                <div className="relative shrink-0">
                  {conv.contactAvatar ? (
                    <SafeImage
                      src={conv.contactAvatar}
                      alt={conv.contactName}
                      className="w-13 h-13 rounded-full object-cover shadow-sm bg-surface-container"
                      fallbackIcon="person"
                    />
                  ) : (
                    <div className="w-13 h-13 rounded-full bg-surface-container-highest text-on-surface-variant text-[18px] font-semibold flex items-center justify-center shadow-sm">
                      {conv.contactInitials}
                    </div>
                  )}
                  {conv.unread && (
                    <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-secondary-container ring-2 ring-surface-container-lowest" />
                  )}
                  {conv.roleTag && (
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center ring-2 ring-surface-container-lowest">
                      <span className="material-symbols-outlined text-[12px]">
                        verified
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[16px] sm:text-[18px] font-semibold text-on-surface truncate">
                        {conv.contactName}
                      </span>
                      {conv.roleTag && (
                        <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface text-[10px] font-bold shrink-0">
                          {conv.roleTag}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] font-bold shrink-0 ${
                        conv.unread
                          ? 'text-secondary-container'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {conv.lastTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    {conv.type === 'lost' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-error" />
                        {conv.petName} (Perdido)
                      </span>
                    )}
                    {conv.type === 'found' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                        <span className="material-symbols-outlined text-[12px]">
                          done_all
                        </span>
                        {conv.petName} (Encontrada)
                      </span>
                    )}
                    {conv.type === 'general' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-bold">
                        <span className="material-symbols-outlined text-[12px]">
                          help_outline
                        </span>
                        Dúvida Geral
                      </span>
                    )}

                    {conv.neighborhoodTag && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-primary">
                        <span className="material-symbols-outlined text-[13px]">
                          location_on
                        </span>
                        {conv.neighborhoodTag}
                      </span>
                    )}
                    {conv.clinicName && (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-tertiary">
                        <span className="material-symbols-outlined text-[12px]">
                          medical_services
                        </span>
                        {conv.clinicName}
                      </span>
                    )}
                    {conv.deliveryStatus && (
                      <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-0.5">
                        <span className="material-symbols-outlined text-[12px]">
                          done_all
                        </span>
                        {conv.deliveryStatus}
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-[13px] line-clamp-2 mt-0.5 ${
                      conv.unread
                        ? 'text-on-surface font-semibold'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {conv.lastMessage}
                  </p>
                </div>

                {conv.type !== 'general' && conv.petPhoto && !conv.contactInitials && (
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-surface-container shadow-sm">
                      <SafeImage
                        src={conv.petPhoto}
                        alt={conv.petName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="mt-1 text-[11px] text-on-surface-variant font-medium">
                      {conv.petName}
                    </span>
                  </div>
                )}
              </div>

              {conv.photoCountNote && (
                <div className="pt-1.5 flex items-center justify-between bg-surface-container-low px-3 py-1.5 rounded-lg">
                  <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-tertiary">
                      photo_camera
                    </span>
                    {conv.photoCountNote}
                  </span>
                  <span className="text-[11px] text-primary font-bold flex items-center gap-0.5 hover:underline">
                    Responder agora
                    <span className="material-symbols-outlined text-[14px]">
                      arrow_forward
                    </span>
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Safety Warning Banner */}
      <div className="px-4 md:px-0 pt-2 pb-6">
        <div className="p-4 rounded-xl bg-secondary-fixed text-on-secondary-fixed shadow-sm flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-secondary-container text-on-primary shrink-0 flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[20px] material-symbols-filled">
              security
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[18px] font-semibold text-on-secondary-fixed leading-tight">
              Dica de Segurança
            </span>
            <p className="text-[12px] text-on-secondary-fixed leading-relaxed mt-1">
              Nunca envie dinheiro adiantado (como &quot;taxa de resgate&quot;) ou combine encontros em locais ermos. Combine sempre em locais públicos movimentados, de preferência acompanhado.
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] text-secondary font-bold">
                <span className="material-symbols-outlined text-[14px]">
                  shield
                </span>
                RePaw Proteção Segura
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
