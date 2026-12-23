import { Icon, SafeImage } from '../components/Common';
import type { DiscoverProfile } from '../types';

interface MatchesScreenProps {
  matches: DiscoverProfile[];
  conversations: Record<string, { id: string }[]>;
  onStartChat: (profileId: string) => void;
  onOpenDiscover: () => void;
}

export function MatchesScreen({
  matches,
  conversations,
  onStartChat,
  onOpenDiscover,
}: MatchesScreenProps) {
  const recentMatches = matches.filter((m) => m.isRecentMatch).slice(0, 3);
  const displayRecent = recentMatches.length > 0 ? recentMatches : matches.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl flex flex-col gap-gutter-xl">
      <div>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
          Matches
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          People who felt the same spark. Start a thoughtful conversation when you’re ready.
        </p>
      </div>

      {matches.length === 0 ? (
        <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-xl text-center shadow-sm flex flex-col items-center gap-gutter-md">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-tint text-light-primary">
            <Icon name="favorite" className="text-headline-md" />
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface">No matches yet</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Explore curated profiles in Discover to start building genuine connections.
          </p>
          <button
            type="button"
            onClick={onOpenDiscover}
            className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Open Discover
          </button>
        </section>
      ) : (
        <>
          {/* Recently Matched Section */}
          <section>
            <div className="flex items-center justify-between mb-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface">Recently Matched</h2>
              <span className="rounded-full bg-blush-tint px-3 py-1 font-label text-label-md text-light-primary tabular-nums">
                {displayRecent.length} New
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
              {displayRecent.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => onStartChat(person.id)}
                  className="h-full flex items-center gap-gutter-md rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md shadow-sm text-left transition-colors duration-state-change hover:bg-light-surface-container-low cursor-pointer"
                >
                  <SafeImage
                    src={person.photo}
                    alt={person.name}
                    fallbackName={person.name}
                    className="h-16 w-16 shrink-0 rounded-full object-cover border-2 border-soft-pink"
                  />
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {person.name}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {person.matchedLabel || 'Matched recently'}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* All Matched Profiles */}
          <section>
            <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-md">
              Your Connections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {matches.map((person) => {
                const thread = conversations[person.id] || [];
                const continueChat = Boolean(person.hasChatted || thread.length > 1 || (person.id === 'elena' && thread.length > 0));
                return (
                  <article
                    key={person.id}
                    className="h-full rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <SafeImage
                        src={person.photo}
                        alt={person.name}
                        fallbackName={person.name}
                        className="w-full aspect-[3/4] object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="font-title text-title-lg text-light-on-surface">
                          {person.name}, {person.age}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {person.shortLocation} ·{' '}
                          {person.id === 'clara' ? 'Photographer' : person.profession}
                        </p>
                      </div>
                    </div>
                    <footer className="pt-gutter-sm border-t border-light-outline-variant/40">
                      <button
                        type="button"
                        onClick={() => onStartChat(person.id)}
                        className={`w-full inline-flex items-center justify-center gap-gutter-sm rounded-full px-gutter-lg py-2.5 font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                          continueChat
                            ? 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        <Icon name="chat_bubble" className="text-title-md" />
                        <span>{continueChat ? 'Continue Chat' : 'Start Chatting'}</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
