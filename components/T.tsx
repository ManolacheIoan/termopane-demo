import { Fragment } from "react";

/** Afișează textul și transformă „[exemplu]” / „[de confirmat]” în etichete vizibile. */
export function T({ children }: { children: string }) {
  const parts = children.split(/(\[exemplu\]|\[de confirmat\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p === "[exemplu]" || p === "[de confirmat]" ? (
          <span key={i} className="tbd" title={p === "[exemplu]" ? "Valoare de exemplu, firmă fictivă" : "De confirmat cu firma"}>{p.slice(1, -1)}</span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
