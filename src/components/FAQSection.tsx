import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "Como recebo o RENAVE na Prática?",
    answer: "Você recebe o acesso por WhatsApp e e-mail após a confirmação do pagamento.",
  },
  {
    question: "Qual é o formato do material?",
    answer:
      "O manual e os quatro bônus são digitais, em PDF. Você pode baixar os arquivos e consultar em celular, tablet ou computador com leitor de PDF.",
  },
  {
    question: "Para quem o manual foi criado?",
    answer:
      "Para donos, gerentes e responsáveis administrativos ou documentais de revendas que precisam compreender as operações, conferir informações, orientar funcionários e acompanhar encaminhamentos.",
  },
  {
    question: "Como localizo uma situação no manual?",
    answer:
      "O conteúdo conta com índice por situação. Você pode estudar em sequência para compreender os conceitos e depois consultar o assunto relacionado à dúvida da rotina.",
  },
  {
    question: "O material aborda veículos próprios da loja?",
    answer:
      "Sim. Aborda compra de particular, veículo já pertencente ao estabelecimento, operações entre lojas e venda de veículo próprio, com explicações e pontos de conferência.",
  },
  {
    question: "O manual também aborda consignados?",
    answer:
      "Sim. Apresenta participantes, responsabilidades e pontos de atenção na consignação, incluindo recebimento, venda, devolução e confirmações aplicáveis ao cenário.",
  },
  {
    question: "Há casos práticos no material?",
    answer:
      "Sim. O manual utiliza situações fictícias comentadas para relacionar os conceitos à rotina, com explicações, responsabilidades, fluxos e conferências.",
  },
  {
    question: "O manual explica documentos e responsabilidades?",
    answer:
      "Sim. Apresenta as funções dos principais documentos e a participação dos envolvidos conforme a situação, ajudando a organizar informações e dúvidas para o encaminhamento.",
  },
  {
    question: "Como são tratadas as diferenças locais?",
    answer:
      "A base é educativa nacional. O conteúdo distingue orientações gerais dos procedimentos e condições que precisam ser confirmados na UF, na integradora ou com o órgão competente.",
  },
  {
    question: "O manual substitui orientação profissional?",
    answer:
      "Não. É um material educativo de apoio à compreensão e à organização. Não substitui orientação profissional, não realiza credenciamento ou regularização e não garante transferência, financiamento ou ausência de multas.",
  },
  {
    question: "Posso imprimir o material?",
    answer:
      "Sim. Você pode imprimir o manual, os bônus ou as páginas que desejar para consulta e uso interno, respeitando os direitos autorais.",
  },
  {
    question: "Como funciona o acesso e o que muda entre os planos?",
    answer:
      "O acesso ao material para download é vitalício. Bônus disponíveis somente no Plano Completo. A entrega é idêntica, sem promessa de suporte, atualizações ou hospedagem perpétuos.",
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "A garantia comercial é de 15 dias. Você pode solicitar o reembolso dentro desse prazo sem precisar comprovar a ineficácia do material.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const scrollToOffer = () => {
    document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[hsl(var(--lp-ivory))] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[hsl(var(--lp-teal))]">
            Tire suas dúvidas
          </p>
          <h2 className="mt-2 text-[26px] font-black tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[38px]">
            Perguntas frequentes
          </h2>
          <p className="mt-2 text-[15px] text-[hsl(var(--lp-ink-muted))] sm:text-[17px]">
            Confira os principais detalhes antes de escolher seu plano
          </p>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-shadow duration-200 ${
                  isOpen
                    ? "border-[#0b766d]/40 shadow-[0_8px_24px_rgba(16,42,58,0.1)]"
                    : "border-[#d8e2df] shadow-[0_2px_10px_rgba(16,42,58,0.04)]"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left sm:p-5"
                >
                  <span className="text-[15px] font-extrabold leading-snug text-[hsl(var(--lp-ink))] sm:text-[17px]">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#a8e820] text-[#102a3a]"
                        : "bg-[#eaf3ef] text-[#0b766d]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-4 pb-4 sm:px-5 sm:pb-5"
                  >
                    <p className="text-[14px] leading-[1.65] text-[hsl(var(--lp-ink-muted))] sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <button type="button" onClick={scrollToOffer} className="lp-cta-btn w-full sm:w-auto">
            <span>QUERO APROVEITAR</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
