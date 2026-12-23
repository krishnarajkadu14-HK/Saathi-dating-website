import { useState } from 'react';
import { BrandMark, Icon, SafeImage } from '../components/Common';
import { IMAGES } from '../data/seed';
import type { AuthMode } from '../types';

interface LandingScreenProps {
  isAuthenticated: boolean;
  onNavigateAuth: (mode: AuthMode) => void;
  onEnterApp: () => void;
  onOpenLegal: (topic: 'Privacy' | 'Terms' | 'Safety') => void;
}

const PREVIEW_PROFILES = [
  {
    name: 'Clara, 28',
    meta: 'Brooklyn, NY · Architectural Photographer',
    tags: ['Film Photography', 'Ceramics'],
    photo: IMAGES.clara,
    alt: 'Clara Vance portrait',
  },
  {
    name: 'Julian, 31',
    meta: 'Manhattan, NY · Product Designer',
    tags: ['Sourdough', 'Jazz Vinyl'],
    photo: IMAGES.julian,
    alt: 'Julian Mercer portrait',
  },
  {
    name: 'Elena, 29',
    meta: 'Hoboken, NJ · Botanical Curator',
    tags: ['Botany', 'Trail Running'],
    photo: IMAGES.elena,
    alt: 'Elena Rostova portrait',
  },
];

export function LandingScreen({
  isAuthenticated,
  onNavigateAuth,
  onEnterApp,
  onOpenLegal,
}: LandingScreenProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePrimaryCta = () => {
    if (isAuthenticated) {
      onEnterApp();
    } else {
      onNavigateAuth('signup');
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-light-outline-variant/40 bg-light-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-gutter-lg py-gutter-md">
          <BrandMark onClick={() => scrollToSection('home')} />

          <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="font-label text-label-lg text-light-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('discover-preview')}
              className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="font-label text-label-lg text-light-on-surface-variant transition-colors duration-state-change hover:text-light-on-surface whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-gutter-sm shrink-0">
            {isAuthenticated ? (
              <button
                type="button"
                onClick={onEnterApp}
                className="inline-flex items-center justify-center rounded-full bg-light-primary px-gutter-lg py-2.5 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateAuth('login')}
                  className="inline-flex items-center justify-center rounded-full px-gutter-md py-2.5 text-light-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-low whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateAuth('signup')}
                  className="inline-flex items-center justify-center rounded-full bg-light-primary px-gutter-lg py-2.5 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer"
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-light-outline-variant/40 bg-light-surface-container-lowest px-gutter-lg py-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="py-2 text-left font-label text-label-lg text-light-primary"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('discover-preview')}
                className="py-2 text-left font-label text-label-lg text-light-on-surface-variant"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('how-it-works')}
                className="py-2 text-left font-label text-label-lg text-light-on-surface-variant"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="py-2 text-left font-label text-label-lg text-light-on-surface-variant"
              >
                About
              </button>
              <div className="mt-gutter-sm flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/40">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onEnterApp();
                    }}
                    className="flex-1 text-center rounded-full bg-light-primary py-2.5 font-label text-label-lg text-light-on-primary"
                  >
                    Open Dashboard
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigateAuth('login');
                      }}
                      className="flex-1 text-center rounded-full border border-light-outline-variant py-2.5 font-label text-label-lg text-light-on-surface"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigateAuth('signup');
                      }}
                      className="flex-1 text-center rounded-full bg-light-primary py-2.5 font-label text-label-lg text-light-on-primary"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-gutter-lg py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex w-fit items-center gap-gutter-xs rounded-full bg-blush-tint px-3.5 py-1.5 text-light-on-secondary-container">
                <Icon name="spa" filled className="text-label-lg text-light-primary" />
                <span className="font-label text-label-md">Intentional Dating, Thoughtfully Designed</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Find Your Person. Build Something Real.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                LOVORA is a calm, curated space for people seeking genuine partnership. No endless swiping or noisy feeds—just thoughtful introductions, shared values, and conversations that matter.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3.5 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  Start Your Journey
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('discover-preview')}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-xl py-3.5 text-light-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  Explore Profiles
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm text-light-on-surface-variant">
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="verified_user" className="text-title-md text-light-primary" />
                  <span className="font-body text-body-md">Verified members</span>
                </div>
                <div className="flex items-center gap-gutter-xs">
                  <Icon name="diversity_1" className="text-title-md text-light-primary" />
                  <span className="font-body text-body-md">Values-first matching</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-gutter-sm shadow-sm">
                <SafeImage
                  src={IMAGES.heroCouple}
                  alt="A happy couple laughing together over morning coffee in warm sunlight"
                  fallbackName="LOVORA"
                  className="w-full aspect-[4/3] object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-y border-light-outline-variant/40 bg-light-surface-container-low py-section"
        >
          <div className="mx-auto max-w-6xl px-gutter-lg">
            <div className="max-w-2xl mb-gutter-xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-sm text-balance">
                Designed for Depth, Not Volume
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Every part of LOVORA is built to slow down the noise and help you notice what truly aligns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full rounded-xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-tint text-light-primary">
                  <Icon name="edit_note" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">Share Who You Are</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Craft an honest profile with thoughtful prompts, hobbies, and relationship intentions instead of one-line clichés.
                </p>
              </article>

              <article className="h-full rounded-xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-tint text-light-primary">
                  <Icon name="auto_awesome" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">Meet Curated Matches</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Discover compatible people nearby based on shared interests, lifestyle rhythm, and long-term goals.
                </p>
              </article>

              <article className="h-full rounded-xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-tint text-light-primary">
                  <Icon name="forum" />
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">Start Real Conversations</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Move effortlessly from a mutual match into a calm, distraction-free messaging space built for real connection.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Discover Preview Section */}
        <section id="discover-preview" className="mx-auto max-w-6xl px-gutter-lg py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xs">
                People Worth Knowing
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                A glimpse into the thoughtful community waiting on LOVORA.
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all profiles</span>
              <Icon name="arrow_forward" className="text-title-md" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PREVIEW_PROFILES.map((person) => (
              <article
                key={person.name}
                onClick={handlePrimaryCta}
                className="group h-full rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md shadow-sm flex flex-col gap-gutter-md cursor-pointer transition-colors duration-state-change hover:border-light-primary/40"
              >
                <div className="overflow-hidden rounded-lg">
                  <SafeImage
                    src={person.photo}
                    alt={person.alt}
                    fallbackName={person.name}
                    className="w-full aspect-[3/4] object-cover rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs px-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">{person.name}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{person.meta}</p>
                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                    {person.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blush-tint px-3 py-1 font-label text-label-md text-light-on-secondary-container"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About / Testimonial Band */}
        <section id="about" className="mx-auto max-w-6xl px-gutter-lg pb-section">
          <div className="rounded-xl border border-light-outline-variant/50 bg-light-surface-container-low p-gutter-xl md:p-section text-center flex flex-col items-center gap-gutter-md">
            <Icon name="format_quote" filled className="text-headline-md text-light-primary" />
            <p className="font-headline text-headline-sm text-light-on-surface max-w-2xl text-balance">
              “It felt like the first dating space that respected my time. One thoughtful conversation led to Sunday morning coffee, and we haven’t looked back.”
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              Hannah &amp; David · Met on LOVORA in New York
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant/40 bg-light-surface-container-lowest">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-gutter-md px-gutter-lg py-gutter-lg">
          <BrandMark size="sm" onClick={() => scrollToSection('home')} />
          <p className="font-body text-body-md text-light-on-surface-variant">
            Meaningful connections, thoughtfully matched.
          </p>
          <div className="flex items-center gap-gutter-lg">
            {(['Privacy', 'Terms', 'Safety'] as const).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => onOpenLegal(topic)}
                className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
