import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: '¿Trabajáis con seguros médicos?',
    a: 'Sí. Colaboramos con las principales aseguradoras (Mapfre, Adeslas, Sanitas, DKV, entre otras). Escríbenos por WhatsApp o llámanos para confirmar tu póliza antes de venir, y gestionamos nosotros el papeleo.',
  },
  {
    q: '¿Cuánto dura una sesión?',
    a: 'Las sesiones duran entre 45 y 60 minutos. Siempre son individuales: el fisioterapeuta está contigo durante toda la sesión, sin atender a varios pacientes a la vez.',
  },
  {
    q: '¿Qué debo llevar a la primera cita?',
    a: 'Ropa cómoda que permita moverse con facilidad y, si tienes, cualquier informe médico o prueba (radiografías, resonancias) relacionada con tu molestia. No hace falta nada más.',
  },
  {
    q: '¿Necesito receta o derivación médica?',
    a: 'No es necesario. Puedes pedir cita directamente; en la primera valoración hacemos un diagnóstico completo y, si tu caso requiere la opinión de un médico, te derivamos al especialista adecuado.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-sage-50 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-sage-500">Preguntas frecuentes</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-sage-950 sm:text-4xl">
            Resolvemos tus dudas
          </h2>
        </div>

        <div className="reveal mt-10 space-y-3.5">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            return (
              <div
                key={f.q}
                className={
                  'overflow-hidden rounded-2xl border bg-white transition-colors ' +
                  (open ? 'border-sage-300 shadow-md shadow-sage-950/5' : 'border-sage-100')
                }
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={open}
                >
                  <span className="font-bold text-sage-900">{f.q}</span>
                  <ChevronDown
                    className={
                      'h-5 w-5 shrink-0 text-sage-500 transition-transform duration-300' + (open ? ' rotate-180' : '')
                    }
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 leading-relaxed text-slate-600">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}