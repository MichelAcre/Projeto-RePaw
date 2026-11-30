import React, { useState } from 'react';
import { COMMITMENT_BANNER_IMAGE } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

interface AnimalCommitmentScreenProps {
  onBack: () => void;
  onSubmitReport: (type: string, locationRef: string, details: string) => void;
}

export const AnimalCommitmentScreen: React.FC<AnimalCommitmentScreenProps> = ({
  onBack,
  onSubmitReport,
}) => {
  const [reportOpen, setReportOpen] = useState(false);
  const [occurrenceType, setOccurrenceType] = useState(
    'Maus-tratos ativos ou animal em sofrimento'
  );
  const [locationRef, setLocationRef] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitReport(
      occurrenceType,
      locationRef.trim() || 'Região Central, SP',
      details.trim() ||
        'Relato urgente enviado pela Central de Defesa Animal.'
    );
    setLocationRef('');
    setDetails('');
    setReportOpen(false);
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
          <span>Voltar</span>
        </button>
      </div>

      {/* Hero Section: Compassion & Core Pledge */}
      <div className="px-4 md:px-0 pt-4 pb-6">
        <div className="relative overflow-hidden bg-primary-fixed/40 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm">
              <span className="material-symbols-outlined text-[22px] material-symbols-filled">
                pets
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-primary -ml-3 shadow-sm">
              <span className="material-symbols-outlined text-[18px] material-symbols-filled">
                favorite
              </span>
            </div>
            <span className="bg-primary/10 text-primary text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Manifesto Ético
            </span>
          </div>
          <h2 className="text-[24px] font-bold text-on-surface mb-1.5">
            Nosso Compromisso com os Animais
          </h2>
          <p className="text-[14px] text-on-surface-variant leading-relaxed">
            A tecnologia a serviço do respeito, segurança e proteção incondicional da vida animal. Cada linha de código prioriza a dignidade dos nossos companheiros.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="bg-surface-container-lowest p-2.5 rounded-lg flex items-center gap-1.5 shadow-sm">
              <span className="material-symbols-outlined text-tertiary text-[20px] material-symbols-filled">
                verified
              </span>
              <span className="text-[12px] font-semibold text-on-surface">
                100% Pró-Bem-Estar
              </span>
            </div>
            <div className="bg-surface-container-lowest p-2.5 rounded-lg flex items-center gap-1.5 shadow-sm">
              <span className="material-symbols-outlined text-secondary text-[20px] material-symbols-filled">
                shield
              </span>
              <span className="text-[12px] font-semibold text-on-surface">
                Auditoria Contínua
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Physical Safety Guidelines */}
      <div className="px-4 md:px-0 mb-8">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="material-symbols-outlined text-primary text-[22px]">
            health_and_safety
          </span>
          <h3 className="text-[18px] font-semibold text-on-surface">
            Diretrizes de Segurança Física
          </h3>
        </div>
        <p className="text-[12px] text-on-surface-variant mb-4">
          A aproximação impulsiva pode assustar o animal e gerar acidentes no trânsito. Siga sempre o protocolo protetor:
        </p>
        <div className="space-y-2.5">
          {[
            {
              icon: 'do_not_disturb_on',
              iconBg: 'bg-surface-container-high text-primary',
              title: 'Nunca corra atrás ou encurrale',
              desc: 'Animais desorientados entram em pânico facilmente. Abaixe-se lateralmente, evite contato visual direto e ofereça petisco suave ou água fresca com paciência.',
            },
            {
              icon: 'emergency',
              iconBg: 'bg-error-container text-error',
              title: 'Animais feridos ou reativos',
              desc: 'A dor altera o comportamento. Não tente imobilização amadora. Acione imediatamente o Corpo de Bombeiros (193), o Centro de Zoonoses ou clínicas veterinárias parceiras com contenção adequada.',
            },
            {
              icon: 'group',
              iconBg: 'bg-surface-variant text-on-surface-variant',
              title: 'Reencontro em Ambiente Neutro',
              desc: 'Marque o reencontro sempre durante o dia em locais públicos monitorados (postos policiais, praças movimentadas ou clínicas). Verifique coleiras, cicatrizes e reações espontâneas de afeto mútuo.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-surface-container-low p-4 rounded-xl shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-lg ${card.iconBg} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {card.icon}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-[14px] font-semibold text-on-surface mb-0.5">
                    {card.title}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant leading-normal">
                    {card.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Break / Image Banner */}
      <div className="px-4 md:px-0 mb-8">
        <div className="relative h-52 rounded-xl overflow-hidden shadow-sm">
          <SafeImage
            src={COMMITMENT_BANNER_IMAGE}
            alt="Cão acolhido com carinho em clínica veterinária"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/30 to-transparent flex items-end p-4">
            <p className="text-[13px] font-semibold text-on-primary">
              “A proteção de vidas inocentes nunca cede espaço para conveniência ou descuido.”
            </p>
          </div>
        </div>
      </div>

      {/* Section 2: Technological Ethics */}
      <div className="px-4 md:px-0 mb-8">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="material-symbols-outlined text-tertiary text-[22px]">
            psychology
          </span>
          <h3 className="text-[18px] font-semibold text-on-surface">
            Ética Tecnológica &amp; IA Responsável
          </h3>
        </div>
        <p className="text-[12px] text-on-surface-variant mb-4">
          Como construímos algoritmos que respeitam a integridade física e emocional de cada pet.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-[24px]">
                science
              </span>
              <h4 className="text-[14px] font-semibold text-on-surface">
                Zero Testes com Animais Vivos
              </h4>
            </div>
            <p className="text-[12px] text-on-surface-variant">
              Nossa inteligência artificial de reconhecimento morfológico é desenvolvida 100% com imagens digitais doadas conscientemente por tutores e bases sintéticas simuladas. Nenhum animal jamais é submetido a testes para treinar nossos modelos.
            </p>
            <div className="self-start mt-1 bg-tertiary-container/10 px-2.5 py-0.5 rounded-full text-tertiary text-[11px] font-bold">
              Garantia Certificada RePaw
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[24px]">
                balance
              </span>
              <h4 className="text-[14px] font-semibold text-on-surface">
                IA como Apoio, Nunca Veredito
              </h4>
            </div>
            <p className="text-[12px] text-on-surface-variant">
              Modelos de visão computacional comparam marcas faciais, pelagem e manchas corporais gerando probabilidades estatísticas. Contudo, o critério definitivo de devolução exige a soberania humana: histórico médico, fotos prévias e comprovação afetiva.
            </p>
            <div className="self-start mt-1 bg-primary/10 px-2.5 py-0.5 rounded-full text-primary text-[11px] font-bold">
              Supervisão Humana Permanente
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Community Rules & Zero Tolerance */}
      <div className="px-4 md:px-0 mb-8">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="material-symbols-outlined text-error text-[22px]">
            policy
          </span>
          <h3 className="text-[18px] font-semibold text-on-surface">
            Tolerância Zero na Comunidade
          </h3>
        </div>
        <p className="text-[12px] text-on-surface-variant mb-4">
          Práticas estritamente proibidas sujeitas a banimento perpétuo e encaminhamento criminal imediato às autoridades brasileiras:
        </p>
        <div className="bg-surface-container-low rounded-xl p-4 space-y-4 shadow-sm">
          {[
            {
              title: 'Maus-tratos e Crueldade',
              desc: 'Imagens de dor, negligência intencional ou exploração abusiva de animais. Violação da Lei Federal nº 9.605/1998 (Lei de Crimes Ambientais).',
            },
            {
              title: 'Comércio Disfarçado de Doação',
              desc: 'Cobrança de "taxas de raça" ou venda ilegal de filhotes travestida de resgate comunitário.',
            },
            {
              title: 'Extorsão & Falsas Recompensas',
              desc: 'Exigência de depósitos antecipados ou Pix como condição de devolução de pet localizado. Golpes são denunciados de pronto.',
            },
            {
              title: 'Anúncios e Fotos Fraudulentas',
              desc: 'Uso de imagens da internet para ludibriar membros da vizinhança ou desviar atenção comunitária.',
            },
          ].map((rule) => (
            <div key={rule.title} className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
                block
              </span>
              <div>
                <span className="text-[12px] font-semibold text-on-surface block">
                  {rule.title}
                </span>
                <span className="text-[12px] text-on-surface-variant">
                  {rule.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Emergency Reporting Card */}
      <div className="px-4 md:px-0 mb-6">
        <div className="bg-error-container/40 p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-full bg-error flex items-center justify-center text-on-error shrink-0">
              <span className="material-symbols-outlined text-[22px]">
                report
              </span>
            </div>
            <div>
              <h4 className="text-[18px] font-semibold text-on-error-container">
                Presenciou Abuso ou Perigo?
              </h4>
              <span className="text-[11px] font-bold text-on-error-container/80">
                Canal Direto de Defesa Animal
              </span>
            </div>
          </div>
          <p className="text-[12px] text-on-surface-variant mb-4">
            Se um animal está sofrendo risco de morte, abandono em flagrante ou crueldade extrema, acione as instâncias legais imediatamente:
          </p>

          <div className="space-y-2 mb-4">
            <a
              href="tel:190"
              className="flex items-center justify-between p-2.5 bg-surface-container-lowest rounded-lg shadow-sm text-on-surface hover:bg-surface-container-low"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  local_police
                </span>
                <span className="text-[12px] font-semibold">
                  Polícia Militar (Flagrante)
                </span>
              </div>
              <span className="text-[14px] font-bold text-primary">190</span>
            </a>
            <a
              href="tel:181"
              className="flex items-center justify-between p-2.5 bg-surface-container-lowest rounded-lg shadow-sm text-on-surface hover:bg-surface-container-low"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  record_voice_over
                </span>
                <span className="text-[12px] font-semibold">
                  Disque Denúncia Anônimo
                </span>
              </div>
              <span className="text-[14px] font-bold text-secondary">181</span>
            </a>
            <a
              href="tel:0800618080"
              className="flex items-center justify-between p-2.5 bg-surface-container-lowest rounded-lg shadow-sm text-on-surface hover:bg-surface-container-low"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary text-[20px]">
                  forest
                </span>
                <span className="text-[12px] font-semibold">
                  Linha Verde - IBAMA
                </span>
              </div>
              <span className="text-[12px] font-bold text-tertiary">
                0800 61 8080
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="w-full h-12 bg-error text-on-error rounded-full font-semibold text-[14px] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">
              warning
            </span>
            Reportar Situação Crítica no App
          </button>
        </div>
      </div>

      {/* Signoff Footnote */}
      <div className="px-4 text-center pt-2">
        <p className="text-[11px] font-bold text-on-surface-variant">
          RePaw Brasil • Documento de Governança Ética e Bem-Estar Animal
        </p>
      </div>

      {/* Report Modal */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center"
          onClick={() => setReportOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg bg-surface-container-lowest rounded-t-2xl sm:rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-error">
                <span className="material-symbols-outlined text-[24px]">
                  flag
                </span>
                <h3 className="text-[18px] font-semibold text-on-surface">
                  Denúncia Urgente
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>
            <p className="text-[12px] text-on-surface-variant mb-4">
              Nossa equipe de moderação ética atua 24/7 com prioridade máxima para incidentes de bem-estar.
            </p>
            <div className="space-y-3 mb-4">
              <label className="block">
                <span className="text-[12px] font-semibold text-on-surface mb-1 block">
                  Tipo de Ocorrência
                </span>
                <select
                  value={occurrenceType}
                  onChange={(e) => setOccurrenceType(e.target.value)}
                  className="w-full h-12 rounded-lg bg-surface-container-low px-3 text-[14px] text-on-surface focus:outline-none"
                >
                  <option>Maus-tratos ativos ou animal em sofrimento</option>
                  <option>Golpe financeiro ou pedido de resgate falso</option>
                  <option>Comércio ilícito disfarçado</option>
                  <option>Perfil suspeito ou publicação enganosa</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[12px] font-semibold text-on-surface mb-1 block">
                  Localização aproximada ou ID da publicação
                </span>
                <input
                  type="text"
                  value={locationRef}
                  onChange={(e) => setLocationRef(e.target.value)}
                  placeholder="Ex: Bairro Santana, SP ou @pet_1092"
                  className="w-full h-12 rounded-lg bg-surface-container-low px-3 text-[14px] text-on-surface focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[12px] font-semibold text-on-surface mb-1 block">
                  Relato breve dos fatos
                </span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Descreva sucintamente o ocorrido com o máximo de detalhes respeitosos..."
                  className="w-full rounded-lg bg-surface-container-low p-3 text-[14px] text-on-surface focus:outline-none resize-none"
                />
              </label>
            </div>
            <button
              type="submit"
              className="w-full h-12 bg-secondary-container text-on-primary rounded-full font-semibold text-[14px] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">
                send
              </span>
              Enviar para Moderação Imediata
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
