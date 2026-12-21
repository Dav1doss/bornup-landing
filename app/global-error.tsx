"use client";

/** Last-resort screen when the root layout itself fails. Keeps its own minimal styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="uk">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#141a14", color: "#fff", fontFamily: "Montserrat, system-ui, sans-serif", textAlign: "center", padding: 24 }}>
        <div>
          <p style={{ margin: 0, fontSize: 120, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, color: "#D2F53F" }}>500</p>
          <h1 style={{ margin: "24px 0 12px", fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em" }}>Щось пішло не так</h1>
          <p style={{ margin: "0 0 32px", fontSize: 17, lineHeight: "27px", color: "#b9bdb3" }}>Спробуйте оновити сторінку або напишіть нам на hello@bornup.com.</p>
          <button onClick={reset} style={{ height: 52, padding: "0 28px", border: 0, borderRadius: 999, background: "#D2F53F", color: "#121611", font: "700 15px Montserrat, system-ui, sans-serif", cursor: "pointer" }}>
            Спробувати ще раз
          </button>
        </div>
      </body>
    </html>
  );
}
