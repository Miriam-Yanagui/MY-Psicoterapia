"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { MobileScreen } from "@/components/ui/MobileScreen";
import { FlowNav } from "@/components/ui/FlowNav";
import { ScreenLift } from "@/components/ui/ScreenLift";
import { useReducedMotion } from "@/lib/motion";
import { routes } from "@/lib/flow";

interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  portrait?: string;
}

const testimonials: Testimonial[] = [
  {
    id: "itzhel-mora",
    name: "Itzhel Mora",
    quote: "Miriam ha sido excelente tanto en lo profesional como en su calidez humana.",
    rating: 5,
    portrait: "/assets/testimonial-itzhel-mora.png",
  },
];

const swipeConfidenceThreshold = 50;
const swipePower = (offset: number, velocity: number) => Math.abs(offset) * velocity;

export default function TestimonialPage() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [ready, setReady] = useState(false);
  const hasMultiple = testimonials.length > 1;

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 2800);
    return () => window.clearTimeout(timer);
  }, []);

  function paginate(dir: number) {
    setDirection(dir);
    setActiveIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  }

  const t = testimonials[activeIndex];

  const carouselVariants = reduced
    ? undefined
    : {
        enter: (d: number) => ({ x: d > 0 ? 38 : -38, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? -38 : 38, opacity: 0 }),
      };

  return <MobileScreen className="f06b">
    <motion.div
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0.15 } : { duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="f06b-accent" aria-hidden="true" />
      <ScreenLift contentBottom={758} maxLift={50}>
      <div className="f06b-message">
      <p className="f06b-eyebrow">{ready ? "SIGUIENTE PASO" : "GUARDANDO TUS RESPUESTAS"}</p>
      <h1 className="f06b-title">{ready ? "Ya puedes continuar." : <>Estamos organizando <br />lo que nos compartiste.</>}</h1>
      <div className="f06b-loader" data-ready={ready} aria-hidden="true">
        <motion.span className="f06b-loader-mark" animate={reduced ? undefined : { scale: [1, 1.08, 1], rotate: [0, 4, -3, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.span className="f06b-loader-emoji f06b-loader-emoji--one" animate={reduced ? undefined : { y: [0, -7, 0], rotate: [0, 8, 0] }} transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}>✨</motion.span>
        <motion.span className="f06b-loader-emoji f06b-loader-emoji--two" animate={reduced ? undefined : { y: [0, 6, 0], x: [0, 4, 0] }} transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}>💭</motion.span>
        <motion.span className="f06b-loader-emoji f06b-loader-emoji--three" animate={reduced ? undefined : { y: [0, -5, 0], rotate: [0, -7, 0] }} transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}>🌿</motion.span>
      </div>
      {!ready && <p className="f06b-invitation">{hasMultiple ? "Mientras tanto, puedes leer testimonios sobre la atención de Miriam." : "Mientras tanto, puedes leer una opinión sobre la atención de Miriam."}</p>}
      <AnimatePresence mode="wait" initial={false}>
        {!ready ? <motion.div key="loading" className="f06b-loading-status" role="status" exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }}><span /><span /><span /><p>Guardando tus respuestas…</p></motion.div>
          : <motion.div key="ready" className="f06b-ready" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0.15 : 0.4, ease: "easeOut" }}>
            <FlowNav backHref={routes.goals} onContinue={() => router.push(routes.orientation)} />
          </motion.div>}
      </AnimatePresence>
      </div>
      <section className="f06b-panel" aria-label="Testimonios sobre la atención de Miriam" aria-roledescription={hasMultiple ? "carrusel" : undefined}
        onKeyDown={(event) => {
          if (!hasMultiple || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            paginate(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="f06b-carousel">
      <div className="f06b-card-wrapper">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.article
            key={t.id}
            className="f06b-card"
            custom={direction}
            variants={carouselVariants}
            initial={reduced ? false : "enter"}
            animate={reduced ? { opacity: 1 } : "center"}
            exit={reduced ? { opacity: 1 } : "exit"}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
            }
            drag={hasMultiple && !reduced ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={(_e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) paginate(1);
              else if (swipe > swipeConfidenceThreshold) paginate(-1);
            }}
          >
            <p className="f06b-quote" aria-hidden="true">{"\u201C"}</p>
            {t.portrait && <span className="f06b-portrait" aria-hidden="true">
              <Image src={t.portrait} alt="" width={68} height={68} priority />
            </span>}
            <p className="f06b-portrait-label">{t.name}</p>
            <blockquote>{t.quote}</blockquote>
            {t.rating > 0 && <p className="f06b-stars" aria-label={`${t.rating} estrellas`}>{"★".repeat(t.rating)}</p>}
            {t.portrait && <p className="f06b-attribution"><span>Opinión publicada en</span><Image src="/assets/doctoralia.png" alt="Doctoralia" width={92} height={17} /></p>}
          </motion.article>
        </AnimatePresence>
      </div>
          {hasMultiple && <div className="f06b-controls" role="group" aria-label="Controles de testimonios">
            <button type="button" aria-label="Testimonio anterior" onClick={() => paginate(-1)}><span aria-hidden="true">←</span></button>
            <p className="f06b-position" role="status" aria-atomic="true">
              <span className="sr-only">Testimonio </span>{activeIndex + 1} de {testimonials.length}
            </p>
            <button type="button" aria-label="Testimonio siguiente" onClick={() => paginate(1)}><span aria-hidden="true">→</span></button>
          </div>}
        </div>
      </section>
      </ScreenLift>
    </motion.div>
  </MobileScreen>;
}
