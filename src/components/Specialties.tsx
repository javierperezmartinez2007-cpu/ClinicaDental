import { Dumbbell, Hand, HelpCircle, ShieldPlus, Zap } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/contact';

const specialties = [
  {
    icon: Dumbbell,
    title: 'Fisioterapia deportiva',
    description:
      'Recupérate de lesiones deportivas y mejora tu rendimiento con tratamiento y prevención a medida de tu disciplina.',
  },
  {
    icon: ShieldPlus,
    title: 'Dolor de espalda y cervicales',
    description:
      'Alivio efectivo y duradero para lumbalgias, ciática, cervicales y contracturas crónicas.',
  },
  {
    icon: HelpCircle,
    title: 'Rehabilitación postoperatoria',
    description:
      'Acompañamiento completo tras tu cirugía para recuperar la función con seguridad y sin prisas.',
  },
  {
    icon: Zap,
    title: 'Punción seca',
    description:
      'Técnica minimamente invasiva para liberar puntos de gatillo y reducir el dolor muscular de forma rápida.',
  },
  {
    icon: Hand,
    title: 'Terapia manual',
    description:
      'Movilizaciones articulares y trabajo tisular experto para recuperar el movimiento natural de tu cuerpo.',
  },
];

export default function Specialties() {
  return (
    <section id="especialidades" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-sage-500">Especialidades</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-sage-950 sm:text-4xl">
            Tratamientos pensados para cada paciente
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Cada cuerpo es diferente. Por eso combinamos técnicas según tu caso para conseguir los
            mejores resultados en el menor tiempo posible.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {specialties.map((s, i) => (
            <article
              key={s.title}
              className={
                'reveal group flex flex-col rounded-2xl border border-sage-100 bg-sage-50/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-sage-300 hover:bg-white hover:shadow-xl hover:shadow-sage-950/10' +
                (i === 4 ? ' sm:col-span-2 lg:col-span-1' : '')
              }
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-sage-700 text-white transition-transform duration-300 group-hover:scale-110">
                <s.icon className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-sage-900">{s.title}</h3>
              <p className="mt-2.5 flex-1 leading-relaxed text-slate-600">{s.description}</p>
            </article>
          ))}

          <article className="reveal flex flex-col justify-between rounded-2xl bg-sage-800 p-7 text-white">
            <div>
              <h3 className="font-display text-xl font-semibold">¿No sabes qué necesitas?</h3>
              <p className="mt-2.5 leading-relaxed text-sage-100">
                Cuéntanos qué te ocurre por WhatsApp y te orientamos en menos de 24 horas laborables.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-sage-800 transition-colors hover:bg-sage-50 active:scale-95"
            >
              Consultar ahora
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}