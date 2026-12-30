import { useRef, useState } from "react";

export default function ImageSlider({ images = [], alt = "", onOpen }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  const goTo = (i) => {
    const el = track.current;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = (e) => setIndex(Math.round(e.target.scrollLeft / e.target.clientWidth));

  const arrow =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-black shadow transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100";

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-neutral-100">
      {/* swipe on touch, buttons and dots on desktop */}
      <div ref={track} onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((url, i) => (
          <button key={url} type="button" onClick={onOpen} aria-label={`Open ${alt}`} className="w-full shrink-0 snap-center">
            <img src={url} alt={`${alt} ${i + 1}`} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          </button>
        ))}
      </div>

      {many && (
        <>
          <button type="button" onClick={() => goTo(index - 1)} className={`${arrow} left-1.5`}>&lt;</button>
          <button type="button" onClick={() => goTo(index + 1)} className={`${arrow} right-1.5`}>&gt;</button>

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-black/40 px-2 py-1.5">
            {images.map((url, i) => (
              <button key={url} type="button" onClick={() => goTo(i)} aria-label={`Show image ${i + 1}`}
                className={`h-1.5 rounded-full bg-white transition-all ${i === index ? "w-4" : "w-1.5 opacity-60"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}