import seloGarantia from "@/assets/selo-garantia-15-dias.avif";

const GuaranteeSection = () => {
  return (
    <section className="bg-[hsl(var(--lp-ivory))] px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-[#163d5b] bg-[#0f3149] p-6 text-white shadow-[0_18px_40px_rgba(15,49,73,0.18)] md:flex-row md:gap-10 md:p-10">
          <div className="shrink-0">
            <img
              src={seloGarantia}
              alt="Selo de garantia de 15 dias"
              width={200}
              height={200}
              className="h-[160px] w-[160px] object-contain sm:h-[200px] sm:w-[200px]"
              loading="lazy"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-[24px] font-black leading-[1.15] text-white sm:text-[32px]">
              Garantia de <span className="text-[#dff56d]">15 dias</span>
            </h2>
            <p className="mt-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#dff56d] sm:text-[15px]">
              Você tem 15 dias para avaliar o material
            </p>
            <p className="mt-3 text-[15px] leading-[1.65] text-white/90 sm:text-[17px]">
              Você terá{" "}
              <strong className="text-white">
                15 dias para acessar e avaliar o manual e os quatro bônus
              </strong>
              . Se decidir não continuar,{" "}
              <strong className="text-white">
                solicite o reembolso dentro desse prazo e devolveremos o valor pago
              </strong>
              . Não é necessário comprovar que o material não funcionou para solicitar a devolução.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
