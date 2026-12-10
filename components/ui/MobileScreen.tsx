import type { ReactNode } from "react";
import "./desktop-question.css";

const questionScreens = ["f02", "f03", "f05", "f07"];
const choiceScreens = ["f03", "f05", "f07"];
const desktopScreens = [...questionScreens, "f04", "f06", "f06b", "f08", "f09"];

export function MobileScreen({ children, className = "", fullViewport = false, fitViewport = false }: { children: ReactNode; className?: string; fullViewport?: boolean; fitViewport?: boolean }) {
  if (fullViewport) return <main className={`mobile-screen mobile-screen--full ${className}`}>{children}</main>;
  const desktopQuestion = questionScreens.includes(className);
  const desktopChoice = choiceScreens.includes(className);
  return (
    <div className={`mobile-stage${fitViewport ? " mobile-stage--fitted" : ""}${desktopQuestion ? " desktop-question" : ""}${desktopChoice ? " desktop-choice-question" : ""}${desktopScreens.includes(className) ? " desktop-journey" : ""}${className === "f12" ? " desktop-confirmation" : ""}`}>
      <div className="mobile-sizer">
        {desktopQuestion && !desktopChoice && (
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
