import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { PageRoute, ResourceArticle } from '../../types/mindcare';
import { SAMPLE_RESOURCES } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import AnimatedContent from '../ui/AnimatedContent';

interface ResourcesPageProps {
  selectedArticle: ResourceArticle | null;
  onSelectArticle: (article: ResourceArticle | null) => void;
  onNavigate: (page: PageRoute) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  selectedArticle,
  onSelectArticle,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(SAMPLE_RESOURCES.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') return SAMPLE_RESOURCES;
    return SAMPLE_RESOURCES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  if (selectedArticle) {
    const related = SAMPLE_RESOURCES.filter((a) => a.id !== selectedArticle.id).slice(0, 2);

    return (
      <div className="bg-[#EEF3EE] py-12 sm:py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1F4336] hover:underline mb-8 cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all resources</span>
          </button>

          <AnimatedContent
            key={selectedArticle.id}
            trigger="mount"
            distance={20}
            duration={0.65}
          >
            <article className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-6 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#1F4336] font-medium mb-4">
              <span>{selectedArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1E352B]/65">{selectedArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1E352B]/65">{selectedArticle.readTime}</span>
            </div>

            <h1 className="font-serif font-normal text-[clamp(2.125rem,3.5vw,3.15rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
              {selectedArticle.title}
            </h1>

            <div className="mt-8 pt-8 border-t border-[#BDD0BF]/40 space-y-5 text-base sm:text-[1.0625rem] text-[#1E352B]/85 leading-[1.75] max-w-prose">
              {selectedArticle.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-xs sm:text-sm text-[#1F4336] bg-[#D8E5D9]/45 border border-[#BDD0BF]/50 rounded-lg p-4'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#BDD0BF]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#1E352B]/65 max-w-md leading-relaxed">
                Educational note: Sample articles are not medical advice or diagnosis. Real publications are reviewed by MindCare&apos;s psychologist prior to release.
              </p>
              <Button variant="primary" size="md" onClick={() => onNavigate('book')}>
                Request a Consultation
              </Button>
            </div>
            </article>
          </AnimatedContent>

          {/* Related Resources */}
          <div className="mt-12">
            <h2 className="font-serif font-normal text-[clamp(1.65rem,2.4vw,2.1rem)] text-[#1E352B] leading-[1.18] mb-6">
              Related reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#1F4336] font-medium">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1E352B]/60">{item.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif font-normal text-[1.35rem] leading-[1.25] text-[#1E352B]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(item)}
                      className="text-sm font-medium text-[#1F4336] hover:underline cursor-pointer"
                    >
                      Read article
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#EEF3EE] py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContent trigger="mount" distance={22} duration={0.7} className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-4">
            Resource Library
          </p>
          <h1 className="font-serif font-normal text-[clamp(2.125rem,3.6vw,3.25rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
            Calm reading for taking the first step at your own pace.
          </h1>
          <p className="mt-4 text-base sm:text-[1.125rem] text-[#1E352B]/80 leading-[1.65] max-w-2xl">
            These sample articles illustrate the MindCare editorial library. All placeholder texts will be reviewed and approved by the licensed psychologist before live publication.
          </p>
        </AnimatedContent>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#D8E5D9]/50 rounded-lg border border-[#BDD0BF]/45 mb-10"
          role="tablist"
          aria-label="Filter resource categories"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Article Grid */}
        <AnimatedContent
          key={activeCategory}
          trigger="mount"
          distance={22}
          duration={0.65}
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/45 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#1F4336]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1E352B]/60">{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1E352B]/60">{article.readTime}</span>
                </div>
                <h2 className="mt-3 font-serif font-normal text-[1.5rem] text-[#1E352B] leading-[1.25]">
                  {article.title}
                </h2>
                <p className="mt-3 text-base text-[#1E352B]/75 leading-[1.65]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#BDD0BF]/35 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#1E352B]/60">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sample placeholder</span>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectArticle(article)}
                >
                  Read Article
                </Button>
              </div>
            </article>
          ))}
        </AnimatedContent>
      </div>
    </div>
  );
};
