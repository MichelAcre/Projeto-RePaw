import React, { useEffect, useRef, useState } from 'react';
import { Conversation } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ChatScreenProps {
  conversation: Conversation;
  onBack: () => void;
  onViewPet: (petId: string) => void;
  onSendMessage: (conversationId: string, text: string, image?: string) => void;
  onReportFraud: (contactName: string, protocolNote: string) => void;
  onShowToast: (msg: string) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  conversation,
  onBack,
  onViewPet,
  onSendMessage,
  onReportFraud,
  onShowToast,
}) => {
  const [inputText, setInputText] = useState('');
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [showEmojiQuick, setShowEmojiQuick] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation.messages.length]);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onSendMessage(conversation.id, trimmed);
    setInputText('');
    setShowEmojiQuick(false);
  };

  const handlePhotoAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSendMessage(
          conversation.id,
          'Enviei uma foto atualizada para conferência.',
          reader.result
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const quickEmojis = ['❤️', '🐾', '🙏', '📍', '😊', '👍'];

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto md:px-6 pb-24">
      {/* Desktop Back Bar */}
      <div className="hidden md:flex items-center justify-between pt-3 pb-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[20px]">
            arrow_back
          </span>
          <span>Voltar para Mensagens</span>
        </button>
      </div>

      {/* Sticky Subheader / Chat Contact Bar */}
      <div className="sticky top-16 z-30 bg-surface/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-between shadow-sm md:rounded-2xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex-shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden shadow-sm bg-surface-container-high flex items-center justify-center">
              {conversation.contactAvatar ? (
                <SafeImage
                  src={conversation.contactAvatar}
                  alt={conversation.contactName}
                  className="w-full h-full object-cover"
                  fallbackIcon="person"
                />
              ) : (
                <span className="font-bold text-[15px] text-on-surface-variant">
                  {conversation.contactInitials}
                </span>
              )}
            </div>
            {conversation.isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-tertiary shadow-[0_0_0_2px_#faf8ff]" />
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-semibold text-on-surface truncate">
                {conversation.contactName}
              </span>
              {conversation.isVerified && (
                <span
                  className="material-symbols-outlined text-primary text-[16px] material-symbols-filled"
                  title="Identidade Verificada"
                >
                  verified
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
              <span className="text-[11px] font-bold text-tertiary">
                {conversation.isOnline
                  ? 'Online agora • Responde rápido'
                  : `Visto por último ${conversation.lastTime}`}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            title="Ligar com número mascarado"
            onClick={() =>
              onShowToast(
                'Chamada segura iniciada com número mascarado (privacidade ativa).'
              )
            }
            className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-[19px]">call</span>
          </button>
          <button
            type="button"
            title="Opções de Segurança"
            onClick={() => setSafetyModalOpen(true)}
            className="w-9 h-9 rounded-full bg-surface-container-low text-secondary flex items-center justify-center hover:bg-surface-container transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-[19px]">
              shield
            </span>
          </button>
        </div>
      </div>

      {/* Pet Context Mini-Banner */}
      <div className="px-4 md:px-0 pt-3">
        <div className="bg-surface-container-lowest rounded-xl p-2.5 shadow-sm flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-high shadow-inner">
              <SafeImage
                src={conversation.petPhoto}
                alt={conversation.petName}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-0.5 left-0.5 px-1 py-0.5 rounded-full text-[8px] leading-none font-bold tracking-tight ${
                  conversation.petStatus === 'lost'
                    ? 'bg-error text-on-error'
                    : 'bg-tertiary-container text-on-tertiary'
                }`}
              >
                {conversation.petStatus === 'lost' ? 'PERDIDO' : 'ENCONTRADO'}
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Referente a:
                </span>
                <span className="text-[14px] text-on-surface font-bold truncate">
                  {conversation.petName}
                </span>
              </div>
              <span className="text-[12px] text-on-surface-variant truncate">
                {conversation.petBreed} • {conversation.petLocation}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onViewPet(conversation.petId)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary text-[12px] font-semibold transition-all flex items-center gap-0.5"
          >
            <span>Ver Anúncio</span>
            <span className="material-symbols-outlined text-[14px]">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      {/* Safety Shield Alert Banner */}
      <div className="px-4 md:px-0 pt-2.5">
        <div className="bg-secondary-fixed/50 rounded-xl p-3 shadow-sm flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center flex-shrink-0 shadow-xs">
            <span className="material-symbols-outlined text-[16px]">
              verified_user
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-on-secondary-fixed font-bold leading-snug">
              Dica de Segurança e Proteção
            </p>
            <p className="text-[12px] text-on-secondary-fixed-variant leading-relaxed">
              Verifique traços e marcas exclusivas antes de combinar a entrega do animal. Nunca faça pagamentos antecipados de resgate e marque encontros apenas em locais públicos movimentados.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSafetyModalOpen(true)}
            className="text-on-secondary-fixed-variant hover:text-on-secondary-fixed p-0.5 rounded-full"
          >
            <span className="material-symbols-outlined text-[16px]">info</span>
          </button>
        </div>
      </div>

      {/* Timeline separator */}
      <div className="flex items-center justify-center my-4 px-4">
        <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-bold shadow-xs">
          Hoje, 14 de Outubro
        </span>
      </div>

      {/* Message Thread Container */}
      <div className="flex flex-col gap-4 px-4 md:px-0">
        {conversation.messages.map((msg) => {
          const isMe = msg.sender === 'me';
          if (isMe) {
            return (
              <div
                key={msg.id}
                className="flex flex-col items-end self-end max-w-[85%]"
              >
                <div className="bg-primary text-on-primary rounded-2xl rounded-br-sm p-3.5 shadow-sm">
                  {msg.isConfirmedBadge && (
                    <div className="flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-secondary-fixed text-[16px] material-symbols-filled">
                        favorite
                      </span>
                      <span className="text-[11px] text-secondary-fixed font-bold tracking-wide">
                        CONFIRMADO
                      </span>
                    </div>
                  )}
                  {msg.image && (
                    <div className="mb-2 rounded-xl overflow-hidden max-w-[240px]">
                      <SafeImage
                        src={msg.image}
                        alt="Foto enviada"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  <p className="text-[14px] leading-relaxed text-on-primary">
                    {msg.text}
                  </p>
                </div>
                <div className="flex items-center gap-1 mr-1 mt-1">
                  <span className="text-[11px] font-bold text-on-surface-variant">
                    {msg.time}
                  </span>
                  <span className="material-symbols-outlined text-[14px] text-primary material-symbols-filled">
                    done_all
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex flex-col items-start max-w-[85%]">
              <div className="flex items-end gap-1.5">
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 bg-surface-container-high mb-1 flex items-center justify-center">
                  {conversation.contactAvatar ? (
                    <SafeImage
                      src={conversation.contactAvatar}
                      alt={conversation.contactName}
                      className="w-full h-full object-cover"
                      fallbackIcon="person"
                    />
                  ) : (
                    <span className="text-[10px] font-bold">
                      {conversation.contactInitials}
                    </span>
                  )}
                </div>
                {msg.image ? (
                  <div className="bg-surface-container-lowest text-on-surface rounded-2xl rounded-bl-sm p-2 shadow-md overflow-hidden max-w-[280px]">
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container">
                      <SafeImage
                        src={msg.image}
                        alt="Foto do avistamento"
                        className="w-full h-full object-cover"
                      />
                      {msg.imageLocation && (
                        <div className="absolute bottom-2 left-2 right-2 bg-inverse-surface/85 backdrop-blur-md px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                          <span className="material-symbols-outlined text-secondary-fixed text-[15px]">
                            location_on
                          </span>
                          <span className="text-[11px] font-bold text-inverse-on-surface truncate">
                            {msg.imageLocation}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-2 pt-2.5">
                      <p className="text-[14px] leading-snug text-on-surface font-medium">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-surface-container-lowest text-on-surface rounded-2xl rounded-bl-sm p-3.5 shadow-sm">
                    <p className="text-[14px] leading-relaxed text-on-surface">
                      {msg.text}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 ml-7 mt-1">
                <span className="text-[11px] font-bold text-on-surface-variant">
                  {msg.senderName} • {msg.time}
                </span>
              </div>
            </div>
          );
        })}

        {/* Suggested Safe Meeting Point Capsule */}
        {conversation.suggestedMeetingPoint && (
          <div className="mx-auto w-full max-w-sm mt-1">
            <div className="bg-surface-container-low rounded-xl p-3 shadow-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[16px]">
                    local_police
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[12px] text-on-surface font-semibold truncate">
                    Ponto de Encontro Sugerido
                  </span>
                  <span className="text-[11px] font-bold text-on-surface-variant truncate">
                    {conversation.suggestedMeetingPoint}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSendMessage(
                    conversation.id,
                    `Combinado! Vamos nos encontrar em: ${conversation.suggestedMeetingPoint}`
                  )
                }
                className="px-2.5 py-1 rounded-full bg-surface-container-highest text-primary hover:bg-primary-container hover:text-on-primary text-[12px] font-semibold transition-colors flex-shrink-0"
              >
                Compartilhar
              </button>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Bottom Message Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-surface-container-lowest/95 backdrop-blur-xl px-4 py-2.5 pb-safe shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
        {showEmojiQuick && (
          <div className="max-w-xl mx-auto mb-2 flex items-center gap-2 bg-surface-container-low p-2 rounded-2xl">
            {quickEmojis.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => setInputText((t) => `${t}${em}`)}
                className="w-9 h-9 rounded-xl hover:bg-surface-container flex items-center justify-center text-[18px]"
              >
                {em}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1.5 max-w-2xl mx-auto">
          <div className="flex items-center">
            <button
              type="button"
              title="Sugerir ponto seguro"
              onClick={() =>
                onSendMessage(
                  conversation.id,
                  `Sugestão de ponto seguro: ${
                    conversation.suggestedMeetingPoint ||
                    'Base Comunitária PM mais próxima'
                  }`
                )
              }
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-[24px]">
                add_circle
              </span>
            </button>
            <label
              title="Enviar foto"
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors active:scale-95 cursor-pointer"
            >
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoAttach}
                className="hidden"
              />
              <span className="material-symbols-outlined text-[22px]">
                photo_camera
              </span>
            </label>
          </div>
          <div className="flex-1 relative flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder="Digite uma mensagem..."
              className="w-full h-11 pl-4 pr-10 rounded-full bg-surface-container-low text-on-surface placeholder:text-on-surface-variant text-[14px] focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all"
            />
            <button
              type="button"
              title="Adicionar emoji"
              onClick={() => setShowEmojiQuick((s) => !s)}
              className="absolute right-3 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">
                sentiment_satisfied
              </span>
            </button>
          </div>
          <button
            type="button"
            title="Enviar mensagem"
            onClick={handleSend}
            className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center shadow-[0_4px_12px_rgba(249,115,22,0.35)] hover:opacity-90 active:scale-95 transition-all flex-shrink-0"
          >
            <span className="material-symbols-outlined text-[20px] translate-x-0.5 material-symbols-filled">
              send
            </span>
          </button>
        </div>
      </div>

      {/* Safety Modal Drawer */}
      {safetyModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm flex items-end sm:items-center justify-center"
          onClick={() => setSafetyModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 pb-safe shadow-xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1.5 bg-surface-container-highest rounded-full self-center sm:hidden" />
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-error-container text-error flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  security
                </span>
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-on-surface">
                  Central de Segurança
                </h3>
                <p className="text-[12px] text-on-surface-variant">
                  Proteja a você e ao {conversation.petName}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onReportFraud(
                    conversation.contactName,
                    `Suspeita de cobrança indevida na conversa sobre ${conversation.petName}`
                  );
                  setSafetyModalOpen(false);
                }}
                className="w-full p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    flag
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-on-surface">
                      Reportar suspeita de fraude
                    </p>
                    <p className="text-[12px] text-on-surface-variant">
                      Alguém pediu dinheiro para devolver o pet
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant text-[18px]">
                  chevron_right
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSafetyModalOpen(false);
                  onShowToast(`${conversation.contactName} foi silenciado(a).`);
                }}
                className="w-full p-3 rounded-xl bg-surface-container-low hover:bg-surface-container flex items-center justify-between text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-error text-[20px]">
                    block
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-error">
                      Bloquear {conversation.contactName}
                    </p>
                    <p className="text-[12px] text-on-surface-variant">
                      Você não receberá mais mensagens deste perfil
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant text-[18px]">
                  chevron_right
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSafetyModalOpen(false)}
              className="w-full py-3 rounded-full bg-surface-container-high text-on-surface font-semibold text-[14px] hover:bg-surface-container-highest transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
