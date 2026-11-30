import React, { useMemo, useState } from 'react';
import { ModerationCase } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ModerationPanelScreenProps {
  cases: ModerationCase[];
  onBack: () => void;
  onCaseAction: (
    caseId: string,
    status: ModerationCase['status'],
    toastMessage: string
  ) => void;
}

type ModTab = 'all' | 'suspicious' | 'chat' | 'ownership';

export const ModerationPanelScreen: React.FC<ModerationPanelScreenProps> = ({
  cases,
  onBack,
  onCaseAction,
}) => {
  const [activeTab, setActiveTab] = useState<ModTab>('all');

  const pendingCases = cases.filter((c) => c.status === 'pending');
  const observingCases = cases.filter((c) => c.status === 'observing');

  const counts = useMemo(
    () => ({
      all: cases.length,
      suspicious: cases.filter((c) => c.category === 'suspicious').length,
      chat: cases.filter((c) => c.category === 'chat').length,
      ownership: cases.filter((c) => c.category === 'ownership').length,
    }),
    [cases]
  );

  const filtered = useMemo(() => {
    if (activeTab === 'all') return cases;
    return cases.filter((c) => c.category === activeTab);
  }, [cases, activeTab]);

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto md:px-6 pb-12">
      {/* Desktop Back Bar */}
      <div className="hidden md:flex items-center justify-between pt-4 pb-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          <span>Voltar ao Perfil</span>
        </button>
      </div>

      <div className="px-4 md:px-0 pt-4 pb-6 flex flex-col gap-5">
        {/* Top Access Banner */}
        <div className="bg-surface-container rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 bg-error-container text-on-error-container px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
              <span className="text-[11px] font-bold">
                Acesso Administrativo
              </span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <span className="material-symbols-outlined text-[18px]">
                verified
              </span>
              <span className="text-[11px] font-bold">
                Voluntários Verificados
              </span>
            </div>
          </div>
          <h2 className="text-[18px] font-semibold text-on-surface">
            Painel de Moderação RePaw
          </h2>
          <p className="text-[12px] text-on-surface-variant mt-1">
            Protegendo a comunidade com análise humana proporcional e sem pré-julgamentos.
          </p>
        </div>

        {/* 3 KPI Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-secondary-container">
              <span className="material-symbols-outlined text-[20px]">
                pending_actions
              </span>
              <span className="text-[10px] font-bold bg-secondary-fixed text-on-secondary-fixed px-1.5 py-0.5 rounded-full">
                Urgente
              </span>
            </div>
            <div className="mt-2">
              <div className="text-[24px] font-bold text-on-surface tabular-nums">
                {pendingCases.length + 9}
              </div>
              <div className="text-[11px] font-bold text-on-surface-variant leading-tight">
                Denúncias Pendentes
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-primary-container">
              <span className="material-symbols-outlined text-[20px]">
                manage_search
              </span>
              <span className="text-[10px] font-bold bg-primary-fixed text-on-primary-fixed px-1.5 py-0.5 rounded-full">
                Ativo
              </span>
            </div>
            <div className="mt-2">
              <div className="text-[24px] font-bold text-on-surface tabular-nums">
                {observingCases.length + 5}
              </div>
              <div className="text-[11px] font-bold text-on-surface-variant leading-tight">
                Sob Análise Ativa
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-tertiary">
              <span className="material-symbols-outlined text-[20px]">
                speed
              </span>
              <span className="text-[10px] font-bold bg-tertiary-fixed text-on-tertiary-fixed px-1.5 py-0.5 rounded-full">
                SLA
              </span>
            </div>
            <div className="mt-2">
              <div className="text-[24px] font-bold text-tertiary tabular-nums">
                45<span className="text-[12px]">m</span>
              </div>
              <div className="text-[11px] font-bold text-on-surface-variant leading-tight">
                98.4% no Prazo
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              ['all', 'Todas', counts.all + 14],
              ['suspicious', 'Anúncios Suspeitos', counts.suspicious + 7],
              ['chat', 'Comportamento & Chat', counts.chat + 4],
              ['ownership', 'Verificação de Tutoria', counts.ownership + 3],
            ] as const
          ).map(([id, label, count]) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-full text-[12px] font-semibold shadow-sm flex items-center gap-1.5 active:scale-95 transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-high text-on-surface'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                    isActive
                      ? 'bg-surface-container-lowest/20'
                      : 'bg-surface-container'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cases List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const headerBg =
              item.priorityTone === 'error'
                ? 'bg-error-container/30'
                : item.priorityTone === 'primary'
                ? 'bg-primary-container/10'
                : 'bg-secondary-fixed/50';
            const headerColor =
              item.priorityTone === 'error'
                ? 'text-error'
                : item.priorityTone === 'primary'
                ? 'text-primary'
                : 'text-secondary';

            return (
              <div
                key={item.id}
                className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`${headerBg} px-4 py-2.5 flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-1.5">
                      {item.priorityTone === 'error' ? (
                        <span className="w-2 h-2 rounded-full bg-error animate-ping" />
                      ) : (
                        <span
                          className={`material-symbols-outlined text-[18px] ${headerColor}`}
                        >
                          {item.priorityTone === 'primary'
                            ? 'family_restroom'
                            : 'security'}
                        </span>
                      )}
                      <span
                        className={`text-[11px] ${headerColor} font-bold tracking-wide uppercase`}
                      >
                        {item.priorityLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.status !== 'pending' && (
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">
                          {item.status === 'resolved'
                            ? 'Concluído'
                            : item.status === 'hidden'
                            ? 'Oculto'
                            : 'Em Observação'}
                        </span>
                      )}
                      <span className="text-[11px] text-on-surface-variant font-medium">
                        Protocolo {item.protocol}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    {item.image ? (
                      <div className="flex gap-3 items-start">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {item.tags.map((t) => (
                              <span
                                key={t.label}
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  t.tone === 'error'
                                    ? 'bg-error-container text-on-error-container'
                                    : t.tone === 'primary'
                                    ? 'bg-primary-fixed text-on-primary-fixed'
                                    : t.tone === 'tertiary'
                                    ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                                    : 'bg-surface-container text-on-surface'
                                }`}
                              >
                                {t.label}
                              </span>
                            ))}
                          </div>
                          <h3 className="text-[17px] font-semibold text-on-surface truncate mt-1">
                            {item.title}
                          </h3>
                          <p className="text-[12px] text-on-surface-variant mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="text-[17px] font-semibold text-on-surface">
                            {item.title}
                          </h3>
                          <p className="text-[12px] text-on-surface-variant">
                            {item.subtitle}
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary shrink-0">
                          <span className="material-symbols-outlined text-[22px]">
                            gavel
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Reason / Evidences / Quote */}
                    {item.reasonText && (
                      <div className="bg-surface-container p-3 rounded-lg flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-error">
                          <span className="material-symbols-outlined text-[16px]">
                            report_problem
                          </span>
                          <span className="text-[11px] font-semibold">
                            {item.reasonTitle}
                          </span>
                        </div>
                        <p className="text-[12px] text-on-surface">
                          {item.reasonText}
                        </p>
                      </div>
                    )}

                    {item.visionNote && (
                      <div className="bg-secondary-fixed/40 p-2.5 rounded-lg flex items-center gap-2 text-on-secondary-fixed">
                        <span className="material-symbols-outlined text-[18px] text-secondary">
                          verified_user
                        </span>
                        <span className="text-[12px]">{item.visionNote}</span>
                      </div>
                    )}

                    {item.evidences && (
                      <div className="bg-surface-container p-3 rounded-lg flex flex-col gap-2">
                        <span className="text-[11px] text-on-surface-variant font-semibold">
                          {item.reasonTitle}
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {item.evidences.map((ev) => (
                            <div
                              key={ev.label}
                              className="flex items-center gap-1.5 bg-surface-container-lowest p-2 rounded-lg"
                            >
                              <span className="material-symbols-outlined text-[18px] text-tertiary">
                                {ev.icon}
                              </span>
                              <span className="text-[11px] font-bold truncate">
                                {ev.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.quoteText && (
                      <div className="bg-surface-container p-3 rounded-lg flex flex-col gap-1.5">
                        <span className="text-[11px] font-bold text-on-surface-variant">
                          {item.reasonTitle}
                        </span>
                        <div className="bg-surface-container-lowest p-2.5 rounded text-[12px] italic text-on-surface">
                          {item.quoteText}
                        </div>
                        {item.infractionText && (
                          <div className="flex items-center gap-1 text-error text-[11px] font-bold mt-1">
                            <span className="material-symbols-outlined text-[14px]">
                              warning
                            </span>
                            <span>{item.infractionText}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons per Category */}
                    {item.category === 'suspicious' && (
                      <div className="pt-1 flex flex-col gap-2">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onCaseAction(
                                item.id,
                                'observing',
                                `Notificação de pedido de provas enviada ao anunciante ${item.protocol}`
                              )
                            }
                            className="py-2.5 px-3 rounded-full bg-surface-container-high text-on-surface text-[12px] font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              contact_mail
                            </span>
                            <span>Pedir Provas</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onCaseAction(
                                item.id,
                                'hidden',
                                `Anúncio ${item.protocol} ocultado temporariamente`
                              )
                            }
                            className="py-2.5 px-3 rounded-full bg-secondary-container text-on-secondary text-[12px] font-semibold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              visibility_off
                            </span>
                            <span>Ocultar Post</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onCaseAction(
                              item.id,
                              'resolved',
                              `Protocolo ${item.protocol} arquivado: Anúncio validado como legítimo`
                            )
                          }
                          className="w-full py-2.5 px-4 rounded-full bg-surface text-tertiary text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            check_circle
                          </span>
                          <span>Aprovar como Legítimo</span>
                        </button>
                      </div>
                    )}

                    {item.category === 'ownership' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onCaseAction(
                              item.id,
                              'observing',
                              `Solicitação de documentos adicionais enviada (${item.protocol})`
                            )
                          }
                          className="py-2.5 px-3 rounded-full bg-surface-container-high text-on-surface text-[12px] font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            help
                          </span>
                          <span>Solicitar Info</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onCaseAction(
                              item.id,
                              'resolved',
                              `Tutoria validada para protocolo ${item.protocol}. Notificação emitida.`
                            )
                          }
                          className="py-2.5 px-3 rounded-full bg-tertiary-container text-on-tertiary text-[12px] font-semibold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            verified
                          </span>
                          <span>Validar Tutoria</span>
                        </button>
                      </div>
                    )}

                    {item.category === 'chat' && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onCaseAction(
                              item.id,
                              'observing',
                              `Usuário mantido sob observação (${item.protocol})`
                            )
                          }
                          className="py-2.5 px-3 rounded-full bg-surface-container-high text-on-surface text-[12px] font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            remove_red_eye
                          </span>
                          <span>Observação</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onCaseAction(
                              item.id,
                              'resolved',
                              `Conta suspensa com sucesso. Protocolo ${item.protocol} concluído`
                            )
                          }
                          className="py-2.5 px-3 rounded-full bg-error text-on-error text-[12px] font-semibold flex items-center justify-center gap-1 shadow-sm active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            block
                          </span>
                          <span>Suspender Conta</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Diretriz Ética */}
        <div className="bg-surface-container-high/80 rounded-xl p-4 flex gap-3 items-start shadow-sm">
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-[20px]">
              balance
            </span>
          </div>
          <div className="flex-1">
            <h4 className="text-[18px] font-semibold text-on-surface">
              Diretriz Ética de Moderação RePaw
            </h4>
            <p className="text-[12px] text-on-surface-variant mt-1 leading-relaxed">
              A denúncia não constitui prova automática. Toda ação administrativa é proporcional, documentada e guiada pela presunção de boa-fé. O usuário afetado tem direito garantido a recurso e contestação em até 48 horas úteis.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 py-2 text-on-surface-variant text-[11px] font-bold">
          <span className="material-symbols-outlined text-[16px] text-tertiary">
            lock
          </span>
          <span>Sessão autenticada e criptografada ponta a ponta</span>
        </div>
      </div>
    </div>
  );
};
