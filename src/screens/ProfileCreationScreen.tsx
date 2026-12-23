import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { BrandMark, Icon, SafeImage } from '../components/Common';
import { AVAILABLE_INTERESTS, getShortLocation } from '../data/seed';
import type { UserProfile } from '../types';

interface ProfileCreationScreenProps {
  user: UserProfile;
  onSaveDraft: (updated: UserProfile) => void;
  onComplete: (updated: UserProfile) => void;
  onCancel: () => void;
}

export function ProfileCreationScreen({
  user,
  onSaveDraft,
  onComplete,
  onCancel,
}: ProfileCreationScreenProps) {
  const [form, setForm] = useState<UserProfile>(user);
  const [step, setStep] = useState<1 | 2>(1);
  const [photoError, setPhotoError] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleInterest = (interest: string) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter((item) => item !== interest) };
      }
      if (prev.interests.length >= 6) {
        return prev;
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setPhotoError('Please choose an image smaller than 10 MB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, photo: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const buildUpdated = (): UserProfile => ({
    ...form,
    name: form.name.trim() || 'Maya Lin',
    shortLocation: getShortLocation(form.location.trim() || 'Brooklyn, New York'),
  });

  const handleSaveDraft = () => {
    onSaveDraft(buildUpdated());
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onComplete(buildUpdated());
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Focused Onboarding Header */}
      <header className="border-b border-light-outline-variant/40 bg-light-surface-container-lowest sticky top-0 z-20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-gutter-lg py-gutter-md">
          <BrandMark onClick={onCancel} />
          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              Step {step} of 2
            </span>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-light-surface-container">
              <div
                className={`h-full rounded-full bg-light-primary transition-all duration-300 ${
                  step === 1 ? 'w-1/2' : 'w-full'
                }`}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Form Container */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <div className="mb-gutter-xl flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-gutter-xs">
              Tell Us About Yourself
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              A thoughtful profile helps us introduce you to people who truly share your rhythm.
            </p>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`rounded-full px-3.5 py-1.5 font-label text-label-md transition-colors cursor-pointer ${
                step === 1
                  ? 'bg-blush-tint text-light-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              1. Basics
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className={`rounded-full px-3.5 py-1.5 font-label text-label-md transition-colors cursor-pointer ${
                step === 2
                  ? 'bg-blush-tint text-light-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              2. Preferences
            </button>
          </div>
        </div>

        <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit}>
          {/* Profile Photo Card */}
          <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm">
            <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-md">Profile Photo</h2>
            <div className="flex flex-col sm:flex-row items-center gap-gutter-lg">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <button
                type="button"
                aria-label="Upload profile photo"
                onClick={triggerUpload}
                className="relative inline-flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-2 border-light-outline-variant bg-light-surface-container-low overflow-hidden transition-colors duration-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
              >
                <SafeImage
                  src={form.photo}
                  alt={`${form.name} profile preview`}
                  fallbackName={form.name}
                  className="h-full w-full object-cover"
                />
                <span
                  className="absolute bottom-1 right-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-sm"
                  aria-hidden="true"
                >
                  <Icon name="photo_camera" className="text-label-md" />
                </span>
              </button>
              <div className="flex flex-col gap-gutter-xs text-center sm:text-left">
                <p className="font-title text-title-md text-light-on-surface">Upload a clear, warm portrait</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Natural lighting works best. Accepted formats: JPG or PNG up to 10 MB.
                </p>
                {photoError && <p className="font-label text-label-md text-light-error">{photoError}</p>}
                <div className="pt-gutter-xs">
                  <button
                    type="button"
                    onClick={triggerUpload}
                    className="inline-flex items-center gap-gutter-xs rounded-full border border-light-outline-variant px-gutter-md py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <Icon name="upload" className="text-title-md" />
                    <span>Choose Photo</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Basic Details */}
          <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm">
            <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-md">The Basics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Full name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Age</span>
                <input
                  type="number"
                  value={form.age}
                  min={18}
                  max={99}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) || 27 })}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Gender</span>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option>Woman</option>
                  <option>Man</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Location</span>
                <div className="relative flex items-center">
                  <Icon
                    name="location_on"
                    className="absolute left-3.5 text-light-on-surface-variant text-title-md pointer-events-none"
                  />
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Profession</span>
                <input
                  type="text"
                  value={form.profession}
                  onChange={(e) => setForm({ ...form, profession: e.target.value })}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Education</span>
                <input
                  type="text"
                  value={form.education}
                  onChange={(e) => setForm({ ...form, education: e.target.value })}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Short personal bio</span>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </section>

          {/* Interests & Relationship Preferences */}
          <section
            onFocusCapture={() => setStep(2)}
            className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
                <h2 className="font-title text-title-lg text-light-on-surface">Interests &amp; Hobbies</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {form.interests.length} / 6 selected
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-md">
                Select up to 6 topics that spark real conversation.
              </p>
              <div className="flex flex-wrap gap-gutter-sm">
                {AVAILABLE_INTERESTS.slice(0, 7).map((interest) => {
                  const active = form.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStep(2);
                        toggleInterest(interest);
                      }}
                      className={`inline-flex items-center rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'border border-light-primary bg-soft-pink text-light-primary'
                          : 'border border-transparent bg-blush-tint text-light-on-secondary-container hover:bg-soft-pink'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
                {AVAILABLE_INTERESTS.slice(7).map((interest) => {
                  const active = form.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setStep(2);
                        toggleInterest(interest);
                      }}
                      className={`inline-flex items-center rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'border border-light-primary bg-soft-pink text-light-primary'
                          : 'border border-transparent bg-light-surface-container-low text-light-on-surface-variant hover:bg-blush-tint hover:text-light-on-secondary-container'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-light-outline-variant/40 pt-gutter-lg">
              <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-md">
                Relationship Preferences
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Looking for</span>
                  <select
                    value={form.lookingFor}
                    onChange={(e) => setForm({ ...form, lookingFor: e.target.value })}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option>Long-term relationship</option>
                    <option>Life partner / Marriage</option>
                    <option>Meaningful dating, open to where it leads</option>
                  </select>
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Interested in meeting</span>
                  <select
                    value={form.interestedIn}
                    onChange={(e) => setForm({ ...form, interestedIn: e.target.value })}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    <option>Men</option>
                    <option>Women</option>
                    <option>Everyone</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          {/* Personality Questions */}
          <section className="rounded-xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">Personality Prompts</h2>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                What does a great Sunday morning look like to you?
              </span>
              <input
                type="text"
                value={form.sundayPrompt}
                onChange={(e) => setForm({ ...form, sundayPrompt: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                One quality you value most in a partner
              </span>
              <input
                type="text"
                value={form.partnerQualityPrompt}
                onChange={(e) => setForm({ ...form, partnerQualityPrompt: e.target.value })}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
          </section>

          {/* Submit Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-md pt-gutter-sm">
            <div className="flex items-center gap-gutter-md w-full sm:w-auto">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="w-full sm:w-auto rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-xl py-3.5 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                Save Draft
              </button>
              {draftSaved && (
                <span className="font-label text-label-md text-success">Draft saved</span>
              )}
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-3.5 text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container cursor-pointer"
            >
              <span>Complete Profile &amp; Discover</span>
              <Icon name="arrow_forward" className="text-title-md" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
