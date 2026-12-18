import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageRoute } from '../../types/mindcare';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (page: PageRoute) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode, onNavigate }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-[#EEF3EE] py-14 sm:py-20">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1F4336] hover:underline mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Home</span>
        </button>

        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1F4336] mb-2">
              Prototype Legal Placeholder
            </p>
            <h1 className="font-serif font-normal text-[clamp(2.125rem,3.4vw,3rem)] text-[#1E352B] leading-[1.14] tracking-[-0.01em]">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-4 text-base text-[#1E352B]/80 leading-[1.7] max-w-prose">
              <p>
                [Placeholder Privacy Policy — Final text to be reviewed in compliance with the Philippine Data Privacy Act of 2012 (Republic Act No. 10173) prior to production launch.]
              </p>
              <p>
                MindCare intentionally minimizes information collected during appointment requests. Visitors only provide their name, preferred contact channel, consultation format, and preferred date/time.
              </p>
              <p>
                In this interactive frontend prototype, all submitted requests and schedule changes remain strictly within your local browser session and demonstration state. No real patient health records are transmitted or stored on external servers.
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-base text-[#1E352B]/80 leading-[1.7] max-w-prose">
              <p>
                [Placeholder Terms of Use — Final service terms, cancellation policies, and fee disclosures to be confirmed by MindCare prior to live operation.]
              </p>
              <p>
                Submitting a preferred consultation date and time through this website constitutes an appointment request, not a confirmed booking. Appointments take effect only after review and confirmation by the MindCare team.
              </p>
              <p>
                MindCare does not provide emergency medical or crisis care. For immediate assistance in the Philippines, please contact local emergency services (911) or the National Center for Mental Health (NCMH) Crisis Hotline.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
