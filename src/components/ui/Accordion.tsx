import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../../types/mindcare';

interface AccordionProps {
  items: FaqItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#BDD0BF]/45 border-y border-[#BDD0BF]/45">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => toggle(item.id)}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group min-h-[52px]"
            >
              <span className="font-sans font-semibold text-base sm:text-lg leading-snug text-[#1E352B] group-hover:text-[#1F4336] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#6F8F7D] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-[#1F4336]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="pb-6 pr-8 text-base text-[#1E352B]/80 leading-[1.65] max-w-2xl"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
