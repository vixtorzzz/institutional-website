import { useState, useRef } from "react";

/* Carrossel genérico: scroll-snap + setas + indicadores */

export default function Carousel({
  items,
  dark = false,
  drone = false,
  focus,
}) {
  const track = useRef(null);
  const [i, setI] = useState(0);
  const go = (dir) => {
    const t = track.current;
    if (!t?.children[0]) return;
    const card = t.children[0].offsetWidth + 24;
    t.scrollBy({ left: dir * card, behavior: "smooth" });
  };
  const onScroll = () => {
    const t = track.current;
    if (!t?.children[0]) return;
    const card = t.children[0].offsetWidth + 24;
    setI(Math.round(t.scrollLeft / card));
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
        onScroll={onScroll}
        className="no-bar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2"
      >
        {items.map((p) => (
          <article
            key={p.title}
            className={`card w-full min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl border md:w-[calc(50%-12px)]
                ${dark ? "border-[#EFF3F1]/20 bg-[#EFF3F1]/5" : "border-[rgb(var(--ink)/0.15)] bg-[rgb(var(--card)/0.7)] backdrop-blur"}
                ${drone ? "bg-linear-to-r from-blue-500/20 via-pink-500/20 to-orange-500/20" : ""}`}
          >
            <div className="card-media relative aspect-video overflow-hidden bg-linear-to-br from-[rgb(var(--moss))] to-[rgb(var(--accent))] ">
              {p.img ? (
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="absolute inset-0 grid place-items-center text-sm font-semibold text-white/80">
                  ...
                </span>
              )}
            </div>
            <div className="p-6">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${dark ? "bg-[#BFD8E6] text-[#10231F]" : "bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]"}`}
              >
                {p.tag}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed opacity-80">{p.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2" aria-hidden="true">
          {items.map((_, k) => (
            <span
              key={k}
              className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-8 bg-[rgb(var(--accent))]" : `w-3 ${dark ? "bg-[#EFF3F1]/30" : "bg-[rgb(var(--ink)/0.2)]"}`}`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <button
            className={`${arrow} cursor-pointer`}
            onClick={() => go(-1)}
            disabled={i === 0}
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            className={`${arrow} cursor-pointer`}
            onClick={() => go(1)}
            disabled={i >= items.length - 1}
            aria-label="Próximo"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
