import { useEffect, useRef, useState } from "react";

/* Carrossel genérico: scroll-snap + setas + indicadores */

const MEDIA_INTERVAL = 3000;

function resolveMediaSource(source) {
  const base = import.meta.env.BASE_URL;
  if (
    source.startsWith(base) ||
    /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(source)
  ) {
    return source;
  }
  return `${base}${source.replace(/^\/+/, "")}`;
}

function getMedia(item) {
  const rawMedia = item.media ?? item.img;
  const mediaList = Array.isArray(rawMedia)
    ? rawMedia
    : rawMedia
      ? [rawMedia]
      : [];

  return mediaList.flatMap((entry) => {
    const media = typeof entry === "string" ? { src: entry } : entry;
    if (!media?.src || typeof media.src !== "string") return [];
    const isVideo =
      media.type === "video" ||
      /\.(mp4|webm|ogg|mov)(?:[?#].*)?$/i.test(media.src);
    return [
      {
        src: resolveMediaSource(media.src),
        type: isVideo ? "video" : "image",
        alt: media.alt || item.title,
        poster: media.poster ? resolveMediaSource(media.poster) : undefined,
      },
    ];
  });
}

function MediaLayer({ media, active, logo }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (active) {
      video.play().catch((error) => {
        if (error.name !== "AbortError") {
          console.error(
            "Não foi possível reproduzir a mídia do carrossel.",
            error,
          );
        }
      });
    } else {
      video.pause();
    }
    return undefined;
  }, [active]);

  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
        active ? "opacity-100" : "opacity-0"
      } ${logo ? "grid place-items-center" : ""}`}
    >
      {media.type === "video" ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload={active ? "auto" : "none"}
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={media.src}
          alt={media.alt}
          loading={active ? "eager" : "lazy"}
          className={
            logo
              ? "h-24 w-24 object-contain md:h-32 md:w-32"
              : "h-full w-full object-cover"
          }
        />
      )}
    </div>
  );
}

function CardMedia({ item, drone }) {
  const media = getMedia(item);
  const mediaCount = media.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const logo = item.mediaStyle === "logo";

  useEffect(() => {
    if (
      mediaCount < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % mediaCount);
    }, MEDIA_INTERVAL);
    return () => window.clearInterval(interval);
  }, [mediaCount]);

  const activeMedia = mediaCount ? activeIndex % mediaCount : -1;
  const style = item.logoGradient
    ? {
        backgroundImage: `linear-gradient(135deg, ${item.logoGradient[0]}, ${item.logoGradient[1]})`,
      }
    : undefined;

  return (
    <div
      className={`card-media relative aspect-video overflow-hidden ${
        logo
          ? "grid place-items-center"
          : "bg-linear-to-br from-[rgb(var(--moss))] to-[rgb(var(--accent))]"
      } ${drone ? "bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20" : ""}`}
      style={style}
    >
      {media.map((entry, index) => (
        <MediaLayer
          key={`${entry.src}-${index}`}
          media={entry}
          active={index === activeMedia}
          logo={logo}
        />
      ))}
      {mediaCount === 0 && (
        <span className="absolute inset-0 grid place-items-center text-sm font-semibold text-white/80">
          ...
        </span>
      )}
    </div>
  );
}

export default function Carousel({
  items,
  dark = false,
  drone = false,
  focus,
}) {
  const track = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const goToAdjacentCard = (direction) => {
    const carouselTrack = track.current;
    if (!carouselTrack?.children[0]) return;
    const cardWidthWithGap = carouselTrack.children[0].offsetWidth + 24;
    carouselTrack.scrollBy({
      left: direction * cardWidthWithGap,
      behavior: "smooth",
    });
  };
  const updateActiveCardIndex = () => {
    const carouselTrack = track.current;
    if (!carouselTrack?.children[0]) return;
    const cardWidthWithGap = carouselTrack.children[0].offsetWidth + 24;
    setActiveCardIndex(
      Math.round(carouselTrack.scrollLeft / cardWidthWithGap),
    );
  };
  const arrow =
    `btn grid h-11 w-11 place-items-center rounded-full border text-lg disabled:opacity-30 disabled:hover:transform-none ${focus} ` +
    (dark
      ? "border-[#EFF3F1]/40 hover:bg-[#EFF3F1] hover:text-[#10231F]"
      : "border-[rgb(var(--ink)/0.3)] hover:bg-[rgb(var(--ink))] hover:text-[rgb(var(--bg))]");
  return (
    <div>
      <div
        ref={track}
        onScroll={updateActiveCardIndex}
        className="no-bar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2"
      >
        {items.map((carouselItem) => (
          <article
            key={carouselItem.title}
            className={`card w-full min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl border md:w-[calc(50%-12px)]
                ${dark ? "border-[#EFF3F1]/20 bg-[#EFF3F1]/5" : "border-[rgb(var(--ink)/0.15)] bg-[rgb(var(--card)/0.7)] backdrop-blur"}
                ${drone ? "bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20" : ""}`}
          >
            {carouselItem.url ? (
              <a
                href={carouselItem.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${carouselItem.title} no GitHub`}
                className="block h-full text-inherit"
              >
                <CardContent item={carouselItem} dark={dark} drone={drone} />
              </a>
            ) : (
              <CardContent item={carouselItem} dark={dark} drone={drone} />
            )}
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2" aria-hidden="true">
          {items.map((item, cardIndex) => (
            <span
              key={item.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${cardIndex === activeCardIndex ? "w-8 bg-[rgb(var(--accent))]" : `w-3 ${dark ? "bg-[#EFF3F1]/30" : "bg-[rgb(var(--ink)/0.2)]"}`}`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            className={`${arrow} cursor-pointer`}
            onClick={() => goToAdjacentCard(-1)}
            disabled={activeCardIndex === 0}
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            className={`${arrow} cursor-pointer`}
            onClick={() => goToAdjacentCard(1)}
            disabled={activeCardIndex >= items.length - 1}
            aria-label="Próximo"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

function CardContent({ item, dark, drone }) {
  return (
    <>
      <CardMedia item={item} drone={drone} />
      <div className="p-6">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${dark ? "bg-[#BFD8E6] text-[#10231F]" : "bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"}`}
        >
          {item.tag}
        </span>
        <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
        <p className="mt-2 leading-relaxed opacity-80">{item.text}</p>
      </div>
    </>
  );
}
