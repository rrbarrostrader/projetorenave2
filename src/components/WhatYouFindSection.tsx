import checkMark from "@/assets/check-mark.svg";
import ImagePlaceholder from "./ImagePlaceholder";
import heroRevenda from "@/assets/hero-revenda";

const items = [
  {
    title: "Entenda as operações",
    description:
      "Compreenda os principais cenários com veículos próprios e consignados. Diferencie registro de estoque, documentação e transferência para reconhecer qual situação precisa ser analisada.",
  },
  {
    title: "Documentos e responsabilidades",
    description:
      "Entenda as funções dos principais documentos e a participação da loja, proprietário, comprador e profissionais envolvidos. Saiba quais informações reunir para conversar com cada responsável.",
  },
  {
    title: "Aprenda com casos e fluxos",
    description:
      "Acompanhe situações fictícias comentadas e sequências visuais que conectam os conceitos à rotina. Identifique pontos de atenção e etapas que dependem de confirmação.",
  },
  {
    title: "Confira e encaminhe pendências",
    description:
      "Utilize perguntas e checklists para organizar a conferência, reconhecer o que falta e identificar o responsável ou canal apropriado para o próximo encaminhamento.",
  },
];

const WhatYouFindSection = () => {
  return (
    <section
      className="py-[40px] md:py-[70px] px-5 md:px-[60px]"
      style={{ backgroundColor: "hsl(var(--lp-green-pale))" }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-[30px] md:mb-[50px]">
          <h2
            className="text-[26px] md:text-[38px] leading-tight"
            style={{
              fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
              fontWeight: 700,
              color: "hsl(var(--lp-white))",
            }}
          >
            O que você encontra no RENAVE na Prática
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          <div className="w-full">
            <ImagePlaceholder src={heroRevenda} label="Equipe da revenda conferindo documento no showroom, com manual RENAVE na Prática, checklist e chave sobre a mesa" className="w-full aspect-[4/5] md:aspect-[9/10] rounded-[16px] shadow-[0_4px_20px_hsl(var(--lp-dark)/0.25)]" fit="cover" imgPosition="center 35%" loading="lazy" width={840} height={1050} />
          </div>

          <div className="flex flex-col gap-4 md:gap-5">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-[16px] p-5 md:p-6"
                style={{
                  backgroundColor: "hsl(var(--lp-white))",
                  boxShadow: "0 4px 20px hsl(var(--lp-dark) / 0.08)",
                  border: "1px solid hsl(var(--lp-dark) / 0.06)",
                }}
              >
                <img
                  src={checkMark}
                  alt=""
                  aria-hidden="true"
                  className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] flex-shrink-0 mt-0.5"
                />
                <div>
                  <h3
                    className="text-[16px] md:text-[18px] mb-1.5"
                    style={{
                      fontFamily:
                        "Montserrat, Inter, Lato, system-ui, sans-serif",
                      fontWeight: 700,
                      color: "hsl(var(--lp-dark))",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[15px] md:text-[19px] leading-[1.5]"
                    style={{
                      fontFamily:
                        "Montserrat, Inter, Lato, system-ui, sans-serif",
                      fontWeight: 500,
                      color: "hsl(var(--lp-dark) / 0.75)",
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatYouFindSection;
