import { Fragment, type ReactNode } from 'react';

/* Keeps SmartWays brand names untouched by the site translator (Google Translate skips .notranslate). */
const BRAND_RE = /(SmartWays Mining Solutions|SmartWays Group|SmartWays|SmartServe|SmartLogistics|SmartConstruct|SmartEnergy|DigitalWay)/g;

export function brand(text: string): ReactNode {
  if (!text) return text;
  const parts = text.split(BRAND_RE);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <span key={i} className="notranslate" translate="no">
        {p}
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    )
  );
}
