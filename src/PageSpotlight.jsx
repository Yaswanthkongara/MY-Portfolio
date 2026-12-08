import { useEffect, useRef } from "react";

const pointerPreference =
  "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";

export default function PageSpotlight() {
  const lightRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const light = lightRef.current;
    const preference = window.matchMedia(pointerPreference);
    let frame = 0;
    let x = 0;
    let y = 0;
    let stopListening;

    function hide() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      root.removeAttribute("data-pointer-spotlight");
    }

    function paint() {
      frame = 0;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      root.toggleAttribute("data-pointer-spotlight", true);
    }

    function track(event) {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function handlePointerOut(event) {
      if (event.relatedTarget === null) hide();
    }

    function applyPreference() {
      stopListening?.();
      stopListening = undefined;
      if (!preference.matches) return;

      document.addEventListener("pointermove", track, { passive: true });
      document.addEventListener("pointerover", track, { passive: true });
      document.addEventListener("pointerout", handlePointerOut, { passive: true });
      document.addEventListener("keydown", hide);
      window.addEventListener("blur", hide);

      stopListening = () => {
        document.removeEventListener("pointermove", track);
        document.removeEventListener("pointerover", track);
        document.removeEventListener("pointerout", handlePointerOut);
        document.removeEventListener("keydown", hide);
        window.removeEventListener("blur", hide);
        hide();
      };
    }

    applyPreference();
    preference.addEventListener("change", applyPreference);
    return () => {
      preference.removeEventListener("change", applyPreference);
      stopListening?.();
    };
  }, []);

  return (
    <div className="page-spotlight" aria-hidden="true">
      <div className="page-spotlight__light" ref={lightRef} />
    </div>
  );
}
