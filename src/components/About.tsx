import { Award, HeartHandshake, Target } from 'lucide-react';

const TEAM_IMG =
  'https://images.pexels.com/photos/20860622/pexels-photo-20860622.jpeg?auto=compress&cs=tinysrgb&w=1100';

const stats = [
  { value: '+15', label: 'años de experiencia' },
  { value: '+8.000', label: 'pacientes atendidos' },
  { value: '3', label: 'fisioterapeutas colegiados' },
];

const values = [
  {
    icon: HeartHandshake,
    title: 'Trato cercano',
    text: 'Te escuchamos de verdad. Cada sesión es individual y adaptada a cómo llegas ese día.',
  },
  {
    icon: Target,
    title: 'Diagnóstico preciso',
    text: 'Buscamos el origen de tu molestia para tratar la causa y evitar que vuelva a aparecer.',
  },
  {
    icon: Award,
    title: 'Formación continua',
    text: 'Nuestro equipo se actualiza constantemente en las técnicas más eficaces y avaladas.',
  },
];

export default function About() {
  return (
    <section id="clinica" className="bg-sage-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="reveal relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl shadow-xl shadow-sage-950/10">
            <img
              src={TEAM_IMG}
              alt="Equipo de la clínica atendiendo a un paciente"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-sage-800 px-6 py-5 text-center text-white shadow-xl sm:right-8">
            <p className="font-display text-3xl font-semibold">15+</p>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-sage-200">
              años cuidando de Almería
            </p>
          </div>
        </div>

        <div className="reveal order-1 lg:order-2">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-sage-500">Sobre la clínica</span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-sage-950 sm:text-4xl">
            Un equipo que cuida de ti como lo haría un amigo
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            En Clínica FisioSalud llevamos más de 15 años acompañando a la gente de Almería en su
            recuperación. No creemos en las sesiones en cadena ni en los tratamientos genéricos:
            aquí eres una persona con nombre, y tu plan se adapta a ti.
          </p>

          <dl className="mt-8 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-3xl font-semibold text-sage-700">{s.value}</dd>
                <dt className="mt-1 text-sm font-semibold text-slate-500">{s.label}</dt>
              </div>
            ))}
          </dl>

          <ul className="mt-9 space-y-5">
            {values.map((v) => (
              <li key={v.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sage-700 shadow-sm">
                  <v.icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="font-bold text-sage-900">{v.title}</h3>
                  <p className="mt-0.5 leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}