import { useEffect, useMemo, useState } from 'react';
import { Icon, SafeImage } from '../components/Common';
import { AVAILABLE_INTERESTS } from '../data/seed';
import type { DiscoverFilters, DiscoverProfile } from '../types';

interface DiscoverScreenProps {
  profiles: DiscoverProfile[];
  initialProfileId?: string;
  filters: DiscoverFilters;
  isPaused: boolean;
  onUpdateFilters: (filters: DiscoverFilters) => void;
  onResumeDiscovery: () => void;
  onPass: (profile: DiscoverProfile) => void;
  onLike: (profile: DiscoverProfile) => void;
  onSuperLike: (profile: DiscoverProfile) => void;
  onResetDeck: () => void;
}

export function DiscoverScreen({
  profiles,
  initialProfileId,
  filters,
  isPaused,
  onUpdateFilters,
  onResumeDiscovery,
  onPass,
  onLike,
  onSuperLike,
  onResetDeck,
}: DiscoverScreenProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [actionHint, setActionHint] = useState<string | null>(null);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((p) => {
      if (p.age < filters.minAge || p.age > filters.maxAge) return false;
      if (p.distanceMiles > filters.maxDistance) return false;
      if (filters.interest !== 'All' && !p.tags.includes(filters.interest)) return false;
      return true;
    });
  }, [profiles, filters]);

  useEffect(() => {
    if (initialProfileId) {
      const idx = filteredProfiles.findIndex((p) => p.id === initialProfileId);
      if (idx >= 0) {
        setCurrentIndex(idx);
        return;
      }
    }
    setCurrentIndex(0);
  }, [initialProfileId, filteredProfiles.length]);

  const activeProfile =
    filteredProfiles.length > 0 ? filteredProfiles[currentIndex % filteredProfiles.length] : null;

  const advance = (label: string, callback: (p: DiscoverProfile) => void) => {
    if (!activeProfile) return;
    const target = activeProfile;
    setActionHint(label);
    setTimeout(() => setActionHint(null), 1500);
    callback(target);
    if (filteredProfiles.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % filteredProfiles.length);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Discover
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Curated introductions tailored to your values and interests.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFilterOpen((prev) => !prev)}
          aria-expanded={filterOpen}
          className="inline-flex w-fit items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 transition-colors duration-state-change hover:bg-light-surface-container-low cursor-pointer"
        >
          <Icon name="tune" className="text-title-md text-light-primary" />
          <span className="font-label text-label-lg text-light-on-surface whitespace-nowrap tabular-nums">
            New York · {filters.minAge}–{filters.maxAge}
          </span>
        </button>
      </div>

      {/* Expandable Filter Panel */}
      {filterOpen && (
        <section className="mb-gutter-lg rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm">
          <div className="flex items-center justify-between mb-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface">Discovery Preferences</h2>
            <button
              type="button"
              onClick={() =>
                onUpdateFilters({ minAge: 24, maxAge: 38, maxDistance: 25, interest: 'All' })
              }
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Min age</span>
              <input
                type="number"
                min={18}
                max={filters.maxAge}
                value={filters.minAge}
                onChange={(e) =>
                  onUpdateFilters({
                    ...filters,
                    minAge: Math.max(18, Math.min(filters.maxAge, Number(e.target.value) || 18)),
                  })
                }
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Max age</span>
              <input
                type="number"
                min={filters.minAge}
                max={80}
                value={filters.maxAge}
                onChange={(e) =>
                  onUpdateFilters({
                    ...filters,
                    maxAge: Math.max(filters.minAge, Math.min(80, Number(e.target.value) || 35)),
                  })
                }
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Max distance ({filters.maxDistance} mi)
              </span>
              <input
                type="range"
                min={2}
                max={30}
                value={filters.maxDistance}
                onChange={(e) =>
                  onUpdateFilters({ ...filters, maxDistance: Number(e.target.value) })
                }
                className="w-full accent-light-primary mt-2.5"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">Interest</span>
              <select
                value={filters.interest}
                onChange={(e) => onUpdateFilters({ ...filters, interest: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value="All">All interests</option>
                {AVAILABLE_INTERESTS.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
      )}

      {isPaused ? (
        <div className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-xl text-center shadow-sm flex flex-col items-center gap-gutter-md">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-tint text-light-primary">
            <Icon name="pause_circle" className="text-headline-md" />
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface">Discovery is paused</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Your profile is hidden from new introductions while you focus on existing conversations. Resume anytime.
          </p>
          <button
            type="button"
            onClick={onResumeDiscovery}
            className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Resume Discovery
          </button>
        </div>
      ) : !activeProfile ? (
        <div className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-xl text-center shadow-sm flex flex-col items-center gap-gutter-md">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-tint text-light-primary">
            <Icon name="explore" className="text-headline-md" />
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            No profiles match these filters
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Widen your age range or distance preferences to continue exploring thoughtful introductions.
          </p>
          <button
            type="button"
            onClick={() => {
              onUpdateFilters({ minAge: 24, maxAge: 38, maxDistance: 25, interest: 'All' });
              onResetDeck();
            }}
            className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Reset Discovery
          </button>
        </div>
      ) : (
        <article className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md sm:p-gutter-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            {/* Large Profile Image */}
            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-lg bg-light-surface-container">
                <SafeImage
                  src={activeProfile.photo}
                  alt={`${activeProfile.name} portrait`}
                  fallbackName={activeProfile.name}
                  className="w-full aspect-[3/4] object-cover"
                />
                {actionHint && (
                  <div className="absolute top-4 left-4 rounded-full bg-light-surface-container-lowest/95 px-4 py-1.5 font-label text-label-md text-light-primary shadow-sm">
                    {actionHint}
                  </div>
                )}
              </div>
            </div>

            {/* Profile Details */}
            <div className="md:col-span-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <div className="flex items-center gap-gutter-xs">
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        {activeProfile.name}, {activeProfile.age}
                      </h2>
                      {activeProfile.verified && (
                        <Icon
                          name="verified"
                          filled
                          className="text-title-lg text-light-primary"
                          title="Verified Profile"
                        />
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {activeProfile.location} · {activeProfile.distance}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-light-surface-container-low p-gutter-md">
                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    {activeProfile.bio}
                  </p>
                </div>

                {activeProfile.prompts?.[0] && (
                  <div className="rounded-lg border border-light-outline-variant/40 p-gutter-md">
                    <p className="font-label text-label-md text-light-on-surface-variant mb-1">
                      {activeProfile.prompts[0].question}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface">
                      {activeProfile.prompts[0].answer}
                    </p>
                  </div>
                )}

                <div>
                  <p className="font-label text-label-md text-light-on-surface-variant mb-gutter-sm">
                    Shared Interests
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    {activeProfile.tags.map((tag, idx) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3.5 py-1.5 font-label text-label-md ${
                          idx < 3
                            ? 'bg-blush-tint text-light-on-secondary-container'
                            : 'bg-light-surface-container-low text-light-on-surface-variant'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pass, Super Like, Like Action Row */}
              <footer className="pt-gutter-md border-t border-light-outline-variant/40 flex items-center justify-center sm:justify-start gap-gutter-md">
                <button
                  type="button"
                  aria-label="Pass on profile"
                  onClick={() => advance(`Passed on ${activeProfile.firstName}`, onPass)}
                  className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
                >
                  <Icon name="close" className="text-headline-sm" />
                </button>

                <button
                  type="button"
                  aria-label="Super Like profile"
                  onClick={() =>
                    advance(`Super Liked ${activeProfile.firstName}`, onSuperLike)
                  }
                  className="inline-flex h-14 px-gutter-lg items-center justify-center gap-gutter-xs rounded-full border border-light-outline-variant bg-blush-tint text-light-primary transition-colors duration-state-change hover:bg-soft-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Icon name="star" filled className="text-title-lg" />
                  <span className="font-label text-label-lg">Super Like</span>
                </button>

                <button
                  type="button"
                  aria-label="Like profile"
                  onClick={() => advance(`Liked ${activeProfile.firstName}`, onLike)}
                  className="inline-flex h-14 px-gutter-xl items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Icon name="favorite" filled className="text-title-lg" />
                  <span className="font-label text-label-lg">Like</span>
                </button>
              </footer>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
