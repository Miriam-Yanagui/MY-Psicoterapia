import type { ReactNode } from "react";
import "./desktop-question.css";

const questionScreens = ["f02", "f03", "f05", "f07"];

export function MobileScreen({ children, className = "", fullViewport = false, fitViewport = false }: { children: ReactNode; className?: string; fullViewport?: boolean; fitViewport?: boolean }) {
  if (fullViewport) return <main className={`mobile-screen mobile-screen--full ${className}`}>{children}</main>;
  const desktopQuestion = questionScreens.includes(className);
  return (
    <div className={`mobile-stage${fitViewport ? " mobile-stage--fitted" : ""}${desktopQuestion ? " desktop-question" : ""}${className === "f12" ? " desktop-journey" : ""}`}>
      <div className="mobile-sizer">
        {desktopQuestion && (
          <aside className="desktop-question-context" aria-label="Sobre el proceso de agenda">
            <p className="desktop-question-brand">MY Psicoterapia</p>
            <p className="desktop-question-caption">Antes de agendar</p>
            <p className="desktop-question-note">
              Responde cuatro preguntas breves antes de elegir un horario para tu sesión.
            </p>
          </aside>
        )}
        <main className={`mobile-screen ${className}`}>{children}</main>
      </div>
    </div>
  );
}
