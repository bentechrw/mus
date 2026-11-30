import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site";
import Image from "next/image";

export function Footer() {
  const wa = buildWhatsAppUrl("Hello MUS BESEDER ECO TRF LTD, I'd like to ask about your livestock.");
  return (
    <footer className="bg-forest-950 text-sand-200">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-4">
        <div>
          <Image
            src="/logo.svg"
            alt=""
            width={80}
            height={80}
            className="mb-3 h-9 w-auto brightness-0 invert"
          />
          <p className="font-display text-lg font-bold text-sand-50">MUS BESEDER ECO TRF LTD</p>
          <p className="mt-2 max-w-xs text-sm">
            Eco-friendly farming and trading of pigs, rabbits and chickens.
          </p>
        </div>
        
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link href="/catalog" className="hover:text-white">Livestock catalog</Link>
          <Link href="/contact" className="hover:text-white">Trade inquiry</Link>
          <Link href="/#how-it-works" className="hover:text-white">How trading works</Link>
        </nav>


        <p className="mb-4 text-sm">
          <span className="font-semibold text-sand-50">Visit us</span><br />
          {SITE.address}<br />
          {SITE.hours}
        </p>

        <div className="text-sm">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-wa">Chat on WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-sand-300">
        <span>© {new Date().getFullYear()} MUS BESEDER ECO TRF LTD. All rights reserved.</span>
      </div>
      
    </footer>
  );
}
