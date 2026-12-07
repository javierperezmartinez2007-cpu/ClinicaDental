import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'María José G.',
    role: 'Dolor lumbar',
    text: 'Llegué con un dolor de espalda que arrastraba desde hacía años y en pocas sesiones noté una mejora enorme. Me explicaron todo con mucha claridad y el trato fue inmejorable.',
  },
  {
    name: 'Javier R.',
    role: 'Lesión deportiva',
    text: 'Me rompí el menisco jugando al fútbol y la recuperación fue mucho más rápida de lo esperado. Me dieron pautas para volver al terreno de juego con seguridad. 100% recomendable.',
  },
  {
    name: 'Ana Carmen M.',
    role: 'Cervicales',
    text: 'Profesionales de verdad: puntualidad, trato cercano y resultado. Las cervicales ya no me dan guerra y me enseñaron ejercicios para mantenerlo. No cambio la clínica por nada.',
  },
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="opiniones" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-sage-500">Testimonios</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-sage-950 sm:text-4xl">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <Stars />
            <span className="text-sm font-bold text-sage-900">4,9 de 5</span>
            <span className="text-sm text-slate-500">· 320 reseñas en Google</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-7">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-2xl border border-sage-100 bg-sage-50/60 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sage-950/5"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <span className="text-[11px] font-semibold text-slate-400">Google</span>
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-sage-100 pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-700 font-display text-sm font-semibold text-white">
                  {t.name.charAt(0)}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-bold text-sage-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}