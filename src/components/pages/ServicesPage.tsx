import React from 'react';
import { CalendarClock, MapPin, Shield, Video } from 'lucide-react';
import { ConsultationType, PageRoute } from '../../types/mindcare';
import { IMAGES } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';
import AnimatedContent from '../ui/AnimatedContent';

interface ServicesPageProps {
  onStartBooking: (type?: ConsultationType) => void;
  onNavigate: (page: PageRoute) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onStartBooking,
  onNavigate,
}) => {
  return (
    <div className="bg-[#EEF3EE]">
      <section className="py-14 sm:py-20 border-b border-[#BDD0BF]/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent trigger="mount" distance={22} duration={0.7} className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-4">
              Consultation Formats
            </p>
            <h1 className="font-serif font-normal text-[clamp(2.125rem,3.6vw,3.25rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
              Clear, accessible pathways to meet with your psychologist.
            </h1>
            <p className="mt-5 text-base sm:text-[1.125rem] text-[#1E352B]/80 leading-[1.65] max-w-2xl">
              MindCare currently supports two consultation formats. Detailed clinical service descriptions, fees, and operating hours remain editable placeholders until confirmed by the practitioner.
            </p>
          </AnimatedContent>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Format A: Online */}
          <AnimatedContent
            trigger="mount"
            distance={28}
            duration={0.75}
            delay={0.12}
            stagger={0.1}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-5">
              <SafeImage
                src={IMAGES.onlineConsultation}
                alt="Calm home table setup ready for an online Google Meet consultation"
                aspectClassName="aspect-[4/3]"
                className="rounded-xl"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336]">
                <Video className="w-4 h-4" aria-hidden="true" />
                <span>Format A · Online Consultation</span>
              </div>
              <h2 className="font-serif font-normal text-[clamp(1.75rem,2.8vw,2.35rem)] text-[#1E352B] leading-[1.15]">
                Google Meet Video Consultation
              </h2>
              <p className="text-base text-[#1E352B]/80 leading-[1.65]">
                Meet remotely from anywhere in the Philippines through Google Meet. Simply request a preferred date and time, and our team will review availability before confirming.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#BDD0BF]/40 text-sm text-[#1E352B]/85">
                <div>
                  <p className="font-semibold text-[#1E352B]">Platform</p>
                  <p className="mt-1">Google Meet (private link sent upon confirmation)</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Clinical Service Scope</p>
                  <p className="mt-1">[Placeholder: Confirmed clinical description pending]</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Session Fee &amp; Duration</p>
                  <p className="mt-1">[Placeholder: To be confirmed by MindCare]</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Booking Process</p>
                  <p className="mt-1">Appointment request reviewed by psychologist &amp; admin</p>
                </div>
              </div>
              <div className="pt-2">
                <Button variant="primary" onClick={() => onStartBooking('online')}>
                  Request Online Consultation
                </Button>
              </div>
            </div>
          </AnimatedContent>

          {/* Format B: In-Person */}
          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.1}
            threshold={0.08}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-14 border-t border-[#BDD0BF]/45"
          >
            <div className="lg:col-span-5 lg:order-2">
              <SafeImage
                src={IMAGES.inPersonSanctuary}
                alt="Warm consultation space with upholstered chairs and natural daylight"
                aspectClassName="aspect-[4/3]"
                className="rounded-xl"
              />
            </div>
            <div className="lg:col-span-7 lg:order-1 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Format B · In-Person Appointment</span>
              </div>
              <h2 className="font-serif font-normal text-[clamp(1.75rem,2.8vw,2.35rem)] text-[#1E352B] leading-[1.15]">
                Scheduled In-Person Clinic Visit
              </h2>
              <p className="text-base text-[#1E352B]/80 leading-[1.65]">
                Meet face-to-face in a calm, private consultation space. Because clinic capacity is coordinated around one psychologist, walk-ins are not accommodated and visits must be confirmed beforehand.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#BDD0BF]/40 text-sm text-[#1E352B]/85">
                <div>
                  <p className="font-semibold text-[#1E352B]">Location</p>
                  <p className="mt-1">[Placeholder: Clinic address shared after confirmation]</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Clinical Service Scope</p>
                  <p className="mt-1">[Placeholder: Confirmed clinical description pending]</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Session Fee &amp; Duration</p>
                  <p className="mt-1">[Placeholder: To be confirmed by MindCare]</p>
                </div>
                <div>
                  <p className="font-semibold text-[#1E352B]">Booking Process</p>
                  <p className="mt-1">Verification &amp; confirmation required prior to visit</p>
                </div>
              </div>
              <div className="pt-2">
                <Button variant="outline" onClick={() => onStartBooking('in_person')}>
                  Request In-Person Appointment
                </Button>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Reassurance Notice */}
      <section className="bg-[#D8E5D9]/45 border-t border-[#BDD0BF]/45 py-12 sm:py-14">
        <AnimatedContent
          distance={22}
          duration={0.7}
          threshold={0.05}
          className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <CalendarClock className="w-6 h-6 text-[#1F4336] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h3 className="font-sans text-xl font-semibold text-[#1E352B] leading-[1.3]">
                Have questions before requesting a time?
              </h3>
              <p className="text-sm sm:text-base text-[#1E352B]/80 leading-[1.6]">
                Read our frequently asked questions or reach out via our contact placeholders. No payment is collected online during this prototype.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => onNavigate('faq')}>
              <Shield className="w-4 h-4" aria-hidden="true" />
              Read FAQ
            </Button>
            <Button variant="primary" onClick={() => onStartBooking()}>
              Request an Appointment
            </Button>
          </div>
        </AnimatedContent>
      </section>
    </div>
  );
};
