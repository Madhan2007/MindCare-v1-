import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageRoute } from '../../types/mindcare';
import { CONTACT_PLACEHOLDERS } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import AnimatedContent from '../ui/AnimatedContent';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#EEF3EE] py-14 sm:py-20">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContent trigger="mount" distance={22} duration={0.7} className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-4">
            Contact MindCare
          </p>
          <h1 className="font-serif font-normal text-[clamp(2.125rem,3.6vw,3.25rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
            Reach out in the way that feels easiest.
          </h1>
          <p className="mt-4 text-base sm:text-[1.125rem] text-[#1E352B]/80 leading-[1.65]">
            Below are placeholder contact details for the MindCare coordination team. Confirmed phone numbers, messaging channels, and clinic location details will replace these placeholders once finalized.
          </p>
        </AnimatedContent>

        <AnimatedContent
          trigger="mount"
          distance={22}
          duration={0.65}
          delay={0.1}
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 space-y-3">
            <div className="flex items-center gap-2.5 text-[#1F4336]">
              <Mail className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-sans text-xl font-semibold text-[#1E352B]">Email</h2>
            </div>
            <p className="text-sm sm:text-base text-[#1E352B]/85 font-medium">
              {CONTACT_PLACEHOLDERS.email}
            </p>
            <p className="text-xs text-[#1E352B]/65 leading-relaxed">
              {CONTACT_PLACEHOLDERS.responseTime}
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 space-y-3">
            <div className="flex items-center gap-2.5 text-[#1F4336]">
              <Phone className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-sans text-xl font-semibold text-[#1E352B]">Phone</h2>
            </div>
            <p className="text-sm sm:text-base text-[#1E352B]/85 font-medium">
              {CONTACT_PLACEHOLDERS.phone}
            </p>
            <p className="text-xs text-[#1E352B]/65 leading-relaxed">
              {CONTACT_PLACEHOLDERS.operatingHours}
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 space-y-3">
            <div className="flex items-center gap-2.5 text-[#1F4336]">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-sans text-xl font-semibold text-[#1E352B]">WhatsApp</h2>
            </div>
            <p className="text-sm sm:text-base text-[#1E352B]/85 font-medium">
              {CONTACT_PLACEHOLDERS.whatsapp}
            </p>
            <p className="text-xs text-[#1E352B]/65 leading-relaxed">
              Used for scheduling coordination and appointment confirmations when selected as your preferred contact channel.
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 space-y-3">
            <div className="flex items-center gap-2.5 text-[#1F4336]">
              <MapPin className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-sans text-xl font-semibold text-[#1E352B]">Clinic Address</h2>
            </div>
            <p className="text-sm sm:text-base text-[#1E352B]/85 font-medium leading-relaxed">
              {CONTACT_PLACEHOLDERS.clinicAddress}
            </p>
            <p className="text-xs text-[#1E352B]/65 leading-relaxed">
              In-person visits are by confirmed appointment only.
            </p>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={20}
          duration={0.7}
          threshold={0.05}
          className="mt-10 bg-[#D8E5D9]/50 rounded-xl border border-[#BDD0BF]/50 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-sans text-xl sm:text-[1.375rem] font-semibold text-[#1E352B] leading-[1.3]">
              Want to suggest a preferred consultation date?
            </h2>
            <p className="text-sm sm:text-base text-[#1E352B]/80 leading-[1.6]">
              Use our short appointment request form—no long intake questionnaires or account registration needed.
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={() => onNavigate('book')}>
            Request an Appointment
          </Button>
        </AnimatedContent>
      </div>
    </div>
  );
};
