import { Icon, SafeImage } from '../components/Common';
import { computeProfileCompletion } from '../data/seed';
import type { ActivityItem, DiscoverProfile, UserProfile } from '../types';

interface DashboardScreenProps {
  user: UserProfile;
  recommended: DiscoverProfile[];
  activity: ActivityItem[];
  unreadTotal: number;
  onOpenProfileEdit: () => void;
  onOpenDiscover: (profileId?: string) => void;
  onOpenMessages: (profileId?: string) => void;
  onOpenMatches: () => void;
}

export function DashboardScreen({
  user,
  recommended,
  activity,
  unreadTotal,
  onOpenProfileEdit,
  onOpenDiscover,
  onOpenMessages,
  onOpenMatches,
}: DashboardScreenProps) {
  const firstName = user.name.trim().split(/\s+/)[0] || 'Maya';
  const completion = computeProfileCompletion(user);

  const handleActivityClick = (item: ActivityItem) => {
    if (item.icon === 'message' && item.profileId) {
      onOpenMessages(item.profileId);
    } else if (item.icon === 'heart') {
      onOpenMatches();
    } else {
      onOpenDiscover(item.profileId);
    }
  };

  return (
    <div className="mx-auto max-w-5xl flex flex-col gap-gutter-xl">
      {/* Welcome & Profile Completion */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
        <div className="md:col-span-7 flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={onOpenProfileEdit}
            aria-label="Edit your profile"
            className="shrink-0 rounded-full overflow-hidden border-2 border-soft-pink cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <SafeImage
              src={user.photo}
              alt={user.name}
              fallbackName={user.name}
              className="h-20 w-20 object-cover"
            />
          </button>
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Good morning, {firstName}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              You have {recommended.length} new curated introductions and{' '}
              {unreadTotal === 1 ? '1 unread message' : `${unreadTotal} unread messages`}.
            </p>
          </div>
        </div>

        <div className="md:col-span-5 rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-light-on-surface">Profile Completion</span>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {completion}% Complete
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-light-surface-container-highest">
            <div
              className="h-full rounded-full bg-light-primary transition-all duration-300"
              style={{ width: `${completion}%` }}
            />
          </div>
          <button
            type="button"
            onClick={onOpenProfileEdit}
            className="w-fit font-label text-label-md text-light-primary hover:underline text-left cursor-pointer"
          >
            {completion < 100
              ? 'Add 1 more personality prompt to reach 100%'
              : 'Your profile is complete — edit anytime'}
          </button>
        </div>
      </section>

      {/* Recommended Profiles */}
      <section>
        <div className="flex items-center justify-between mb-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Recommended for You</h2>
          <button
            type="button"
            onClick={() => onOpenDiscover()}
            className="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
          >
            Open Discover
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {recommended.slice(0, 3).map((person) => (
            <article
              key={person.id}
              className="h-full rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <SafeImage
                  src={person.photo}
                  alt={person.name}
                  fallbackName={person.name}
                  className="w-full aspect-[3/4] object-cover rounded-lg"
                />
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {person.name}, {person.age}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {person.shortLocation} · {person.sharedCount} shared interests
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenDiscover(person.id)}
                className="inline-flex items-center justify-center rounded-full bg-blush-tint py-2.5 font-label text-label-lg text-light-primary transition-colors duration-state-change hover:bg-soft-pink cursor-pointer"
              >
                View Profile
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm">
        <h2 className="font-headline text-headline-sm text-light-on-surface mb-gutter-md">
          Recent Activity
        </h2>
        <div className="flex flex-col divide-y divide-light-outline-variant/40">
          {activity.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleActivityClick(item)}
              className="py-3 flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low/50 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                {item.photo ? (
                  <SafeImage
                    src={item.photo}
                    alt={item.actorName}
                    fallbackName={item.actorName}
                    className="h-10 w-10 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush-tint text-light-primary shrink-0">
                    <Icon name={item.icon === 'heart' ? 'favorite' : 'star'} filled className="text-title-md" />
                  </div>
                )}
                <p className="font-body text-body-md text-light-on-surface truncate">
                  {item.icon === 'heart' ? (
                    <>
                      You and <span className="font-semibold">{item.actorName}</span> {item.text}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold">{item.actorName}</span> {item.text}
                    </>
                  )}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                {item.timestamp}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
