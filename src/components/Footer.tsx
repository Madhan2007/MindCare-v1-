import React from 'react';
import { PageRoute } from '../types/mindcare';
import { CONTACT_PLACEHOLDERS } from '../data/mindcareData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1E352B] text-[#EEF3EE] border-t border-[#6F8F7D]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#6F8F7D]/25">
          {/* Brand & Emergency Disclaimer */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif font-normal text-2xl tracking-tight text-[#FFFFFF] hover:text-[#D8E5D9] transition-colors cursor-pointer"
            >
              MindCare
            </button>
            <p className="text-sm text-[#D8E5D9]/85 leading-relaxed max-w-sm">
              Professional psychological support and appointment coordination for individuals across the Philippines, offering calm online and in-person consultations.
            </p>
            <div className="pt-2 text-xs text-[#D8E5D9]/80 leading-relaxed max-w-md">
              <p className="font-semibold text-[#FFFFFF] mb-1">
                Important Appointment &amp; Crisis Notice
              </p>
              <p>
                Submitting a schedule preference is an appointment request, not an instant booking. MindCare does not operate as an emergency or 24/7 crisis hotline. If you are experiencing a life-threatening emergency in the Philippines, please call 911, go to the nearest emergency room, or contact the National Center for Mental Health (NCMH) Crisis Hotline.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#BDD0BF]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { page: 'home' as PageRoute, label: 'Home' },
                { page: 'about' as PageRoute, label: 'About MindCare' },
                { page: 'psychologist' as PageRoute, label: 'Psychologist Profile' },
                { page: 'services' as PageRoute, label: 'Services' },
                { page: 'resources' as PageRoute, label: 'Resources' },
                { page: 'faq' as PageRoute, label: 'FAQ' },
              ].map((item) => (
                <li key={item.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="text-[#EEF3EE]/85 hover:text-[#FFFFFF] hover:underline transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#BDD0BF]">
              Contact Placeholders
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8E5D9]/85 leading-relaxed">
              <li>{CONTACT_PLACEHOLDERS.email}</li>
              <li>{CONTACT_PLACEHOLDERS.phone}</li>
              <li>{CONTACT_PLACEHOLDERS.whatsapp}</li>
              <li className="text-xs text-[#D8E5D9]/70 pt-1">
                {CONTACT_PLACEHOLDERS.clinicAddress}
              </li>
            </ul>
          </div>

          {/* Actions & Portal */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#BDD0BF]">
              Appointments
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="text-[#FFFFFF] font-medium hover:text-[#D8E5D9] hover:underline transition-colors cursor-pointer text-left"
                >
                  Request an Appointment
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#EEF3EE]/85 hover:text-[#FFFFFF] hover:underline transition-colors cursor-pointer text-left"
                >
                  Contact Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-[#EEF3EE]/85 hover:text-[#FFFFFF] hover:underline transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-[#EEF3EE]/85 hover:text-[#FFFFFF] hover:underline transition-colors cursor-pointer text-left"
                >
                  Terms of Use
                </button>
              </li>
              <li className="pt-2 border-t border-[#6F8F7D]/25">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="text-[#D8E5D9] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors cursor-pointer text-left text-xs font-medium"
                >
                  Team &amp; Practitioner Portal
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D8E5D9]/70">
          <p>
            MindCare · Interactive UI/UX Prototype. Sample placeholders shown pending confirmed practitioner details.
          </p>
          <p>Philippines · Online &amp; Scheduled In-Person Care</p>
        </div>
      </div>
    </footer>
  );
};
