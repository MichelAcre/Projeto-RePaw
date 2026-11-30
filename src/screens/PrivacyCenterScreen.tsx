import React, { useState } from 'react';
import { UserProfile } from '../types';

interface PrivacyCenterScreenProps {
  user: UserProfile;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onBack: () => void;
  onShowToast: (msg: string) => void;
}

export const PrivacyCenterScreen: React.FC<PrivacyCenterScreenProps> = ({
  user,
  onUpdateUser,
  onBack,
  onShowToast,
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleToggleProfile = () => {
    const next = !user.profileVisible;
    onUpdateUser({ profileVisible: next });
    onShowToast(
      next
        ? 'Visibilidade restrita ativado'
        : 'Visibilidade restrita desativado'
    );
  };

  const handleToggleAlerts = () => {
    const next = !user.proximityAlerts;
    onUpdateUser({ proximityAlerts: next });
    onShowToast(
      next
        ? 'Alertas de proximidade ativado'
        : 'Alertas de proximidade desativado'
    );
  };

  const handleExportData = () => {
    const payload = {
      platform: 'RePaw Brasil',
      exportedAt: new Date().toISOString(),
      lgpdArticle: 'Artigo 18 - Lei 13.709/2018',
      user: {
        name: user.name,
        email: user.email,
        neighborhood: user.neighborhood,
        memberSince: user.memberSince,
        profileVisible: user.profileVisible,
        proximityAlerts: user.proximityAlerts,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'repaw-meus-dados-lgpd.json';
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Relatório LGPD gerado! Download iniciado.');
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto pb-12 md:px-6">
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

      {/* Top Trust & Compliance Banner */}
      <div className="px-4 md:px-0 pt-4">
        <div className="relative overflow-hidden bg-primary-container text-on-primary rounded-xl p-6 shadow-md">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[28px] text-white material-symbols-filled">
                shield_lock
              </span>
            </div>
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-white w-max mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed" />
                <span className="text-[11px] font-bold">
                  Conformidade LGPD Ativa
                </span>
              </div>
              <h2 className="text-[20px] font-bold tracking-tight text-white mb-1">
                Central de Privacidade e LGPD
              </h2>
              <p className="text-[14px] text-white/90">
                Seus dados protegidos com transparência, controle total e rigor legal (Lei 13.709/2018).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Resumo da Política de Dados */}
      <div className="px-4 md:px-0 mt-6">
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="material-symbols-outlined text-primary-container text-[20px] material-symbols-filled">
              favorite
            </span>
            <h3 className="text-[18px] font-semibold text-on-surface">
              Nosso Compromisso com Você
            </h3>
          </div>
          <p className="text-[14px] text-on-surface-variant mb-4">
            Aqui no RePaw, acreditamos que encontrar um pet perdido não deve custar a sua privacidade. Explicamos tudo em linguagem simples, sem termos jurídicos indecifráveis:
          </p>
          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low">
              <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0 mt-0.5">
                check_circle
              </span>
              <p className="text-[12px] text-on-surface">
                <strong className="font-semibold">Apenas o necessário:</strong>{' '}
                Solicitamos apenas foto do pet, características e a região aproximada para o resgate.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low">
              <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0 mt-0.5">
                block
              </span>
              <p className="text-[12px] text-on-surface">
                <strong className="font-semibold">Sem comércio de dados:</strong>{' '}
                Seus contatos jamais serão vendidos para terceiros, anunciantes ou pet shops parceiros.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-low">
              <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0 mt-0.5">
                lock
              </span>
              <p className="text-[12px] text-on-surface">
                <strong className="font-semibold">Você no comando:</strong> A qualquer momento você pode alterar quem vê suas informações ou solicitar o descarte total.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Proteção Ativa de Localização */}
      <div className="px-4 md:px-0 mt-6">
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-secondary-container/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary-container text-[24px]">
                pin_drop
              </span>
              <h3 className="text-[18px] font-semibold text-on-surface">
                Privacidade Geográfica Garantida
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
              Blindagem Ativa
            </span>
          </div>
          <p className="text-[14px] text-on-surface-variant mb-4">
            Para a segurança da sua residência e família, o RePaw{' '}
            <strong>nunca exibe seu endereço exato</strong> nem o ponto exato onde o animal foi resgatado.
          </p>

          <div className="p-4 bg-surface-container-low rounded-xl mb-4">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">
                  visibility_off
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-on-surface-variant block">
                  Endereço Real Informado
                </span>
                <span className="text-[12px] text-on-surface line-through decoration-error">
                  Rua das Acácias, 482 - Apto 31
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <div className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">
                  share_location
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-tertiary block">
                  Exibição Pública Protegida
                </span>
                <span className="text-[12px] font-semibold text-on-surface">
                  Vila Madalena (Raio seguro aproximado de 800m)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container">
            <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0 mt-0.5">
              chat_bubble
            </span>
            <p className="text-[12px] text-on-surface">
              O alinhamento do resgate ocorre exclusivamente pelo{' '}
              <strong>Chat Protegido RePaw</strong>, sem necessidade de compartilhar seu telefone pessoal antes da confirmação do pet.
            </p>
          </div>
        </div>
      </div>

      {/* Gestão de Dados Pessoais */}
      <div className="px-4 md:px-0 mt-6">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-[18px] font-semibold text-on-surface">
            Gestão dos Seus Dados
          </h3>
          <span className="text-[11px] font-bold text-primary-container">
            Preferências em tempo real
          </span>
        </div>
        <div className="space-y-2.5">
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[20px]">
                  person_pin
                </span>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-on-surface">
                  Visibilidade do Perfil
                </h4>
                <p className="text-[12px] text-on-surface-variant">
                  Apenas Nome público e Bairro são exibidos nos cartazes.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={user.profileVisible}
              onClick={handleToggleProfile}
              className={`w-12 h-7 rounded-full relative p-0.5 transition-colors shrink-0 ${
                user.profileVisible
                  ? 'bg-primary-container'
                  : 'bg-surface-variant'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full bg-surface-container-lowest block transition-transform shadow-sm ${
                  user.profileVisible ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[20px]">
                  notifications_active
                </span>
              </div>
              <div>
                <h4 className="text-[14px] font-semibold text-on-surface">
                  Alertas de Proximidade
                </h4>
                <p className="text-[12px] text-on-surface-variant">
                  Avisos urgentes de animais perdidos no seu perímetro imediato.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={user.proximityAlerts}
              onClick={handleToggleAlerts}
              className={`w-12 h-7 rounded-full relative p-0.5 transition-colors shrink-0 ${
                user.proximityAlerts
                  ? 'bg-primary-container'
                  : 'bg-surface-variant'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full bg-surface-container-lowest block transition-transform shadow-sm ${
                  user.proximityAlerts ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
            <div className="flex items-start gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[20px]">
                  download_for_offline
                </span>
              </div>
              <div className="flex-1">
                <h4 className="text-[14px] font-semibold text-on-surface">
                  Portabilidade de Dados
                </h4>
                <p className="text-[12px] text-on-surface-variant">
                  Exerça o Artigo 18 da LGPD. Baixe uma cópia criptografada com todo seu histórico, alertas criados e fotos enviadas.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleExportData}
              className="w-full h-12 rounded-full bg-surface-container-high hover:bg-surface-variant text-on-surface font-semibold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[20px] text-primary-container">
                file_download
              </span>
              <span>Solicitar Relatório Completo (.JSON / .PDF)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Infraestrutura e Segurança */}
      <div className="px-4 md:px-0 mt-6">
        <h3 className="text-[18px] font-semibold text-on-surface mb-2.5">
          Infraestrutura e Segurança
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            {
              icon: 'key',
              bg: 'bg-tertiary-fixed text-on-tertiary-fixed',
              title: 'Ponta a Ponta',
              desc: 'Chats e dados sensíveis protegidos por TLS 1.3 e AES-256.',
            },
            {
              icon: 'dns',
              bg: 'bg-primary-fixed text-on-primary-fixed',
              title: 'Servidores no Brasil',
              desc: 'Armazenamento conforme exigências de soberania de dados.',
            },
            {
              icon: 'admin_panel_settings',
              bg: 'bg-secondary-fixed text-on-secondary-fixed',
              title: 'Acesso Restrito',
              desc: 'Equipe interna com zero acesso visual a dados de localização pura.',
            },
            {
              icon: 'history',
              bg: 'bg-surface-container-high text-on-surface',
              title: 'Descarte Automático',
              desc: 'Dados de alertas concluídos são arquivados após 90 dias.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col justify-between"
            >
              <div
                className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center mb-2`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {card.icon}
                </span>
              </div>
              <div>
                <h4 className="text-[12px] font-semibold text-on-surface mb-0.5">
                  {card.title}
                </h4>
                <p className="text-[12px] text-on-surface-variant">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Área de Risco & Exclusão Definitiva */}
      <div className="px-4 md:px-0 mt-6">
        <div className="bg-error-container/40 rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-error mb-1.5">
            <span className="material-symbols-outlined text-[22px]">
              warning
            </span>
            <h3 className="text-[18px] font-semibold text-error">
              Área de Risco &amp; Exclusão Definitiva
            </h3>
          </div>
          <p className="text-[14px] text-on-surface-variant mb-4">
            Você tem o direito expresso de revogar seu consentimento e eliminar sua conta e dados integralmente.
          </p>
          <button
            type="button"
            onClick={() => setDeleteModalOpen(true)}
            className="w-full h-12 rounded-full bg-error text-on-error font-semibold text-[14px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">
              delete_forever
            </span>
            <span>Solicitar Exclusão da Conta e Dados</span>
          </button>
        </div>
      </div>

      {/* DPO Card */}
      <div className="px-4 md:px-0 mt-6">
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">
              support_agent
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-[14px] font-semibold text-on-surface">
              Encarregado de Dados (DPO)
            </h4>
            <p className="text-[12px] text-on-surface-variant truncate">
              Dúvidas sobre privacidade ou termos?
            </p>
            <a
              href="mailto:dpo@repaw.com.br"
              className="text-[12px] font-semibold text-primary-container mt-0.5 inline-flex items-center gap-1 hover:underline"
            >
              dpo@repaw.com.br
              <span className="material-symbols-outlined text-[16px]">
                arrow_outward
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setDeleteModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest w-full max-w-sm rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-[28px]">
                delete_forever
              </span>
            </div>
            <h3 className="text-[18px] font-semibold text-on-surface mb-1.5">
              Excluir todos os seus dados?
            </h3>
            <p className="text-[14px] text-on-surface-variant mb-6">
              Esta ação é irreversível. Todos os seus alertas ativos, fotos de pets e mensagens serão apagados permanentemente, respeitando os prazos legais de auditoria.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setDeleteModalOpen(false);
                  onShowToast(
                    'Solicitação de exclusão protocolada com sucesso.'
                  );
                }}
                className="w-full h-12 rounded-full bg-error text-on-error font-semibold text-[14px] flex items-center justify-center active:scale-95 transition-transform"
              >
                Sim, Excluir Definitivamente
              </button>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="w-full h-12 rounded-full bg-surface-container text-on-surface font-semibold text-[14px] flex items-center justify-center active:scale-95 transition-transform"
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
