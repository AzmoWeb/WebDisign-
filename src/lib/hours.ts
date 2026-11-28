import type { OpeningHours } from "./types";

const fmt = (t: string | null | undefined) => (t ? t.replace(/^0/, "").replace(":00", "h").replace(":", "h") : "");
const ABBR: Record<string, string> = { Lundi: "Lun.", Mardi: "Mar.", Mercredi: "Mer.", Jeudi: "Jeu.", Vendredi: "Ven.", Samedi: "Sam.", Dimanche: "Dim." };

/** Texte des horaires d'une journée, ex. « 9h30–12h · 14h30–19h ». */
export function dayHoursText(h: OpeningHours[number]) {
  if (h.closed || !h.open || !h.close) return "Fermé";
  const a = `${fmt(h.open)}–${fmt(h.close)}`;
  return h.open2 && h.close2 ? `${a} · ${fmt(h.open2)}–${fmt(h.close2)}` : a;
}

/** Regroupe les jours consécutifs identiques : « Mar. – Sam. : 9h30–12h · 14h30–19h ». */
export function groupHours(hours: OpeningHours, abbreviated = true) {
  const groups: { from: string; to: string; text: string }[] = [];
  for (const h of hours) {
    const text = dayHoursText(h);
    const last = groups[groups.length - 1];
    if (last && last.text === text) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, text });
  }
  const name = (d: string) => (abbreviated ? ABBR[d] ?? d : d);
  return groups.map((g) => ({ days: g.from === g.to ? name(g.from) : `${name(g.from)} – ${name(g.to)}`, text: g.text }));
}
