type ImagePlaceholderProps = {
  label: string;
  className?: string;
  dark?: boolean;
  src?: string;
  mobileSrc?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  width?: number;
  height?: number;
  fetchPriority?: "high" | "low" | "auto";
  fit?: "contain" | "cover";
  imgPosition?: string;
};

const ImagePlaceholder = ({
  label,
  className = "",
  dark = false,
  src,
  mobileSrc,
  loading = "lazy",
  decoding = "async",
  width,
  height,
  fetchPriority,
  fit = "contain",
  imgPosition,
}: ImagePlaceholderProps) =>
  src ? (
    <picture className="block w-full">
      {mobileSrc && <source media="(max-width: 640px)" srcSet={mobileSrc} />}
      <img
        src={src}
        alt={label}
        className={`block ${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
        style={imgPosition ? { objectPosition: imgPosition } : undefined}
        loading={loading}
        decoding={decoding}
        width={width}
        height={height}
        fetchPriority={fetchPriority}
      />
    </picture>
  ) : (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center border-2 border-dashed text-center px-4 ${
        dark
          ? "border-[hsl(var(--lp-white)/0.55)] bg-[hsl(var(--lp-white)/0.08)] text-[hsl(var(--lp-white))]"
          : "border-[hsl(var(--lp-ink)/0.35)] bg-[hsl(var(--lp-white)/0.75)] text-[hsl(var(--lp-ink))]"
      } ${className}`}
    >
      <span className="text-[14px] md:text-[16px] font-semibold leading-snug">{label}</span>
    </div>
  );

export default ImagePlaceholder;