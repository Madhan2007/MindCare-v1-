import React from 'react';
import { ArrowRight, CalendarCheck, MapPin, ShieldCheck, Video } from 'lucide-react';
import { ConsultationType, PageRoute, ResourceArticle } from '../../types/mindcare';
import { FAQ_ITEMS, IMAGES, PSYCHOLOGIST_PROFILE, SAMPLE_RESOURCES } from '../../data/mindcareData';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';
import { Accordion } from '../ui/Accordion';
import BlurText from '../ui/BlurText';
import AnimatedContent from '../ui/AnimatedContent';
import FadeContent from '../ui/FadeContent';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onStartBooking: (type?: ConsultationType) => void;
  onSelectArticle: (article: ResourceArticle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onStartBooking,
  onSelectArticle,
}) => {
  const featuredResources = SAMPLE_RESOURCES.slice(0, 3);
  const previewFaq = FAQ_ITEMS.slice(0, 5);

  return (
    <div>
      {/* Section 2: Hero */}
      <section className="bg-gradient-to-br from-[#D4E2D5] via-[#DFEAE0] to-[#C9D8CB] border-b border-[#B8CBB9]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-px bg-[#1E352B]/45" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3A5247]">
                  Your space for mental wellbeing
                </p>
              </div>
              <BlurText
                as="h1"
                text="A space where you can feel heard."
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={120}
                stepDuration={0.38}
                blur={8}
                distance={24}
                className="font-serif font-normal text-[clamp(2.45rem,4.5vw,4.15rem)] leading-[1.08] tracking-[-0.015em] text-[#1E352B]"
              />
              <AnimatedContent
                trigger="mount"
                distance={20}
                duration={0.75}
                delay={0.2}
                ease="power3.out"
              >
                <p className="mt-6 text-base sm:text-[1.125rem] text-[#3A5247] leading-[1.65] max-w-xl">
                  Taking care of your mental wellbeing starts with a simple step. Discover professional support in a welcoming space where your experiences are treated with care and respect.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => onStartBooking()}
                  >
                    Book an Appointment
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => onNavigate('about')}
                  >
                    Get to Know Us
                  </Button>
                </div>
                <p className="mt-6 text-xs sm:text-sm text-[#3A5247]/85 leading-relaxed">
                  Serving individuals in the Philippines · Online via Google Meet &amp; scheduled in-person consultations
                </p>
              </AnimatedContent>
            </div>

            <FadeContent
              trigger="mount"
              effect="focus"
              blur={4}
              duration={1.15}
              delay={0.14}
              ease="power2.out"
              className="lg:col-span-6 flex"
            >
              <div className="w-full h-full min-h-[320px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#1E352B]/30 bg-[#E6EFE6] shadow-sm">
                <img
                  src={IMAGES.heroPortrait}
                  alt="Calm sunlit living space with natural greenery and relaxed seating (representative editorial photography)"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* Section 3: Emotional Introduction */}
      <section className="bg-[#F6F9F6] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={32}
            duration={0.75}
            stagger={0.12}
            threshold={0.1}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="A gentler pace"
                title="You don't have to figure everything out alone."
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base sm:text-[1.0625rem] text-[#1E352B]/80 leading-[1.7] max-w-2xl">
              <p>
                Reaching out for psychological support can feel heavy—especially when you are already tired, uncertain where to begin, or unsure what to say. At MindCare, we believe requesting a consultation should feel steady and respectful, never like filling out a complicated hospital form.
              </p>
              <p>
                Whether you are exploring psychotherapy for the first time or looking for a thoughtful space to talk things through, you do not need to explain everything upfront. Start by choosing how and when you would prefer to meet, and our team will take care of the next step with you.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Section 4: Single Psychologist Introduction */}
      <section className="bg-[#D8E5D9]/65 border-y border-[#BDD0BF] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <FadeContent
              effect="mist"
              duration={1.45}
              ease="power2.out"
              threshold={0.1}
              className="lg:col-span-5"
            >
              <SafeImage
                src={IMAGES.psychologistPortrait}
                alt="Representative placeholder portrait for the MindCare licensed psychologist"
                aspectClassName="aspect-[3/4]"
                className="rounded-xl"
                caption="Replaceable placeholder photograph — actual psychologist portrait will appear here once provided."
              />
            </FadeContent>

            <AnimatedContent
              distance={28}
              duration={0.8}
              delay={0.08}
              threshold={0.1}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1F4336] mb-2">
                  Your Practitioner
                </p>
                <h2 className="font-serif font-normal text-[clamp(1.875rem,3vw,2.5rem)] text-[#1E352B] leading-[1.14] tracking-[-0.01em]">
                  {PSYCHOLOGIST_PROFILE.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#1F4336]">
                  {PSYCHOLOGIST_PROFILE.roleLabel}
                </p>
              </div>

              <p className="text-base text-[#1E352B]/80 leading-relaxed max-w-xl">
                {PSYCHOLOGIST_PROFILE.approachPlaceholder}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-[#BDD0BF] text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                    Verified Qualifications
                  </dt>
                  <dd className="mt-1 text-[#1E352B]/85">
                    {PSYCHOLOGIST_PROFILE.credentialsPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                    Professional Registration
                  </dt>
                  <dd className="mt-1 text-[#1E352B]/85">
                    {PSYCHOLOGIST_PROFILE.registrationPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                    Clinical Experience
                  </dt>
                  <dd className="mt-1 text-[#1E352B]/85">
                    {PSYCHOLOGIST_PROFILE.experiencePlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                    Consultation Languages
                  </dt>
                  <dd className="mt-1 text-[#1E352B]/85">
                    {PSYCHOLOGIST_PROFILE.languagesPlaceholder}
                  </dd>
                </div>
              </dl>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onNavigate('psychologist')}
                >
                  Meet Your Psychologist
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Section 5: Services Overview */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={26}
            duration={0.7}
            threshold={0.1}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <SectionHeading
              eyebrow="Confirmed Care Formats"
              title="Support structured around comfort and clarity."
              subtitle="MindCare offers individual consultations with one dedicated psychologist across two consultation formats. Specific service descriptions and fees remain editable placeholders until confirmed."
            />
            <Button
              variant="outline"
              size="md"
              onClick={() => onNavigate('services')}
            >
              Explore Services
            </Button>
          </AnimatedContent>

          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.12}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#BDD0BF] pt-10"
          >
            <div className="space-y-4 pr-0 md:pr-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                <Video className="w-4 h-4" aria-hidden="true" />
                <span>01 · Online Consultation</span>
              </div>
              <h3 className="font-sans font-semibold text-xl sm:text-[1.375rem] leading-[1.3] text-[#1E352B]">
                Google Meet Sessions
              </h3>
              <p className="text-base text-[#1E352B]/80 leading-[1.65]">
                Attend your session from a private, quiet space anywhere in the Philippines. Once our team reviews and confirms your schedule, your secure Google Meet details are shared directly with you.
              </p>
              <p className="text-xs text-[#1E352B]/65 pt-1">
                [Placeholder: Detailed session duration, focus areas, and fee guidance to be confirmed by MindCare]
              </p>
            </div>

            <div className="space-y-4 md:border-l md:border-[#BDD0BF] md:pl-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F4336]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>02 · In-Person Appointment</span>
              </div>
              <h3 className="font-sans font-semibold text-xl sm:text-[1.375rem] leading-[1.3] text-[#1E352B]">
                Scheduled Clinic Visits
              </h3>
              <p className="text-base text-[#1E352B]/80 leading-[1.65]">
                Prefer speaking face-to-face in a calm setting? Request a scheduled in-person consultation. Exact clinic location and arrival guidance are provided once your appointment is verified and confirmed.
              </p>
              <p className="text-xs text-[#1E352B]/65 pt-1">
                [Placeholder: Physical clinic address &amp; confirmed service details pending client confirmation]
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Section 6: How It Works (Deep Green Feature Band) */}
      <section className="bg-[#1E352B] text-[#EEF3EE] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent distance={26} duration={0.7} threshold={0.1} className="max-w-2xl mb-12">
            <SectionHeading
              eyebrow="Simple Request Process"
              title="Three calm steps from request to confirmation."
              subtitle="Because MindCare has one dedicated psychologist, submitting a preference sends a thoughtful request rather than an instant automatic booking."
              light
            />
          </AnimatedContent>

          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.1}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 border-t border-[#6F8F7D]/35 pt-10"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs text-[#BDD0BF] tabular-nums">
                01
              </span>
              <h3 className="font-sans font-semibold text-xl sm:text-[1.35rem] leading-[1.3] text-[#FFFFFF]">
                Choose your consultation type
              </h3>
              <p className="text-base text-[#D8E5D9]/85 leading-[1.65]">
                Select either an online consultation via Google Meet or a scheduled in-person clinic visit based on what feels most comfortable.
              </p>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-xs text-[#BDD0BF] tabular-nums">
                02
              </span>
              <h3 className="font-sans font-semibold text-xl sm:text-[1.35rem] leading-[1.3] text-[#FFFFFF]">
                Submit your preferred time
              </h3>
              <p className="text-base text-[#D8E5D9]/85 leading-[1.65]">
                Pick a preferred date and time, share only your name and contact details, and include an optional short note if you wish.
              </p>
            </div>

            <div className="space-y-3">
              <span className="font-mono text-xs text-[#BDD0BF] tabular-nums">
                03
              </span>
              <h3 className="font-sans font-semibold text-xl sm:text-[1.35rem] leading-[1.3] text-[#FFFFFF]">
                Receive team confirmation
              </h3>
              <p className="text-base text-[#D8E5D9]/85 leading-[1.65]">
                Our psychologist and coordinator review your request and follow up to confirm your appointment—or propose an open alternative if needed.
              </p>
            </div>
          </AnimatedContent>

          <div className="mt-12 pt-8 border-t border-[#6F8F7D]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#D8E5D9]/90">
              Note: Submitting a preferred schedule is an appointment request and is confirmed only after team review.
            </p>
            <Button
              variant="secondary"
              size="md"
              onClick={() => onStartBooking()}
            >
              Request an Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Section 7: Online & In-Person Consultations */}
      <section className="bg-[#EEF3EE] py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Online Consultation Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <FadeContent
              effect="mist"
              duration={1.45}
              ease="power2.out"
              threshold={0.1}
              className="lg:col-span-6"
            >
              <SafeImage
                src={IMAGES.onlineConsultation}
                alt="Quiet sunlit study table with laptop and tea for an online consultation"
                aspectClassName="aspect-[4/3]"
                className="rounded-xl"
              />
            </FadeContent>
            <AnimatedContent
              distance={28}
              duration={0.8}
              delay={0.08}
              threshold={0.1}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1F4336]">
                Online Consultation
              </p>
              <h2 className="font-serif font-normal text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.14] tracking-[-0.01em] text-[#1E352B]">
                Thoughtful support from your own quiet space.
              </h2>
              <p className="text-base sm:text-[1.0625rem] text-[#1E352B]/80 leading-[1.65]">
                Online consultations are held through Google Meet so you can connect without travel or traffic. You only need a quiet spot and a stable connection.
              </p>
              <ul className="space-y-2.5 text-base text-[#1E352B]/85 pt-1">
                <li>· Conducted via Google Meet after schedule confirmation</li>
                <li>· Private meeting link shared directly by the MindCare team</li>
                <li>· No account creation required on this website</li>
              </ul>
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onStartBooking('online')}
                >
                  Request Online Consultation
                </Button>
              </div>
            </AnimatedContent>
          </div>

          {/* In-Person Consultation Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-12 border-t border-[#BDD0BF]">
            <FadeContent
              effect="mist"
              duration={1.45}
              ease="power2.out"
              threshold={0.1}
              className="lg:col-span-6 lg:order-2"
            >
              <SafeImage
                src={IMAGES.inPersonSanctuary}
                alt="Peaceful consultation room with two armchairs, natural wood table, and daylight"
                aspectClassName="aspect-[4/3]"
                className="rounded-xl"
              />
            </FadeContent>
            <AnimatedContent
              distance={28}
              duration={0.8}
              delay={0.08}
              threshold={0.1}
              className="lg:col-span-6 lg:order-1 space-y-5"
            >
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1F4336]">
                In-Person Appointment
              </p>
              <h2 className="font-serif font-normal text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.14] tracking-[-0.01em] text-[#1E352B]">
                A calm, private room when you prefer to meet face-to-face.
              </h2>
              <p className="text-base sm:text-[1.0625rem] text-[#1E352B]/80 leading-[1.65]">
                For those who value stepping into a dedicated physical setting, scheduled in-person sessions are coordinated individually.
              </p>
              <ul className="space-y-2.5 text-sm text-[#1E352B]/85 pt-1">
                <li>· Scheduled clinic visits confirmed prior to your arrival</li>
                <li>· [Placeholder: Clinic address shared upon verification and confirmation]</li>
                <li>· Quiet, unhurried scheduling managed by our single practitioner &amp; coordinator</li>
              </ul>
              <div className="pt-2">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => onStartBooking('in_person')}
                >
                  Request In-Person Visit
                </Button>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Section 8: Trust & Reassurance */}
      <section className="bg-[#FFFFFF] border-y border-[#C5D5C7] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent distance={24} duration={0.7} threshold={0.1}>
            <SectionHeading
              eyebrow="Clarity & Trust"
              title="What you can expect when you reach out."
              className="mb-12"
            />
          </AnimatedContent>

          <AnimatedContent
            distance={26}
            duration={0.7}
            stagger={0.08}
            threshold={0.1}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <div className="space-y-2.5">
              <ShieldCheck className="w-5 h-5 text-[#1F4336]" aria-hidden="true" />
              <h3 className="font-sans font-semibold text-lg sm:text-xl leading-snug text-[#1E352B]">
                One Dedicated Psychologist
              </h3>
              <p className="text-[0.95rem] text-[#1E352B]/75 leading-[1.6]">
                You know exactly who provides your consultation—no anonymous marketplace or rotating practitioners.
              </p>
            </div>

            <div className="space-y-2.5">
              <CalendarCheck className="w-5 h-5 text-[#1F4336]" aria-hidden="true" />
              <h3 className="font-sans font-semibold text-lg sm:text-xl leading-snug text-[#1E352B]">
                Human Schedule Review
              </h3>
              <p className="text-[0.95rem] text-[#1E352B]/75 leading-[1.6]">
                Every request is reviewed jointly by the psychologist and coordinator before confirmation.
              </p>
            </div>

            <div className="space-y-2.5">
              <Video className="w-5 h-5 text-[#1F4336]" aria-hidden="true" />
              <h3 className="font-sans font-semibold text-lg sm:text-xl leading-snug text-[#1E352B]">
                Minimal Form Questions
              </h3>
              <p className="text-[0.95rem] text-[#1E352B]/75 leading-[1.6]">
                We ask only for your name, preferred contact channel, and schedule preference—never long intake questionnaires online.
              </p>
            </div>

            <div className="space-y-2.5">
              <MapPin className="w-5 h-5 text-[#1F4336]" aria-hidden="true" />
              <h3 className="font-sans font-semibold text-lg sm:text-xl leading-snug text-[#1E352B]">
                Transparent Boundaries
              </h3>
              <p className="text-[0.95rem] text-[#1E352B]/75 leading-[1.6]">
                Clear details on online meeting links, in-person confirmation, and non-emergency limitations.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Section 9: Educational Resources Preview */}
      <section className="bg-[#EEF3EE] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={24}
            duration={0.7}
            threshold={0.1}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <SectionHeading
              eyebrow="Resources"
              title="Quiet reading for when you are considering support."
              subtitle="Sample editorial articles shown below are editable placeholders pending clinical review."
            />
            <Button
              variant="outline"
              size="md"
              onClick={() => onNavigate('resources')}
            >
              View Resource Library
            </Button>
          </AnimatedContent>

          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.1}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredResources.map((article) => (
              <article
                key={article.id}
                className="bg-[#FFFFFF] rounded-xl border border-[#C5D5C7] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#1F4336] font-medium">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1E352B]/60">{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif font-normal text-xl sm:text-[1.35rem] text-[#1E352B] leading-[1.25]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] text-[#1E352B]/75 leading-[1.6]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#D8E5D9] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#1E352B]/55">
                    {article.publishedDate}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article);
                      onNavigate('resources');
                    }}
                    className="text-sm font-medium text-[#1F4336] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Read article
                  </button>
                </div>
              </article>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Section 10: FAQ Preview */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={28}
            duration={0.75}
            stagger={0.1}
            threshold={0.08}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="Common Questions"
                title="Answers before you take the next step."
                subtitle="Clear explanations of how appointments, privacy, and consultations work at MindCare."
              />
              <Button
                variant="outline"
                size="md"
                onClick={() => onNavigate('faq')}
              >
                See All Questions
              </Button>
            </div>

            <div className="lg:col-span-7">
              <Accordion items={previewFaq} />
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Section 11: Final CTA */}
      <section className="bg-gradient-to-br from-[#D6E3D7] via-[#DFEBE0] to-[#CEE0D0] border-t border-[#BDD0BF] py-16 sm:py-20">
        <AnimatedContent
          distance={24}
          scale={0.98}
          duration={0.75}
          threshold={0.05}
          className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="font-serif font-normal text-[clamp(1.875rem,3.2vw,2.75rem)] text-[#1E352B] max-w-2xl mx-auto leading-[1.12] tracking-[-0.01em]">
            Taking the first step can be simple.
          </h2>
          <p className="mt-4 text-base sm:text-[1.0625rem] text-[#3A5247] max-w-lg mx-auto leading-[1.65]">
            Whenever you&apos;re ready, MindCare is here to help you explore professional support.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onStartBooking()}
            >
              Request an Appointment
            </Button>
          </div>
        </AnimatedContent>
      </section>
    </div>
  );
};
