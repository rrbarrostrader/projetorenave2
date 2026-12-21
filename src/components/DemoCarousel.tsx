import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import ImagePlaceholder from "./ImagePlaceholder";
import page1 from "@/assets/1_11zon.webp.asset.json";
import page5 from "@/assets/5_11zon.webp.asset.json";
import page6 from "@/assets/6_11zon.webp.asset.json";
import page7 from "@/assets/7_11zon.webp.asset.json";
import page8 from "@/assets/8_11zon.webp.asset.json";
import page11 from "@/assets/11_11zon.webp.asset.json";
import page15 from "@/assets/15_11zon.webp.asset.json";
import page17 from "@/assets/17_11zon.webp.asset.json";
import page23 from "@/assets/23_11zon.webp.asset.json";
import page25 from "@/assets/25_11zon.webp.asset.json";

const pages = [
  { asset: page1, title: "Capa — RENAVE na Prática" },
  { asset: page5, title: "Estoque não é transferência" },
  { asset: page6, title: "Quem participa" },
  { asset: page7, title: "Três documentos, três funções" },
  { asset: page8, title: "Preparação da loja" },
  { asset: page11, title: "Compra de particular: o fluxo" },
  { asset: page15, title: "Antes de receber o consignado" },
  { asset: page17, title: "Consignação: caso comentado" },
  { asset: page23, title: "Pendências sem duplicidade" },
  { asset: page25, title: "Responsável, ação e evidência" },
];

const DemoCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", watchDrag: true, containScroll: false },
    [
      AutoScroll({
        speed: 1.5,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: false,
      }),
    ]
  );

  return (
    <section
      id="demo-carousel"
      className="overflow-hidden bg-[hsl(var(--lp-ivory))] py-12 sm:py-16"
    >
      <div className="mx-auto mb-8 max-w-3xl px-5 text-center sm:mb-10">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-[hsl(var(--lp-teal))]">
          Veja por dentro do material
        </p>
        <h2 className="mt-2 text-[26px] font-black leading-[1.12] tracking-[-0.03em] text-[hsl(var(--lp-ink))] sm:text-[38px]">
          Entenda a situação, reconheça os envolvidos e saiba o que conferir
        </h2>
        <p className="mt-3 text-[14px] leading-[1.6] text-[hsl(var(--lp-ink-muted))] sm:text-[16px]">
          Deslize ou arraste para ver páginas reais do manual — casos comentados, fluxos visuais e
          quadros de conferência.
        </p>
      </div>

      <div className="relative">
        <div
          className="cursor-grab overflow-hidden touch-pan-y active:cursor-grabbing"
          ref={emblaRef}
          aria-label="Páginas do manual"
          aria-roledescription="carrossel"
        >
          <div className="flex items-center">
            {pages.map((page, index) => (
              <div
                key={page.asset.asset_id}
                aria-label={`${index + 1} de ${pages.length}`}
                aria-roledescription="slide"
                className="min-w-0 flex-[0_0_76%] px-2.5 sm:flex-[0_0_48%] sm:px-3 md:flex-[0_0_36%] lg:flex-[0_0_26%]"
              >
                <ImagePlaceholder
                  src={page.asset.url}
                  label={page.title}
                  loading="eager"
                  width={707}
                  height={1000}
                  className="h-auto w-full rounded-xl border border-[#d8e2df] shadow-[0_10px_28px_rgba(16,42,58,0.12)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoCarousel;
