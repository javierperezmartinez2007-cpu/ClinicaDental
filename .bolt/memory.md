# Project memory

## Product intent & audience

- Landing page para "Clínica FisioSalud", clínica de fisioterapia y osteopatía en Almería.
- Objetivo: captar pacientes locales (reserva de cita vía WhatsApp/llamada); audiencia probablemente adultos con dolor/movilidad reducida y deportistas.
- Una sola página con secciones: hero, especialidades, sobre la clínica, testimonios, FAQ, footer con contacto/mapa.

## Brand personality & voice

- Cercano, profesional y tranquilizador; enfocado en aliviar dolor y recuperar movilidad.
- Copy en español, orientado a confianza y salud.

## Visual design & UX direction

- Paleta: fondo blanco limpio, verde salvia oscuro como color principal, detalles en gris suave.
- Estilo moderno, limpio, profesional; se evita lo genérico/cookie-cutter (según .bolt/prompt).
- Patrones implementados: navbar fija con CTA destacado "Pedir cita" (WhatsApp), hero con doble CTA (WhatsApp + llamar), tarjetas para especialidades (Fisioterapia deportiva, Dolor de espalda y cervicales, Rehabilitación postoperatoria, Punción seca, Terapia manual), testimonios estilo reseñas de Google con 5 estrellas, FAQ en acordeón, footer con dirección, horario L–V, teléfono, Instagram y mapa integrado.
- Fotos reales de fisioterapia; espacio para foto del equipo.
- Animaciones sutiles al hacer scroll; 100% responsive, prioridad al móvil.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react (según .bolt/prompt, sin paquetes extra de UI).
- CTAs de contacto centralizados: teléfono, enlace de WhatsApp, dirección e Instagram definidos como datos de ejemplo en un único sitio (constante/config) para fácil actualización.
- FAQ cubre: seguros, duración de sesión, qué llevar.

## Open questions & assumptions

- Pendiente de confirmar: número real de WhatsApp, teléfono fijo, dirección exacta e Instagram (actualmente placeholders).
- Horario exacto L–V por confirmar (usado horario genérico).
- Mapa integrado usa ubicación aproximada de Almería hasta tener dirección real.
- Supuesto: suficiente una landing sin backend; reservas se canalizan por WhatsApp/llamada.