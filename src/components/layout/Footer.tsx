import Link from "next/link";
import type { SiteSettings } from "@/lib/types";
import { directionsUrl } from "@/lib/store";
import { shippingReady } from "@/lib/shipping";
import { groupHours } from "@/lib/hours";
import { ManageCookiesButton } from "@/components/consent/ManageCookiesButton";
import { IconFacebook } from "@/components/ui/Icons";
import { Logo } from "./Logo";

export function Footer({ settings }: { settings: SiteSettings }) {
  const { store, shipping } = settings;
  const reassurance = [
    { title: "Paiement sécurisé", text: "Transactions chiffrées et traitées par Stripe" },
    shippingReady(shipping) ? { title: "Livraison", text: "Colissimo à domicile ou Mondial Relay en point relais" } : null,
    shipping.pickupEnabled ? { title: "Retrait en magasin", text: "Gratuit, quand vous le souhaitez" } : null,
    { title: "Votre magasin", text: `${store.street}, ${store.city}` },
  ].filter(Boolean) as { title: string; text: string }[];

  // Horaires condensés : jours ouverts regroupés, jours de fermeture sur une ligne
  const groups = store.hours ? groupHours(store.hours) : [];
  const open = groups.filter((g) => g.text !== "Fermé");
  const closed = groups.filter((g) => g.text === "Fermé").map((g) => g.days.toLowerCase());

  return (
    <footer className="mt-24 bg-ink text-ivory">
      <div className="border-b border-ivory/10">
        <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4">
          {reassurance.map((r) => (
            <li key={r.title}>
              <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase">{r.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/65">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-site grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/65">Magasin de chaussures femme et homme à {store.city}, dans l&apos;Aube.</p>
          <address className="mt-6 text-sm leading-relaxed text-ivory/85 not-italic">
            {store.street}
            <br />
            {store.postalCode} {store.city}
            <br />
            <a href={`tel:${store.phoneE164}`} className="link-underline">{store.phone}</a>
          </address>
          <a href={directionsUrl(store)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block border-b border-ivory/50 pb-1 text-xs tracking-[0.16em] uppercase hover:border-ivory">
            Obtenir l&apos;itinéraire
          </a>
        </div>

        <div className="lg:col-span-3">
          <p className="label text-ivory/60">Horaires</p>
          {open.length ? (
            <dl className="mt-5 space-y-3 text-sm">
              {open.map((g) => (
                <div key={g.days}>
                  <dt className="text-ivory">{g.days}</dt>
                  <dd className="text-ivory/70 tabular-nums">{g.text}</dd>
                </div>
              ))}
              {closed.length > 0 && (
                <div>
                  <dt className="text-ivory">Fermé</dt>
                  <dd className="text-ivory/70 first-letter:uppercase">{closed.join(" et ")}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="mt-5 text-sm text-ivory/65">Contactez-nous au {store.phone}.</p>
          )}
          {store.hoursNote && <p className="mt-3 text-xs text-ivory/60">{store.hoursNote}</p>}
        </div>

        <FooterCol className="lg:col-span-2" title="Boutique" links={[["Femme", "/femme"], ["Homme", "/homme"], ["Nouveautés", "/nouveautes"], ["Promotions", "/promotions"], ["Coups de cœur", "/coups-de-coeur"]]} />
        <FooterCol className="lg:col-span-3" title="Aide" links={[["Notre magasin", "/notre-magasin"], ["Contact", "/contact"], ["FAQ", "/faq"], ["Livraison", "/livraison"], ["Retours", "/retours"], ["Mon compte", "/compte"]]} />
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
            {store.facebookUrl && (
              <div className="flex items-center gap-4">
                <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase">Suivez-nous</p>
                <a href={store.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Aux Jolis Pas sur Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-ivory hover:bg-ivory hover:text-ink">
                  <IconFacebook className="h-[18px] w-[18px]" />
                </a>
              </div>
            )}
            <p className="text-xs text-ivory/60">© {new Date().getFullYear()} Aux Jolis Pas — Bar-sur-Seine (10)</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ivory/60">
            {[["Mentions légales", "/mentions-legales"], ["Confidentialité", "/politique-de-confidentialite"], ["Cookies", "/politique-cookies"], ["CGV", "/cgv"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-ivory">{l}</Link></li>
            ))}
            <li><ManageCookiesButton className="text-left hover:text-ivory" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className = "" }: { title: string; links: [string, string][]; className?: string }) {
  return (
    <div className={className}>
      <p className="label text-ivory/60">{title}</p>
      <ul className="mt-5 space-y-3 text-sm text-ivory/85">
        {links.map(([l, h]) => (
          <li key={h}>
            <Link href={h} className="link-underline hover:text-ivory">{l}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
