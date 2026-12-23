import { FormEvent, useState } from 'react';
import { getShortLocation } from '../data/seed';
import type { AppSettings, UserProfile } from '../types';

interface SettingsScreenProps {
  user: UserProfile;
  settings: AppSettings;
  onSaveProfile: (name: string, location: string, shortLocation: string) => void;
  onUpdateSettings: (next: AppSettings) => void;
  onOpenBlockedModal: () => void;
  onOpenDeleteModal: () => void;
  onSignOut: () => void;
}

export function SettingsScreen({
  user,
  settings,
  onSaveProfile,
  onUpdateSettings,
  onOpenBlockedModal,
  onOpenDeleteModal,
  onSignOut,
}: SettingsScreenProps) {
  const [displayName, setDisplayName] = useState(user.name);
  const [location, setLocation] = useState(user.location);
  const [profileSaved, setProfileSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSaveProfile = () => {
    const cleanName = displayName.trim() || user.name;
    const cleanLoc = location.trim() || user.location;
    onSaveProfile(cleanName, cleanLoc, getShortLocation(cleanLoc));
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2200);
  };

  const handlePasswordUpdate = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword.trim()) {
      setPasswordFeedback({ type: 'error', text: 'Please enter your current password.' });
      return;
    }
    if (newPassword.trim().length < 8) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password must be at least 8 characters.',
      });
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setPasswordFeedback({ type: 'success', text: 'Password updated successfully.' });
    setTimeout(() => setPasswordFeedback(null), 3000);
  };

  return (
    <div className="mx-auto max-w-3xl flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Settings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage your profile details, privacy, notifications, and account security.
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="w-fit rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      {/* Edit Profile */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">Edit Profile</h2>
            {profileSaved && (
              <span className="font-label text-label-md text-success">Saved</span>
            )}
          </div>
          <button
            type="button"
            onClick={handleSaveProfile}
            className="rounded-full bg-light-primary px-gutter-md py-2 font-label text-label-md text-light-on-primary hover:bg-light-primary-container cursor-pointer whitespace-nowrap shrink-0"
          >
            Save Changes
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Display name</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Location</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* Privacy Settings */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-lg text-light-on-surface">Privacy Settings</h2>
        <div className="flex flex-col divide-y divide-light-outline-variant/40">
          <label className="py-3 flex items-center justify-between gap-gutter-md cursor-pointer">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Show online status</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Let matched connections see when you are active.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.privacy.showOnlineStatus}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  privacy: { ...settings.privacy, showOnlineStatus: e.target.checked },
                })
              }
              className="h-5 w-5 rounded border-light-outline-variant accent-light-primary focus:ring-light-primary cursor-pointer"
            />
          </label>

          <label className="py-3 flex items-center justify-between gap-gutter-md cursor-pointer">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Pause discovery</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hide your profile from new introductions while keeping current chats.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.privacy.pauseDiscovery}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  privacy: { ...settings.privacy, pauseDiscovery: e.target.checked },
                })
              }
              className="h-5 w-5 rounded border-light-outline-variant accent-light-primary focus:ring-light-primary cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-lg text-light-on-surface">Notification Preferences</h2>
        <div className="flex flex-col divide-y divide-light-outline-variant/40">
          <label className="py-3 flex items-center justify-between gap-gutter-md cursor-pointer">
            <div>
              <p className="font-title text-title-md text-light-on-surface">New matches</p>
              <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                Notify me when someone I liked likes me back.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.newMatches}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  notifications: { ...settings.notifications, newMatches: e.target.checked },
                })
              }
              className="h-5 w-5 rounded border-light-outline-variant accent-light-primary focus:ring-light-primary cursor-pointer"
            />
          </label>

          <label className="py-3 flex items-center justify-between gap-gutter-md cursor-pointer">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Direct messages</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Receive email and push alerts for new messages.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.directMessages}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  notifications: { ...settings.notifications, directMessages: e.target.checked },
                })
              }
              className="h-5 w-5 rounded border-light-outline-variant accent-light-primary focus:ring-light-primary cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* Change Password */}
      <form
        onSubmit={handlePasswordUpdate}
        className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
      >
        <h2 className="font-title text-title-lg text-light-on-surface">Change Password</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">Current password</span>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">New password</span>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
        </div>
        {passwordFeedback && (
          <p
            className={`font-label text-label-md ${
              passwordFeedback.type === 'success' ? 'text-success' : 'text-light-error'
            }`}
          >
            {passwordFeedback.text}
          </p>
        )}
        <div>
          <button
            type="submit"
            className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>

      {/* Block & Report Users */}
      <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-title-lg text-light-on-surface">Block and Report Users</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage blocked profiles ({settings.blockedUsers.length}) or submit a safety report to our moderation team.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBlockedModal}
          className="shrink-0 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg py-2.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
        >
          Manage Blocked List
        </button>
      </section>

      {/* Delete Account (Isolated Destructive Zone) */}
      <section className="rounded-xl border border-light-error/40 bg-light-error-container/30 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-title-lg text-light-on-error-container">Delete Account</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Permanently remove your profile, matches, and message history from LOVORA.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenDeleteModal}
          className="shrink-0 rounded-full bg-light-error px-gutter-lg py-2.5 font-label text-label-lg text-light-on-error hover:opacity-90 cursor-pointer"
        >
          Delete Account
        </button>
      </section>
    </div>
  );
}
