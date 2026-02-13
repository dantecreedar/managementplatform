import type { Metadata } from "next";
import Image from "next/image";
import { ContactChannels } from "@/components/ContactChannels";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Canales de contacto directo para iniciar una conversación estratégica."
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl">
      <SectionHeading
        eyebrow="Contacto"
        title="Conversemos sobre tu próximo proyecto"
        description="Contacto directo por email, LinkedIn, WhatsApp o llamada. Sin formulario por el momento."
      />
      <div className="mb-6 overflow-hidden rounded-[1.8rem] border border-black/[0.08] shadow-soft dark:border-white/[0.14]">
        <Image
          src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Persona trabajando en laptop durante una reunión profesional"
          width={1000}
          height={520}
          className="h-[320px] w-full object-cover sm:h-[420px]"
        />
      </div>
      <ContactChannels />
    </section>
  );
}
