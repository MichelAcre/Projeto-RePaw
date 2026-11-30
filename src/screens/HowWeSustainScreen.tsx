import React, { useState } from 'react';

interface HowWeSustainScreenProps {
  onBack: () => void;
  onShowToast: (msg: string) => void;
}

export const HowWeSustainScreen: React.FC<HowWeSustainScreenProps> = ({
  onBack,
  onShowToast,
}) => {
  const [selectedDonation, setSelectedDonation] = useState<'5' | '15' | '30' | 'custom'>('15');
  const [customAmount, setCustomAmount] = useState('');

  const handleDonate = () => {
    const val = selectedDonation === 'custom' ? customAmount || '25' : selectedDonation;
    onShowToast(`Chave PIX gerada para apoio solidário de R$ ${val}. Obrigado por manter o RePaw gratuito!`);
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
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          <span>Voltar</span>
        </button>
      </div>

      {/* Header */}
      <div className="px-4 md:px-0 pt-4 pb-6 flex flex-col gap-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed self-start">
          <span className="material-symbols-outlined text-[16px] material-symbols-filled">
            shield_with_heart
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wide">
            Pacto de Confiança Comunitária
          </span>
        </div>
        <h2 className="text-[24px] font-bold text-on-surface">
          Como a RePaw se Mantém
        </h2>
        <p className="text-[14px] text-on-surface-variant">
          Transparência total em nossa sustentabilidade financeira e compromisso ético irrestrito com as famílias e pets.
        </p>
      </div>

      {/* 5 Compromissos Éticos */}
      <div className="px-4 md:px-0 mb-6">
        <div className="bg-surface-container rounded-xl p-4 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary">
                <span className="material-symbols-outlined text-[22px] material-symbols-filled">
                  verified
                </span>
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-on-surface">
                  5 Compromissos Éticos
                </h3>
                <span className="text-[11px] font-bold text-tertiary">
                  Inegociáveis &amp; Auditáveis
                </span>
              </div>
            </div>
            <div className="px-2 py-1 rounded bg-surface-container-lowest text-on-surface-variant text-[11px] font-bold shadow-sm">
              Diretriz Oficial
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {[
              {
                icon: 'check',
                bg: 'bg-tertiary/15 text-tertiary',
                title: '100% Gratuito para buscar e cadastrar',
                desc: 'Nenhum tutor pagará para emitir alertas ou solicitar ajuda em sua vizinhança.',
              },
              {
                icon: 'block',
                bg: 'bg-error/15 text-error',
                title: 'Sem taxa de resgate ou comissão',
                desc: 'NUNCA lucramos com o sofrimento ou alívio de quem reencontrou seu pet.',
              },
              {
                icon: 'lock',
                bg: 'bg-primary/15 text-primary',
                title: 'Dados protegidos e nunca comercializados',
                desc: 'Telefones, endereços e fotos são sigilosos e protegidos por autenticação rígida.',
              },
              {
                icon: 'visibility_lock',
                bg: 'bg-secondary-container/20 text-secondary',
                title: 'Alertas de emergência são sempre prioridade',
                desc: 'Conteúdos institucionais jamais ocultam ou rebaixam buscas ativas de animais perdidos.',
              },
              {
                icon: 'pets',
                bg: 'bg-tertiary-container/20 text-tertiary',
                title: 'Prioridade absoluta à vida e ao bem-estar',
                desc: 'Toda decisão técnica, de produto e de design serve unicamente para salvar vidas animais.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-container-lowest"
              >
                <div
                  className={`w-6 h-6 rounded-full ${item.bg} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {item.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-on-surface">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Pillars Header */}
      <div className="px-4 md:px-0 mb-4">
        <h3 className="text-[20px] font-bold text-on-surface">
          Fontes de Receita Responsável
        </h3>
        <p className="text-[14px] text-on-surface-variant">
          Quatro pilares independentes que cobrem os custos de infraestrutura e equipe sem comprometer nossa missão.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="px-4 md:px-0 grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Pilar 01: Doações Voluntárias */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-col gap-3.5 justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                  <span className="material-symbols-outlined text-[20px]">
                    volunteer_activism
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-secondary uppercase font-bold block">
                    Pilar 01
                  </span>
                  <h4 className="text-[18px] font-semibold text-on-surface">
                    Doações Voluntárias
                  </h4>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold">
                Apoio Solidário
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              Contribuições diretas de quem encontrou seu pet ou de vizinhos que apoiam a causa em sua região.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 bg-surface-container-low p-3 rounded-lg">
            <span className="text-[11px] font-bold text-on-surface-variant">
              Escolha uma contribuição pontual:
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  ['5', 'R$ 5'],
                  ['15', 'R$ 15'],
                  ['30', 'R$ 30'],
                  ['custom', 'Outro'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSelectedDonation(val)}
                  className={`py-2 px-1 rounded-lg text-center text-[13px] font-semibold transition-transform active:scale-95 shadow-sm ${
                    selectedDonation === val
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {selectedDonation === 'custom' && (
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[12px] font-semibold text-on-surface-variant">
                  R$
                </span>
                <input
                  type="number"
                  min={1}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Valor livre"
                  className="h-10 px-2.5 rounded-lg bg-surface-container-lowest text-on-surface text-[14px] w-full outline-none"
                />
              </div>
            )}
            <button
              type="button"
              onClick={handleDonate}
              className="w-full h-11 rounded-full bg-secondary-container text-on-secondary font-semibold text-[13px] flex items-center justify-center gap-1.5 active:scale-95 shadow-md transition-transform"
            >
              <span className="material-symbols-outlined text-[18px]">
                favorite
              </span>
              Apoiar Servidores e Alertas (PIX)
            </button>
          </div>
        </div>

        {/* Pilar 02: Rede Veterinária Local */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-col gap-3.5 justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                  <span className="material-symbols-outlined text-[20px]">
                    local_hospital
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-primary uppercase font-bold block">
                    Pilar 02
                  </span>
                  <h4 className="text-[18px] font-semibold text-on-surface">
                    Rede Veterinária Local
                  </h4>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[11px] font-semibold">
                Parceiros Locais
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              Clínicas e pet shops do bairro contribuem mensalmente para receber alertas diretos e oferecer primeiros atendimentos a animais resgatados.
            </p>
          </div>

          <div className="bg-surface-container-low rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-on-surface-variant uppercase">
                Exemplo de Integração
              </span>
              <span className="text-[11px] font-bold text-tertiary flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  verified
                </span>
                Selo Ativo
              </span>
            </div>
            <div className="flex items-center gap-2.5 bg-surface-container-lowest p-2.5 rounded-lg">
              <div className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  medical_services
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-semibold text-on-surface truncate">
                    Clínica VetPopular
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-tertiary/15 text-tertiary text-[10px] font-bold shrink-0">
                    Perdizes
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant truncate">
                  Pronto-atendimento 24h • Leitor de Microchip
                </p>
              </div>
            </div>
            <p className="text-[11px] text-outline">
              Importante: Apoiadores nunca compram posições no radar de buscas. O feed sempre organiza por proximidade geográfica do pet perdido.
            </p>
          </div>
        </div>

        {/* Pilar 03: Publicidade Responsável */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-col gap-3.5 justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">
                    campaign
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-on-surface-variant uppercase font-bold block">
                    Pilar 03
                  </span>
                  <h4 className="text-[18px] font-semibold text-on-surface">
                    Publicidade Responsável
                  </h4>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold">
                Sem Rastreamento Invasivo
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              Espaços dedicados exclusivamente a produtos de nutrição, saúde e identificação animal, em posições isoladas de feeds críticos.
            </p>
          </div>

          <div className="bg-surface-container-low rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-on-surface-variant uppercase">
                Formato Padrão Permitido
              </span>
              <span className="text-[11px] font-bold text-outline">
                Sinalizado
              </span>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-2.5 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    nutrition
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] font-semibold text-on-surface truncate">
                      Ração Natural Pet
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-outline text-[10px] font-bold shrink-0">
                      Anúncio Ético
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant truncate">
                    Alimentação balanceada sem corantes
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline text-[18px]">
                open_in_new
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-tertiary">
                check_circle
              </span>
              <span className="text-[12px]">
                Espaço delimitado. Jamais intercalado com fotos de cães ou gatos sumidos.
              </span>
            </div>
          </div>
        </div>

        {/* Pilar 04: Módulos para Abrigos e ONGs */}
        <div className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-col gap-3.5 justify-between">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-primary-fixed-dim flex items-center justify-center text-on-primary-fixed">
                  <span className="material-symbols-outlined text-[20px]">
                    apartment
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-primary uppercase font-bold block">
                    Pilar 04
                  </span>
                  <h4 className="text-[18px] font-semibold text-on-surface">
                    Módulos para Abrigos e ONGs
                  </h4>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary text-[11px] font-semibold">
                Software Social
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant">
              Assinaturas corporativas acessíveis para grandes instituições que necessitam de painéis avançados de gestão, relatórios de microchip e histórico clínico.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  groups
                </span>
                <span className="text-[12px] font-semibold text-on-surface">
                  Gestão de Voluntários
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Acesso compartilhado e permissões de resgate.
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  summarize
                </span>
                <span className="text-[12px] font-semibold text-on-surface">
                  Histórico Veterinário
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Prontuário unificado por animal abrigado.
                </span>
              </div>
            </div>
            <p className="text-[12px] text-tertiary font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                favorite
              </span>
              Pequenos protetores independentes mantêm acesso gratuito vitalício.
            </p>
          </div>
        </div>
      </div>

      {/* Prestação de Contas Aberta */}
      <div className="px-4 md:px-0 mb-8">
        <div className="bg-surface-container rounded-xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[22px]">
                account_balance_wallet
              </span>
            </div>
            <div>
              <h3 className="text-[18px] font-semibold text-on-surface">
                Prestação de Contas Aberta
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                Como cada centavo arrecadado é reinvestido na causa
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {[
              {
                icon: 'dns',
                color: 'text-primary',
                bar: 'bg-primary-container',
                label: 'Servidores em Nuvem & Notificações Push',
                pct: 52,
                desc: 'Disponibilidade 24/7 e disparo de raio geográfico em tempo real.',
              },
              {
                icon: 'security',
                color: 'text-secondary',
                bar: 'bg-secondary-container',
                label: 'Auditoria Humana Antifraude & Proteção de Tutores',
                pct: 28,
                desc: 'Equipe monitorando tentativas de golpes de resgate e extorsão.',
              },
              {
                icon: 'neurology',
                color: 'text-tertiary',
                bar: 'bg-tertiary-container',
                label: 'Visão Computacional & Reconhecimento Facial Pet',
                pct: 20,
                desc: 'Modelos de IA treinados para cruzar focinhos e manchas de pelagem.',
              },
            ].map((row) => (
              <div key={row.label} className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] font-semibold text-on-surface flex items-center gap-1">
                    <span className={`material-symbols-outlined text-[16px] ${row.color}`}>
                      {row.icon}
                    </span>
                    {row.label}
                  </span>
                  <span className={`text-[12px] font-bold tabular-nums ${row.color}`}>
                    {row.pct}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className={`h-full ${row.bar} rounded-full`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="text-[12px] text-on-surface-variant">
                  {row.desc}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-on-surface-variant">
            <span className="text-[11px] font-bold">
              Última auditoria independente: Maio/2024
            </span>
            <button
              type="button"
              onClick={() =>
                onShowToast('Relatório financeiro completo aberto para consulta.')
              }
              className="text-[11px] font-bold text-primary flex items-center gap-1 underline underline-offset-2"
            >
              Ver Relatório Completo (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-4 flex flex-col items-center text-center gap-1.5">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
          <span className="material-symbols-outlined text-[24px]">balance</span>
        </div>
        <p className="text-[18px] font-semibold text-on-surface">
          Dúvidas sobre nossas finanças?
        </p>
        <p className="text-[12px] text-on-surface-variant max-w-xs">
          Nosso conselho comunitário responde publicamente a qualquer tutor ou parceiro.
        </p>
        <button
          type="button"
          onClick={() =>
            onShowToast('Mensagem encaminhada para a Diretoria Ética RePaw.')
          }
          className="mt-2 px-6 h-11 rounded-full bg-surface-container text-primary font-semibold text-[12px] active:scale-95 transition-transform flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">mail</span>
          Falar com a Diretoria Ética
        </button>
      </div>
    </div>
  );
};
