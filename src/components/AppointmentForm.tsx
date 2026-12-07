import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const treatments = [
  'Fisioterapia deportiva',
  'Dolor de espalda y cervicales',
  'Rehabilitación postoperatoria',
  'Punción seca',
  'Terapia manual',
  'No lo tengo claro',
];

const timeSlots = ['Mañanas', 'Tardes', 'Me da igual'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function AppointmentForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const treatment = String(data.get('treatment') ?? '').trim();
    const preferredTime = String(data.get('preferred_time') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !phone || !treatment) {
      setStatus('error');
      setErrorMessage('Por favor, completa tu nombre, teléfono y tratamiento.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    const { error } = await supabase.from('appointment_requests').insert({
      name,
      phone,
      treatment,
      preferred_time: preferredTime || null,
      message: message || null,
    });

    if (error) {
      setStatus('error');
      setErrorMessage('No se pudo enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.');
      return;
    }

    form.reset();
    setStatus('sent');
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-xl shadow-sage-950/10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-sage-700">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-sage-950">¡Solicitud enviada!</h3>
        <p className="mt-2 leading-relaxed text-slate-600">
          Te llamaremos lo antes posible en horario de clínica para confirmar tu cita. Si tienes prisa,
          escríbenos por WhatsApp y te atendemos al momento.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-bold text-sage-700 underline-offset-4 hover:underline"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const inputClass =
    'h-12 w-full rounded-xl border border-sage-200 bg-white px-4 text-sage-950 placeholder:text-slate-400 transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20';

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-xl shadow-sage-950/10 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-sage-900">
            Nombre *
          </label>
          <input id="name" name="name" type="text" required placeholder="Tu nombre" className={inputClass} maxLength={120} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-sage-900">
            Teléfono *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="600 000 000"
            className={inputClass}
            maxLength={20}
          />
        </div>
        <div>
          <label htmlFor="treatment" className="mb-1.5 block text-sm font-bold text-sage-900">
            Tratamiento *
          </label>
          <select id="treatment" name="treatment" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Elige una opción
            </option>
            {treatments.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="preferred_time" className="mb-1.5 block text-sm font-bold text-sage-900">
            Preferencia horaria
          </label>
          <select id="preferred_time" name="preferred_time" defaultValue="" className={inputClass}>
            <option value="">Sin preferencia</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-sage-900">
            Cuéntanos qué te ocurre <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Ej.: Me duele la zona lumbar desde hace un mes..."
            className="w-full rounded-xl border border-sage-200 bg-white px-4 py-3 text-sage-950 placeholder:text-slate-400 transition-colors focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20"
            maxLength={1000}
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 flex h-13 h-12 w-full items-center justify-center gap-2 rounded-full bg-sage-700 text-base font-bold text-white shadow-lg shadow-sage-700/25 transition-all hover:bg-sage-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="h-4.5 h-4 w-4" />
            Solicitar cita
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Te llamamos para confirmar. Nunca compartimos tus datos.
      </p>
    </form>
  );
}