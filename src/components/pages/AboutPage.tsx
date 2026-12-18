import React from 'react';
import { PageRoute } from '../../types/mindcare';
import { IMAGES } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';
import AnimatedContent from '../ui/AnimatedContent';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#EEF3EE]">
      {/* Header Band */}
      <section className="py-14 sm:py-20 border-b border-[#BDD0BF]/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent trigger="mount" distance={22} duration={0.7} className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-4">
              About MindCare
            </p>
            <h1 className="font-serif font-normal text-[clamp(2.125rem,3.6vw,3.25rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
              A thoughtful mental wellbeing practice designed around human comfort.
            </h1>
            <p className="mt-6 text-base sm:text-[1.125rem] text-[#1E352B]/80 leading-[1.65] max-w-2xl">
              MindCare serves individuals in the Philippines seeking grounded, professional psychological support—without the rushed feel of large directories or overwhelming medical intake portals.
            </p>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={26} delay={0.14} duration={0.8} className="mt-10 sm:mt-12">
            <SafeImage
              src={IMAGES.aboutStillness}
              alt="Soft afternoon sunlight casting leaf shadows onto a quiet plaster wall and oak bench"
              aspectClassName="aspect-[16/9]"
              className="rounded-xl"
              caption="A calm environment reflects our approach: unhurried, respectful, and attentive."
            />
          </AnimatedContent>
        </div>
      </section>

      {/* Purpose & Mission */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#BDD0BF]/35">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.1}
            threshold={0.08}
            className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14"
          >
            <div className="md:col-span-5">
              <SectionHeading
                eyebrow="Purpose &amp; Mission"
                title="Making the first conversation easier to begin."
              />
            </div>
            <div className="md:col-span-7 space-y-5 text-base sm:text-[1.0625rem] text-[#1E352B]/80 leading-[1.7]">
              <p>
                Many people delay reaching out to a psychologist not because they do not value support, but because starting feels daunting. Long registration forms, unclear schedules, and impersonal platforms often add friction when someone is already carrying a heavy load.
              </p>
              <p>
                MindCare focuses on clarity and personal connection. By centering the practice around one licensed psychologist and an attentive scheduling coordinator, every appointment request is met by a real team that communicates directly and respectfully.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Values & Approach */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles that guide every interaction."
            className="mb-12"
          />

          <AnimatedContent
            distance={26}
            duration={0.75}
            stagger={0.1}
            threshold={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#BDD0BF]/50 pt-10"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#1F4336]">01</span>
              <h3 className="font-sans text-xl sm:text-[1.25rem] font-semibold text-[#1E352B] leading-[1.3]">Respectful Pace</h3>
              <p className="text-base text-[#1E352B]/75 leading-[1.65]">
                You are never asked to share sensitive personal history on a public web form just to request a conversation.
              </p>
            </div>
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#1F4336]">02</span>
              <h3 className="font-sans text-xl sm:text-[1.25rem] font-semibold text-[#1E352B] leading-[1.3]">Clear Expectations</h3>
              <p className="text-base text-[#1E352B]/75 leading-[1.65]">
                We distinguish clearly between requesting a time and confirming an appointment, so there are no surprises about format, location, or next steps.
              </p>
            </div>
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#1F4336]">03</span>
              <h3 className="font-sans text-xl sm:text-[1.25rem] font-semibold text-[#1E352B] leading-[1.3]">Confidentiality &amp; Care</h3>
              <p className="text-base text-[#1E352B]/75 leading-[1.65]">
                Scheduling coordination is kept distinct from clinical notes, ensuring administrative staff coordinate calendars without unrestricted access to clinical records.
              </p>
            </div>
          </AnimatedContent>

          <div className="mt-14 pt-10 border-t border-[#BDD0BF]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-sans text-xl sm:text-[1.375rem] font-semibold text-[#1E352B] leading-[1.3]">
                Would you like to learn about your practitioner?
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#1E352B]/75 leading-[1.6]">
                View the MindCare Psychologist Profile or request a consultation directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => onNavigate('psychologist')}>
                Meet Your Psychologist
              </Button>
              <Button variant="primary" onClick={() => onNavigate('book')}>
                Book an Appointment
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
