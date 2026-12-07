import { CalendarCheck } from 'lucide-react';
import AppointmentForm from '@/components/AppointmentForm';

export default function AppointmentSection() {
  return (
    <section id="cita" className="relative overflow-hidden bg-sage-800 py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-sage-700/60 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="reveal text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-600 bg-sage-700/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sage-100">
            <CalendarCheck className="h-3.5 w-3.5" />
            Reserva tu sesión
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Pide cita en menos de un minuto
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-sage-100">
            Déjanos tus datos y te llamamos para darte la primera hora disponible. Si lo prefieres,
            puedes escribirnos directamente por WhatsApp o llamarnos.
          </p>
          <ul className="mt-7 space-y-3 text-sage-100">
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-300" />
              Primera valoración gratuita
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-300" />
              Te confirmamos en horario de clínica, de lunes a viernes
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-300" />
              Sin compromiso: reprograma tu cita si lo necesitas
            </li>
          </ul>
        </div>

        <div className="reveal">
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}