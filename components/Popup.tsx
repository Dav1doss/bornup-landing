"use client";

import { useT } from "@/components/LangProvider";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import LeadForm from "./LeadForm";
import { DEFAULT_COPY, POPUP_COPY } from "./popup-copy";

const F = "'Montserrat', 'Onest', sans-serif";
const Ctx = createContext<() => void>(() => {});

/** Returns a function that opens the "Обговорити проєкт" popup. */
export const useOpenPopup = () => useContext(Ctx);

export function PopupProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<string | undefined>();
  const [topic, setTopic] = useState<string | undefined>();
  const dialogRef = useRef<HTMLDivElement>(null);
  const show = useCallback(() => {
    setService(undefined);
    setTopic(undefined);
    setOpen(true);
  }, []);

  useEffect(() => {
    // Any link pointing at #contact opens the popup instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href='#contact']");
      if (a) {
        e.preventDefault();
        setService((a as HTMLElement).dataset.service);
        setTopic((a as HTMLElement).dataset.topic);
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])') ?? []);
    // Focus the window itself (not a field), so screen readers land in it but no input lights up.
    requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const copy = (topic && POPUP_COPY[topic]) || DEFAULT_COPY;

  return (
    <Ctx.Provider value={show}>
      {children}
      {open && (
        <div
          className="pop-layer"
          onClick={() => setOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto", background: "rgba(12,16,12,.62)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", animation: "popFade .25s ease" }}
        >
          <div aria-hidden="true" className="pop-glow" style={{ position: "fixed", right: 180, top: 40, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.28), rgba(210,245,63,0))", pointerEvents: "none" }} />
          <div
            ref={dialogRef}
            className="pop-box"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", width: 600, maxWidth: "100%", margin: "auto", boxSizing: "border-box", padding: "52px 44px 40px", backgroundColor: "#1a2118", background: "linear-gradient(160deg, rgba(40,48,36,.94), rgba(20,26,20,.96))", border: "1px solid rgba(255,255,255,.16)", borderRadius: 28, boxShadow: "inset 0 1px 0 rgba(255,255,255,.14), 0 40px 80px rgba(0,0,0,.45)", backdropFilter: "blur(22px)", WebkitBackdropFilter: "blur(22px)", animation: "popIn .3s cubic-bezier(.2,.7,.2,1)" }}
          >
            <button
              type="button"
              aria-label={t("Закрити")}
              className="pop-close"
              onClick={() => setOpen(false)}
              style={{ position: "absolute", right: 20, top: 20, width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <h3 id="popup-title" style={{ margin: 0, fontFamily: F, fontSize: 30, lineHeight: 1.2, fontWeight: 800, letterSpacing: "-0.03em", color: "#ffffff", textAlign: "center" }}>
              {t(copy.title[0])}
              {copy.title[1] && (
                <>
                  {" "}
                  <br />
                  {t(copy.title[1])}
                </>
              )}
            </h3>
            <p className="pop-sub" style={{ margin: "12px auto 28px", maxWidth: 512, textWrap: "balance", fontFamily: F, fontSize: 15, lineHeight: "23px", fontWeight: 500, color: "#b9bdb3", textAlign: "center" }}>
              {(copy.sub && t(copy.sub)) ?? (
                <>
                  <span className="pop-sub__full">
                    {t.rich("<0>Безкоштовна консультація:</0> <1/>. Клікабельний прототип\u00a0— <2>за\u00a024\u00a0години</2>.", [<b style={{ color: "#ffffff" }} />, t(copy.consult), <b style={{ color: "#ffffff" }} />])}
                  </span>
                  <span className="pop-sub__short">
                    {t.rich("<0>Безкоштовна консультація</0> і\u00a0прототип <1>за\u00a024\u00a0години</1>.", [<b style={{ color: "#ffffff" }} />, <b style={{ color: "#ffffff" }} />])}
                  </span>
                </>
              )}
            </p>
            <LeadForm align="center" note={false} source={topic ? `Попап «${copy.name}»` : "Попап «Обговорити проєкт»"} />
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
