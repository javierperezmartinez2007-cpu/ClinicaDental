import { MessageCircle, Phone, Star } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact';

const HERO_IMG =
  'https://images.pexels.com/photos/20860606/pexels-photo-20860606.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-sage-50 pt-16 lg:pt-20">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sage-200/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-sage-100 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sage-600">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
            Fisioterapia y osteopatía en Almería
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.15] text-sage-950 sm:text-5xl lg:text-[3.4rem]">
            Alivia tu dolor y recupera tu movilidad, sin esperas
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
            Tratamos la causa de tu molestia, no solo el síntoma. Un diagnóstico preciso y un plan
            personalizado para que vuelvas a moverte con libertad.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-sage-700 px-8 text-base font-bold text-white shadow-lg shadow-sage-700/25 transition-all hover:bg-sage-800 hover:shadow-xl hover:shadow-sage-700/30 active:scale-95"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir cita por WhatsApp
            </a>
            <a
              href={PHONE_TEL}
              className="flex h-14 items-center justify-center gap-2.5 rounded-full border-2 border-sage-300 bg-white px-8 text-base font-bold text-sage-800 transition-all hover:border-sage-500 hover:text-sage-600 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              Llamar {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <strong className="font-bold text-sage-900">4,9</strong> en Google
            </span>
            <span className="hidden h-4 w-px bg-sage-200 sm:block" aria-hidden="true" />
            <span>
              <strong className="font-bold text-sage-900">+15 años</strong> de experiencia
            </span>
            <span className="hidden h-4 w-px bg-sage-200 sm:block" aria-hidden="true" />
            <span>
              <strong className="font-bold text-sage-900">+8.000</strong> pacientes atendidos
            </span>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-sage-950/20">
            <img
              src={HERO_IMG}
              alt="Fisioterapeuta tratando la espalda de un paciente en la clínica"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-xl shadow-sage-950/10 sm:left-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-sage-700">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-sage-900">Prueba inicial</p>
              <p className="text-sm text-slate-500">Primera valoración gratuita</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}