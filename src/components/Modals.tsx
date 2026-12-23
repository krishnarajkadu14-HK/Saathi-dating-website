import { FormEvent, useState } from 'react';
import { Icon, SafeImage } from './Common';
import type { BlockedUser, DiscoverProfile } from '../types';

interface ModalBackdropProps {
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
}

function ModalBackdrop({ onClose, titleId, children }: ModalBackdropProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/40 p-gutter-md backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

interface MatchModalProps {
  profile: DiscoverProfile;
  userPhoto: string;
  userName: string;
  onStartChat: () => void;
  onKeepDiscovering: () => void;
}

export function MatchModal({
  profile,
  userPhoto,
  userName,
  onStartChat,
  onKeepDiscovering,
}: MatchModalProps) {
  return (
    <ModalBackdrop onClose={onKeepDiscovering} titleId="match-modal-title">
      <div className="flex flex-col items-center text-center gap-gutter-md">
        <div className="flex items-center -space-x-4 pt-2">
          <SafeImage
            src={userPhoto}
            alt={userName}
            fallbackName={userName}
            className="h-20 w-20 rounded-full object-cover border-4 border-light-surface-container-lowest shadow-sm"
          />
          <SafeImage
            src={profile.photo}
            alt={profile.name}
            fallbackName={profile.name}
            className="h-20 w-20 rounded-full object-cover border-4 border-light-surface-container-lowest shadow-sm"
          />
        </div>
        <div>
          <h2 id="match-modal-title" className="font-headline text-headline-md text-light-on-surface">
            It’s a Match
          </h2>
          <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
            You and {profile.firstName} liked each other. Say hello when you’re ready.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row w-full gap-gutter-sm pt-2">
          <button
            type="button"
            onClick={onKeepDiscovering}
            className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-3 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            Keep Exploring
          </button>
          <button
            type="button"
            onClick={onStartChat}
            className="flex-1 rounded-full bg-light-primary py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Send a Message
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

interface BlockedModalProps {
  blockedUsers: BlockedUser[];
  initialReportName?: string;
  onUnblock: (id: string) => void;
  onAddReport: (name: string, reason: string) => void;
  onClose: () => void;
}

export function BlockedUsersModal({
  blockedUsers,
  initialReportName = '',
  onUnblock,
  onAddReport,
  onClose,
}: BlockedModalProps) {
  const [name, setName] = useState(initialReportName);
  const [reason, setReason] = useState('Unwanted messages');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddReport(name.trim(), reason);
    setName('');
  };

  return (
    <ModalBackdrop onClose={onClose} titleId="blocked-modal-title">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 id="blocked-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            Blocked &amp; Reported Users
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <Icon name="close" className="text-title-md" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm border-b border-light-outline-variant/40 pb-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">Report or block a profile</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Profile name"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <div className="flex gap-gutter-sm">
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              <option>Unwanted messages</option>
              <option>Impersonation or fake profile</option>
              <option>Inappropriate content</option>
              <option>Safety concern</option>
            </select>
            <button
              type="submit"
              className="rounded-full bg-light-primary px-gutter-md py-2 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
            >
              Block
            </button>
          </div>
        </form>

        <div className="max-h-56 overflow-y-auto flex flex-col divide-y divide-light-outline-variant/30">
          {blockedUsers.length === 0 ? (
            <p className="py-4 text-center font-body text-body-md text-light-on-surface-variant">
              You have no blocked profiles.
            </p>
          ) : (
            blockedUsers.map((entry) => (
              <div key={entry.id} className="py-3 flex items-center justify-between gap-gutter-sm">
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-on-surface truncate">{entry.name}</p>
                  <p className="font-label text-label-md text-light-on-surface-variant">
                    {entry.reason} · {entry.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onUnblock(entry.id)}
                  className="shrink-0 rounded-full border border-light-outline-variant px-3 py-1 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Unblock
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
}

interface DeleteModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({ onCancel, onConfirm }: DeleteModalProps) {
  return (
    <ModalBackdrop onClose={onCancel} titleId="delete-modal-title">
      <div className="flex flex-col gap-gutter-md">
        <h2 id="delete-modal-title" className="font-headline text-headline-sm text-light-on-surface">
          Delete Your Account?
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          This will permanently remove your profile, matches, and message history from this browser and return you to the home page.
        </p>
        <div className="flex justify-end gap-gutter-sm pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-light-error px-gutter-lg py-2.5 font-label text-label-lg text-light-on-error hover:opacity-90 cursor-pointer"
          >
            Delete Permanently
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}

interface LegalModalProps {
  topic: 'Privacy' | 'Terms' | 'Safety';
  onClose: () => void;
}

const LEGAL_COPY: Record<'Privacy' | 'Terms' | 'Safety', string> = {
  Privacy:
    'Your profile details, photos, and messages stay within your personal control. Adjust online status and discovery visibility anytime from Settings.',
  Terms:
    'LOVORA is built for respectful, intentional connections between adults aged 18 and older. Be authentic, kind, and considerate in every interaction.',
  Safety:
    'Meet in public places for first dates, tell a trusted friend your plans, and use Block & Report anytime something feels uncomfortable.',
};

export function LegalModal({ topic, onClose }: LegalModalProps) {
  return (
    <ModalBackdrop onClose={onClose} titleId="legal-modal-title">
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 id="legal-modal-title" className="font-headline text-headline-sm text-light-on-surface">
            {topic}
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <Icon name="close" className="text-title-md" />
          </button>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">{LEGAL_COPY[topic]}</p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
