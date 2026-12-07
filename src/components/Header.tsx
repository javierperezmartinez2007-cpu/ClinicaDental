import { useEffect, useState } from 'react';
import { Activity, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact';

const links = [
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#cita', label: 'Pedir cita' },
  { href: '#clinica', label: 'La clínica' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerBg = scrolled || open ? 'bg-white/95 shadow-sm shadow-sage-950/5 backdrop-blur' : 'bg-white/80 backdrop-blur';

  return (
    <header className={'fixed inset-x-0 top-0 z-50 transition-all duration-300 ' + headerBg}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Clínica FisioSalud, ir al inicio">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-700 text-white">
            <Activity className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-sage-900">Clínica FisioSalud</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-500">
              Fisioterapia · Almería
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-sage-800 transition-colors hover:text-sage-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_TEL}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-sage-200 text-sage-700 transition-colors hover:border-sage-400 hover:text-sage-500"
            aria-label={'Llamar al ' + PHONE_DISPLAY}
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-sage-700 px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-sage-800 hover:shadow-md active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            Pedir cita
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-sage-800 transition-colors hover:bg-sage-50 lg:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-sage-100 bg-white px-4 pb-6 pt-2 shadow-lg lg:hidden" aria-label="Navegación móvil">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-base font-semibold text-sage-900 transition-colors hover:bg-sage-50"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2.5 border-t border-sage-100 pt-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-sage-700 text-sm font-bold text-white active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir cita por WhatsApp
            </a>
            <a
              href={PHONE_TEL}
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-sage-300 text-sm font-bold text-sage-800 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Llamar: {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}