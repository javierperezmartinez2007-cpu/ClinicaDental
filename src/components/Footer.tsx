import { Activity, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ADDRESS, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact';

export default function Footer() {
  return (
    <footer id="contacto" className="bg-sage-950 text-sage-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-700 text-white">
                <Activity className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-semibold text-white">Clínica FisioSalud</span>
            </div>

            <ul className="mt-8 space-y-5">
              <li className="flex gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage-400" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sage-300">Dirección</h3>
                  <p className="mt-1">{ADDRESS}</p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage-400" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sage-300">Horario</h3>
                  <p className="mt-1">Lunes a viernes: 9:00 – 13:30 y 16:30 – 20:30</p>
                  <p className="text-sage-400">Sábados, domingos y festivos: cerrado</p>
                </div>
              </li>
              <li className="flex gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sage-400" />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sage-300">Teléfono</h3>
                  <a href={PHONE_TEL} className="mt-1 block font-semibold text-white transition-colors hover:text-sage-300">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 rounded-full bg-sage-600 px-6 text-sm font-bold text-white transition-colors hover:bg-sage-500 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir cita
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Clínica FisioSalud"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-sage-700 text-sage-200 transition-colors hover:border-sage-400 hover:text-white active:scale-95"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sage-300">¿Dónde estamos?</h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-sage-800">
              <iframe
                title="Mapa con la ubicación de Clínica FisioSalud en Almería"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-2.4685%2C36.8290%2C-2.4545%2C36.8390&layer=mapnik&marker=36.8340%2C-2.4615"
                className="h-72 w-full lg:h-80"
                loading="lazy"
              />
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-300 transition-colors hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              Abrir en Google Maps
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-sage-800 pt-7 text-sm text-sage-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Clínica FisioSalud · Almería</p>
          <p>
            Fisioterapeutas colegiados nº <span className="text-sage-300">COFIA-0000</span>
          </p>
        </div>
      </div>
    </footer>
  );
}