/* eslint-disable @next/next/no-img-element -- Local, pre-compressed WebP sources preserve art direction and avoid runtime transforms. */
import Link from "next/link";
import { Suspense } from "react";
import { MobileScreen } from "@/components/ui/MobileScreen";
import { ScreenLift } from "@/components/ui/ScreenLift";
import { routes } from "@/lib/flow";
import { readSessionPrice } from "@/lib/session-price";
import "./home-desktop.css";

export const dynamic = "force-dynamic";

async function HomeOffer() {
  const amount = await readSessionPrice();
  const promo = amount === 60000;
  return <>
    <p className="f01-aux">{promo ? "Prepárate con calma para las reuniones familiares." : "4 preguntas · menos de 1 minuto · para agendar"}</p>
    <p className="f01-payment">
      {promo ? <>Promo de diciembre · <del aria-label="Antes 800 pesos">$800</del>{" "}<strong>$600 MXN</strong> · 50 min</>
        : amount === 80000 ? <>Pago con tarjeta · <strong>$800 MXN</strong> · 50 minutos</> : "Consulta el precio al reservar · 50 minutos"}
    </p>
  </>;
}

export default function HomePage() {
  return (
    <MobileScreen className="f01" fitViewport>
      <ScreenLift contentBottom={805} maxLift={180} minFitHeight={0} respectSafeArea>
        <div className="f01-layout">
          <picture className="f01-portrait">
            <source
              media="(min-width: 900px)"
              srcSet="/assets/home-portrait-780.webp 780w, /assets/home-portrait-1200.webp 1200w"
              sizes="50vw"
            />
            <img
              className="f01-photo"
              src="/assets/home-portrait-390.webp"
              srcSet="/assets/home-portrait-390.webp 390w, /assets/home-portrait-780.webp 780w"
              sizes="(min-width: 768px) 390px, 100vw"
              alt="Psicóloga Miriam Yanagui"
              width={390}
              height={693}
              fetchPriority="high"
            />
          </picture>
          <div className="f01-curve-wrap">
            <svg className="f01-curve" viewBox="0 0 390 844" aria-hidden="true">
              <path fill="#FAF4E9" d="M0,468.9219055175781C85,468.9219055175781,120,437,195,437C270,437,305,468.9219055175781,390,468.9219055175781L390,844L0,844Z" />
            </svg>
          </div>
          <div className="f01-content">
            <img className="f01-logo" src="/assets/home-mark-84.webp" alt="" width={42} height={30} />
            <p className="f01-eyebrow">TERAPIA POR VIDEOLLAMADA</p>
            <span className="f01-accent" />
            <h1 className="f01-title">
              Un espacio para
              <br />{" "}
              <span>comprenderte</span>
              <br />{" "}
              y comenzar a
              <br />{" "}
              generar cambios.
            </h1>
            <Link className="primary-button f01-button f01-start-link" href={routes.name} prefetch={false}>
              Comenzar
              <svg className="f01-start-arrow" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 9h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Suspense fallback={<p className="f01-payment">Pago con tarjeta · 50 minutos</p>}>
              <HomeOffer />
            </Suspense>
            <div className="f01-legal-links f01-legal-home">
              <Link href="/aviso-de-privacidad" prefetch={false}>Privacidad</Link>
              <i aria-hidden="true">·</i>
              <Link href="/terminos" prefetch={false}>Términos</Link>
            </div>
          </div>
        </div>
      </ScreenLift>
    </MobileScreen>
  );
}
