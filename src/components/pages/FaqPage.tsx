import React, { useMemo, useState } from 'react';
import { PageRoute } from '../../types/mindcare';
import { FAQ_ITEMS } from '../../data/mindcareData';
import { Accordion } from '../ui/Accordion';
import { Button } from '../ui/Button';
import AnimatedContent from '../ui/AnimatedContent';

interface FaqPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category)))];
  }, []);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#EEF3EE] py-14 sm:py-20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContent trigger="mount" distance={22} duration={0.7} className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-4">
            Frequently Asked Questions
          </p>
          <h1 className="font-serif font-normal text-[clamp(2.125rem,3.6vw,3.25rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
            Clear answers so you know what comes next.
          </h1>
          <p className="mt-4 text-base sm:text-[1.125rem] text-[#1E352B]/80 leading-[1.65]">
            Everything you may want to know about MindCare&apos;s consultation formats, request confirmation, privacy boundaries, and emergency limitations.
          </p>
        </AnimatedContent>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#D8E5D9]/50 rounded-lg border border-[#BDD0BF]/45 mb-8"
          role="tablist"
          aria-label="Filter FAQ topics"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#1F4336] shadow-xs'
                    : 'text-[#1E352B]/75 hover:text-[#1E352B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <AnimatedContent
          key={selectedCategory}
          trigger="mount"
          distance={16}
          duration={0.55}
          className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 px-6 sm:px-8 py-4"
        >
          <Accordion items={visibleItems} />
        </AnimatedContent>

        {/* Emergency & Booking CTA */}
        <AnimatedContent
          distance={22}
          duration={0.7}
          stagger={0.1}
          threshold={0.05}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-6 space-y-2">
            <h2 className="font-sans text-xl font-semibold text-[#1E352B] leading-[1.3]">
              Emergency Limitations
            </h2>
            <p className="text-sm sm:text-base text-[#1E352B]/75 leading-[1.6]">
              MindCare is an appointment-based practice and does not provide immediate crisis intervention. If you or someone near you is in immediate danger in the Philippines, call 911 or contact the National Center for Mental Health (NCMH) Crisis Hotline.
            </p>
          </div>

          <div className="bg-[#D8E5D9]/55 rounded-xl border border-[#BDD0BF]/50 p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-sans text-xl font-semibold text-[#1E352B] leading-[1.3]">
                Ready to request a schedule?
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#1E352B]/80 leading-[1.6]">
                It takes less than two minutes and asks only for basic contact preferences.
              </p>
            </div>
            <div>
              <Button variant="primary" onClick={() => onNavigate('book')}>
                Book an Appointment
              </Button>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};
