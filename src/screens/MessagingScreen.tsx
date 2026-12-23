import { FormEvent, useEffect, useRef, useState } from 'react';
import { Icon, SafeImage } from '../components/Common';
import { REPLY_SUGGESTIONS } from '../data/seed';
import type { ChatMessage, DiscoverProfile } from '../types';

interface MessagingScreenProps {
  matches: DiscoverProfile[];
  activeThreadId: string;
  conversations: Record<string, ChatMessage[]>;
  unreadCounts: Record<string, number>;
  showOnlineStatus: boolean;
  onSelectThread: (profileId: string) => void;
  onSendMessage: (profileId: string, text: string) => void;
  onUnmatch: (profileId: string) => void;
  onBlockReport: (profile: DiscoverProfile) => void;
  onOpenDiscover: () => void;
}

export function MessagingScreen({
  matches,
  activeThreadId,
  conversations,
  unreadCounts,
  showOnlineStatus,
  onSelectThread,
  onSendMessage,
  onUnmatch,
  onBlockReport,
  onOpenDiscover,
}: MessagingScreenProps) {
  const [draft, setDraft] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const threadProfiles = matches.filter((m) =>
    ['julian', 'clara', 'elena'].includes(m.id) || (conversations[m.id]?.length || 0) > 0 || m.id === activeThreadId
  );

  const activeProfile =
    threadProfiles.find((p) => p.id === activeThreadId) || threadProfiles[0] || null;
  const activeMessages = activeProfile ? conversations[activeProfile.id] || [] : [];
  const suggestions = activeProfile ? REPLY_SUGGESTIONS[activeProfile.id] || [] : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeMessages.length, activeProfile?.id]);

  useEffect(() => {
    setMenuOpen(false);
  }, [activeThreadId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeProfile) return;
    const text = draft.trim();
    if (!text) return;
    onSendMessage(activeProfile.id, text);
    setDraft('');
  };

  if (!activeProfile) {
    return (
      <div className="mx-auto max-w-5xl rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-xl text-center shadow-sm flex flex-col items-center gap-gutter-md">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-tint text-light-primary">
          <Icon name="chat_bubble" className="text-headline-md" />
        </div>
        <h1 className="font-headline text-headline-sm text-light-on-surface">No conversations yet</h1>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          Match with someone on Discover to open a calm, distraction-free chat.
        </p>
        <button
          type="button"
          onClick={onOpenDiscover}
          className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
        >
          Open Discover
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[680px]">
      {/* Conversation List */}
      <section
        aria-label="Conversations"
        className={`md:col-span-4 border-b md:border-b-0 md:border-r border-light-outline-variant/50 flex flex-col ${
          mobileShowChat ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="p-gutter-md border-b border-light-outline-variant/40">
          <h1 className="font-headline text-headline-sm text-light-on-surface">Messages</h1>
        </div>

        <div className="flex flex-col divide-y divide-light-outline-variant/30 overflow-y-auto">
          {threadProfiles.map((person) => {
            const list = conversations[person.id] || [];
            const lastMsg = list[list.length - 1];
            const isSelected = person.id === activeProfile.id;
            const unread = unreadCounts[person.id] || 0;
            const previewText = lastMsg
              ? lastMsg.sender === 'me'
                ? `You: ${lastMsg.text}`
                : lastMsg.text
              : 'Say hello to start a conversation';

            return (
              <button
                key={person.id}
                type="button"
                onClick={() => {
                  onSelectThread(person.id);
                  setMobileShowChat(true);
                }}
                className={`flex items-center gap-gutter-md p-gutter-md text-left transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-blush-tint/60'
                    : 'hover:bg-light-surface-container-low'
                }`}
              >
                <div className="relative shrink-0">
                  <SafeImage
                    src={person.photo}
                    alt={person.name}
                    fallbackName={person.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  {person.online && showOnlineStatus && (
                    <span
                      className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-light-surface-container-lowest bg-success"
                      aria-label="Online"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {person.name}
                    </p>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                      {lastMsg?.timestamp || 'New'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">
                      {previewText}
                    </p>
                    {unread > 0 && !isSelected && (
                      <span className="font-mono text-mono-sm text-light-primary shrink-0">
                        •
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Chat Thread */}
      <section
        aria-label="Active conversation"
        className={`md:col-span-8 flex flex-col justify-between bg-light-surface-container-lowest min-h-[540px] ${
          mobileShowChat ? 'flex' : 'hidden md:flex'
        }`}
      >
        {/* Chat Header */}
        <header className="relative flex items-center justify-between border-b border-light-outline-variant/40 px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              aria-label="Back to conversations"
              onClick={() => setMobileShowChat(false)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
            >
              <Icon name="arrow_back" className="text-title-md" />
            </button>
            <div className="relative shrink-0">
              <SafeImage
                src={activeProfile.photo}
                alt={activeProfile.name}
                fallbackName={activeProfile.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              {activeProfile.online && showOnlineStatus && (
                <span
                  className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-light-surface-container-lowest bg-success"
                  aria-label="Online"
                />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-title text-title-md text-light-on-surface truncate">
                {activeProfile.name}
              </h2>
              <p
                className={`font-label text-label-md ${
                  activeProfile.online && showOnlineStatus
                    ? 'text-success'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {activeProfile.online && showOnlineStatus
                  ? 'Online now'
                  : `${activeProfile.shortLocation} · ${activeProfile.profession}`}
              </p>
            </div>
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              aria-label="Conversation options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
            >
              <Icon name="more_horiz" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-12 z-20 w-48 rounded-lg border border-light-outline-variant/60 bg-light-surface-container-lowest py-1 shadow-md">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onUnmatch(activeProfile.id);
                  }}
                  className="w-full px-4 py-2.5 text-left font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Unmatch {activeProfile.firstName}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onBlockReport(activeProfile);
                  }}
                  className="w-full px-4 py-2.5 text-left font-label text-label-md text-light-error hover:bg-light-error-container/30 cursor-pointer"
                >
                  Block &amp; Report
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Chat Messages */}
        <div className="flex-1 p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto max-h-[540px]">
          <div className="text-center">
            <span className="rounded-full bg-light-surface-container-low px-3 py-1 font-label text-label-md text-light-on-surface-variant">
              Today
            </span>
          </div>

          {activeMessages.length === 0 ? (
            <div className="my-auto text-center flex flex-col items-center gap-gutter-md py-8">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                You matched with {activeProfile.firstName}. Start with something warm and specific.
              </p>
              {suggestions.length > 0 && (
                <div className="flex flex-wrap justify-center gap-gutter-xs">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setDraft(suggestion)}
                      className="rounded-full border border-light-outline-variant bg-blush-tint/60 px-4 py-2 font-label text-label-md text-light-primary hover:bg-soft-pink cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            activeMessages.map((msg) =>
              msg.sender === 'them' ? (
                <div key={msg.id} className="flex items-end gap-gutter-sm max-w-md">
                  <SafeImage
                    src={activeProfile.photo}
                    alt={activeProfile.name}
                    fallbackName={activeProfile.name}
                    className="h-8 w-8 rounded-full object-cover shrink-0"
                  />
                  <div className="rounded-xl rounded-bl-sm bg-light-surface-container-low px-gutter-md py-3 text-light-on-surface">
                    <p className="font-body text-body-md text-pretty">{msg.text}</p>
                    <span className="mt-1 block font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="self-end flex flex-col items-end max-w-md">
                  <div className="rounded-xl rounded-br-sm bg-light-primary px-gutter-md py-3 text-light-on-primary">
                    <p className="font-body text-body-md text-pretty">{msg.text}</p>
                    <span className="mt-1 block font-mono text-mono-sm text-light-on-primary-container tabular-nums text-right">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              )
            )
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Composer */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-light-outline-variant/40 p-gutter-md flex items-center gap-gutter-sm"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a thoughtful message..."
            className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-3 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary px-gutter-lg py-3 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Send</span>
            <Icon name="send" className="text-title-md" />
          </button>
        </form>
      </section>
    </div>
  );
}
