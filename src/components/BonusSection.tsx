import { Check } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import preparation from "@/assets/02_Bonus_Preparacao.webp.asset.json";
import responsibilities from "@/assets/03_Bonus_Responsabilidades.webp.asset.json";
import training from "@/assets/04_Bonus_Treinamento.webp.asset.json";
import conference from "@/assets/05_Bonus_Conferencia.webp.asset.json";

const bonuses = [
  {
    number: 1,
    image: preparation.url,
    title: "Checklist de Preparação da Revenda para o RENAVE",
    description:
      "Folha imprimível em PDF para conferir situação cadastral, acessos, integradora, responsáveis internos e orientações aplicáveis. Organize a preparação e identifique confirmações pendentes. Não constitui aprovação oficial.",
    value: "R$ 17,90",
  },
  {
    number: 2,
    image: responsibilities.url,
    title: "Quem Faz o Quê — Quadro de Responsabilidades",
    description:
      "Quadro em PDF com participantes, responsabilidades por cenário, informações a reunir e encaminhamentos. Um apoio para orientar quem acompanha cada ponto, sem substituir atribuições legais ou orientação profissional.",
    value: "R$ 19,90",
  },
  {
    number: 3,
    image: training.url,
    title: "Roteiro de Treinamento da Equipe",
    description:
      "Roteiro em PDF para apresentar conceitos, discutir os casos do manual e registrar dúvidas que precisam de confirmação. Um ponto de partida para organizar a orientação interna. Não equivale a curso certificado.",
    value: "R$ 17,90",
  },
  {
    number: 4,
    image: conference.url,
    title: "Ficha de Conferência da Operação",
    description:
      "Formulário estático em PDF para registrar operação, pontos conferidos, pendências, responsável, próxima ação e referência da evidência. Organize a conferência sem depender de anotações soltas. Não é sistema ou painel automatizado.",
    value: "R$ 14,90",
  },
];

const BonusSection = () => {
  return (
    <section className="bg-[hsl(var(--lp-teal-soft))] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-9 max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[hsl(var(--lp-teal))]">
            Exclusivo do Plano Completo
          </p>
          <h2 className="mt-2 text-[26px] font-black leading-[1.08] tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[38px]">
            BÔNUS DISPONÍVEIS SOMENTE{" "}
            <span className="text-[hsl(var(--lp-teal))]">NO PLANO COMPLETO</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[hsl(var(--lp-ink-muted))] sm:text-[17px]">
            Quatro ferramentas práticas para transformar leitura em rotina na sua revenda.
          </p>
          <div className="mt-4 inline-flex items-center rounded-full bg-[#a8e820] px-4 py-2 text-[11px] font-black uppercase tracking-[0.06em] text-[#102a3a] sm:text-[12px]">
            R$ 70,60 em bônus — incluídos sem custo extra
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {bonuses.map((bonus) => (
            <article
              key={bonus.number}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#d3e3dc] bg-white shadow-[0_10px_28px_rgba(16,42,58,0.08)]"
            >
              <div className="flex flex-col items-center bg-[#f7f4ed]/60 px-4 pt-4 pb-2">
                <span className="self-start rounded-full bg-[#a8e820] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-[#102a3a]">
                  Bônus #{bonus.number}
                </span>
                <div className="mt-2 w-full">
                  <ImagePlaceholder
                    src={bonus.image}
                    label={`Bônus ${bonus.number}: ${bonus.title}`}
                    loading="lazy"
                    width={1254}
                    height={1254}
                    className="mx-auto aspect-square w-full max-w-[240px]"
                  />
                </div>
              </div>

              <div className="flex flex-grow flex-col p-5 text-left">
                <h3 className="text-[16px] font-extrabold leading-[1.25] text-[hsl(var(--lp-ink))] sm:text-[17px]">
                  {bonus.title}
                </h3>

                <div className="mt-3 flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--lp-check))]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <p className="text-[13px] leading-[1.55] text-[hsl(var(--lp-ink-muted))] sm:text-[14px]">
                    {bonus.description}
                  </p>
                </div>

                <div className="mt-auto pt-4">
                  <div className="inline-flex max-w-full items-center rounded-full bg-[#edfbd6] px-3 py-1.5 text-[11px] font-extrabold text-[#102a3a] border border-[#a8e820]">
                    Valor atribuído: {bonus.value} — INCLUÍDO
                  </div>
                  <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-[0.04em] text-[hsl(var(--lp-danger))]">
                    Sem cobrança adicional no Plano Completo
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
