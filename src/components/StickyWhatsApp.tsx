import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/contact';

export default function StickyWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir cita por WhatsApp"
      className={
        'fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-sage-950/25 transition-all duration-300 active:scale-90 ' +
        (visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-16 opacity-0')
      }
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}