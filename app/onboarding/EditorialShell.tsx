"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp-contact";
import "./editorial-shell.css";

const steps = ["Sobre ti", "Elige tu horario", "Confirma tu cita"];
export function EditorialShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/onboarding/home";
  const isLegal = pathname === "/aviso-de-privacidad" || pathname === "/terminos";
  const usesDocumentScroll = /^\/onboarding\/(miriam|schedule|checkout)$/.test(pathname);
  const index = pathname.endsWith("/schedule") ? 1 : /\/(checkout|confirmation)$/.test(pathname) ? 2 : isHome ? -1 : 0;
  return (
    <div className={`editorial-shell${isHome ? " editorial-shell--home" : ""}${usesDocumentScroll ? " editorial-shell--document-scroll" : ""}`}>
      <header className="editorial-header">
        <div className="editorial-bar">
          <Link href="/onboarding/home" className="editorial-identity" aria-label="MY Psicoterapia, inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/isotipo_miriam.svg" alt="" width="34" height="30" />
            <span><strong>Miriam Yanagui</strong><small>MY PSICOTERAPIA</small></span>
          </Link>
          {!isLegal && <nav aria-label="Etapas de la agenda">
            <ol>{steps.map((step, i) => <li key={step} aria-current={i === index ? "step" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>{step}
            </li>)}</ol>
          </nav>}
          <div className="editorial-actions">
            <button type="button" className="editorial-login" disabled title="Próximamente">Iniciar sesión</button>
            <a className="editorial-whatsapp"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, quiero agendar mi sesión por WhatsApp.")}`}
              target="_blank" rel="noopener noreferrer">Agendar por WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>
      <div className="editorial-stage">{children}</div>
      <footer className="editorial-footer" id="pie-de-agenda">
        <div className="editorial-bar">
          <span className="editorial-footer-label">Consultas en línea</span>
          <div className="editorial-legal"><Link href="/aviso-de-privacidad">Aviso de privacidad</Link><Link href="/terminos">Términos</Link></div>
        </div>
      </footer>
    </div>
  );
}
