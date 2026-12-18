import React from 'react';
import { PageRoute } from '../../types/mindcare';
import { IMAGES, PSYCHOLOGIST_PROFILE } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';
import AnimatedContent from '../ui/AnimatedContent';

interface PsychologistPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const PsychologistPage: React.FC<PsychologistPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#EEF3EE] py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Column */}
          <AnimatedContent trigger="mount" distance={24} duration={0.75} className="lg:col-span-5 space-y-4">
            <SafeImage
              src={IMAGES.psychologistPortrait}
              alt="Placeholder portrait for MindCare's single licensed psychologist"
              aspectClassName="aspect-[3/4]"
              className="rounded-xl"
              caption="Replaceable placeholder photograph. Actual practitioner photo will be placed here upon final onboarding."
            />
            <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-5 text-xs text-[#1E352B]/75 leading-relaxed">
              MindCare works with one dedicated psychologist rather than a rotating marketplace. All credential fields on this page are clearly marked placeholders until verified details are provided.
            </div>
          </AnimatedContent>

          {/* Profile Details Column */}
          <AnimatedContent trigger="mount" distance={24} delay={0.12} duration={0.75} className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-3">
                Psychologist Profile
              </p>
              <h1 className="font-serif font-normal text-[clamp(2.125rem,3.5vw,3.15rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
                {PSYCHOLOGIST_PROFILE.name}
              </h1>
              <p className="mt-2.5 text-base sm:text-[1.0625rem] font-medium text-[#1F4336]">
                {PSYCHOLOGIST_PROFILE.roleLabel}
              </p>
            </div>

            <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 divide-y divide-[#BDD0BF]/35">
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Qualifications
                </h2>
                <p className="text-sm sm:text-base text-[#1E352B]/85">
                  {PSYCHOLOGIST_PROFILE.credentialsPlaceholder}
                </p>
              </div>
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Registration Details
                </h2>
                <p className="text-sm sm:text-base text-[#1E352B]/85">
                  {PSYCHOLOGIST_PROFILE.registrationPlaceholder}
                </p>
              </div>
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Professional Experience
                </h2>
                <p className="text-sm sm:text-base text-[#1E352B]/85">
                  {PSYCHOLOGIST_PROFILE.experiencePlaceholder}
                </p>
              </div>
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Consultation Languages
                </h2>
                <p className="text-sm sm:text-base text-[#1E352B]/85">
                  {PSYCHOLOGIST_PROFILE.languagesPlaceholder}
                </p>
              </div>
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Confirmed Practice Areas
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-[#1E352B]/85">
                  {PSYCHOLOGIST_PROFILE.confirmedPracticeAreas.map((area) => (
                    <li key={area}>· {area}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4336] mb-2">
                  Professional Approach
                </h2>
                <p className="text-sm sm:text-base text-[#1E352B]/85 leading-relaxed">
                  {PSYCHOLOGIST_PROFILE.approachPlaceholder}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" size="lg" onClick={() => onNavigate('book')}>
                Request an Appointment
              </Button>
              <Button variant="outline" size="lg" onClick={() => onNavigate('services')}>
                View Consultation Formats
              </Button>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </div>
  );
};
