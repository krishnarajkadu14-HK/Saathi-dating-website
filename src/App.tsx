import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import {
  BlockedUsersModal,
  DeleteAccountModal,
  LegalModal,
  MatchModal,
} from './components/Modals';
import { INITIAL_STATE, PROFILES } from './data/seed';
import { AuthScreen } from './screens/AuthScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { LandingScreen } from './screens/LandingScreen';
import { MatchesScreen } from './screens/MatchesScreen';
import { MessagingScreen } from './screens/MessagingScreen';
import { ProfileCreationScreen } from './screens/ProfileCreationScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import type {
  AppSettings,
  AppState,
  AuthMode,
  DiscoverFilters,
  DiscoverProfile,
  RouteView,
  UserProfile,
} from './types';

const STORAGE_KEY = 'lovora_app_state_v1';

const VALID_ROUTES: RouteView[] = [
  'landing',
  'auth',
  'profile-creation',
  'dashboard',
  'discover',
  'matches',
  'messages',
  'settings',
];

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      user: { ...INITIAL_STATE.user, ...(parsed.user || {}) },
      settings: {
        privacy: { ...INITIAL_STATE.settings.privacy, ...(parsed.settings?.privacy || {}) },
        notifications: {
          ...INITIAL_STATE.settings.notifications,
          ...(parsed.settings?.notifications || {}),
        },
        blockedUsers: parsed.settings?.blockedUsers || [],
      },
      filters: { ...INITIAL_STATE.filters, ...(parsed.filters || {}) },
    };
  } catch {
    return INITIAL_STATE;
  }
}

function getRouteFromHash(): RouteView | null {
  const clean = window.location.hash.replace(/^#/, '') as RouteView;
  return VALID_ROUTES.includes(clean) ? clean : null;
}

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [route, setRoute] = useState<RouteView>(() => {
    const hashRoute = getRouteFromHash();
    if (hashRoute) return hashRoute;
    const initial = loadInitialState();
    return initial.isAuthenticated ? 'dashboard' : 'landing';
  });

  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [discoverFocusId, setDiscoverFocusId] = useState<string | undefined>(undefined);
  const [activeThreadId, setActiveThreadId] = useState<string>('julian');

  const [matchModalProfile, setMatchModalProfile] = useState<DiscoverProfile | null>(null);
  const [blockedModalOpen, setBlockedModalOpen] = useState(false);
  const [reportInitialName, setReportInitialName] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [legalTopic, setLegalTopic] = useState<'Privacy' | 'Terms' | 'Safety' | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    window.location.hash = route;
    window.scrollTo({ top: 0 });
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getRouteFromHash();
      if (next) setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const blockedNames = useMemo(
    () => new Set(state.settings.blockedUsers.map((b) => b.name.toLowerCase())),
    [state.settings.blockedUsers]
  );

  const visibleProfiles = useMemo(
    () => PROFILES.filter((p) => !blockedNames.has(p.name.toLowerCase())),
    [blockedNames]
  );

  const matches = useMemo(
    () => visibleProfiles.filter((p) => state.matchIds.includes(p.id)),
    [visibleProfiles, state.matchIds]
  );

  const unreadTotal = useMemo(
    () =>
      Object.entries(state.unreadCounts).reduce((sum, [id, count]) => {
        if (!state.matchIds.includes(id)) return sum;
        return sum + count;
      }, 0),
    [state.unreadCounts, state.matchIds]
  );

  const navigate = (view: RouteView) => {
    setRoute(view);
  };

  const handleOpenAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    navigate('auth');
  };

  const handleLoginSuccess = (email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: { ...prev.user, email },
    }));
    navigate('dashboard');
  };

  const handleSignupSuccess = (name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: { ...prev.user, name, email },
    }));
    navigate('profile-creation');
  };

  const handleSaveProfileDraft = (updated: UserProfile) => {
    setState((prev) => ({ ...prev, user: updated }));
  };

  const handleCompleteProfile = (updated: UserProfile) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: updated,
    }));
    navigate('discover');
  };

  const handleOpenDiscover = (profileId?: string) => {
    setDiscoverFocusId(profileId);
    navigate('discover');
  };

  const handleOpenMessages = (profileId?: string) => {
    const targetId = profileId || activeThreadId || matches[0]?.id || 'julian';
    setActiveThreadId(targetId);
    setState((prev) => ({
      ...prev,
      unreadCounts: { ...prev.unreadCounts, [targetId]: 0 },
    }));
    navigate('messages');
  };

  const handlePass = (profile: DiscoverProfile) => {
    setState((prev) => ({
      ...prev,
      passedIds: prev.passedIds.includes(profile.id)
        ? prev.passedIds
        : [...prev.passedIds, profile.id],
    }));
  };

  const handleLikeAction = (profile: DiscoverProfile, isSuperLike: boolean) => {
    const alreadyMatched = state.matchIds.includes(profile.id);
    setState((prev) => {
      const nextMatches =
        profile.likesYou && !prev.matchIds.includes(profile.id)
          ? [profile.id, ...prev.matchIds]
          : prev.matchIds;
      const nextActivity = [
        {
          id: `act-${Date.now()}`,
          profileId: profile.id,
          actorName: profile.name,
          text: isSuperLike ? 'received your super like' : 'matched',
          timestamp: 'Just now',
          photo: isSuperLike ? undefined : profile.photo,
          icon: isSuperLike ? ('star' as const) : ('heart' as const),
        },
        ...prev.activity.slice(0, 5),
      ];
      return {
        ...prev,
        matchIds: nextMatches,
        likedIds: prev.likedIds.includes(profile.id)
          ? prev.likedIds
          : [...prev.likedIds, profile.id],
        superLikedIds:
          isSuperLike && !prev.superLikedIds.includes(profile.id)
            ? [...prev.superLikedIds, profile.id]
            : prev.superLikedIds,
        activity: nextActivity,
      };
    });

    if (profile.likesYou && (!alreadyMatched || isSuperLike)) {
      setMatchModalProfile(profile);
    }
  };

  const handleSendMessage = (profileId: string, text: string) => {
    const msgId = `m-${Date.now()}`;
    const timestamp = formatNowTime();
    setState((prev) => ({
      ...prev,
      conversations: {
        ...prev.conversations,
        [profileId]: [
          ...(prev.conversations[profileId] || []),
          { id: msgId, sender: 'me', text, timestamp },
        ],
      },
      unreadCounts: { ...prev.unreadCounts, [profileId]: 0 },
    }));
  };

  const handleSelectThread = (profileId: string) => {
    setActiveThreadId(profileId);
    setState((prev) => ({
      ...prev,
      unreadCounts: { ...prev.unreadCounts, [profileId]: 0 },
    }));
  };

  const handleUnmatch = (profileId: string) => {
    setState((prev) => {
      const nextMatchIds = prev.matchIds.filter((id) => id !== profileId);
      if (activeThreadId === profileId) {
        setActiveThreadId(nextMatchIds[0] || '');
      }
      return {
        ...prev,
        matchIds: nextMatchIds,
      };
    });
  };

  const handleAddBlockReport = (name: string, reason: string) => {
    const matchedProfile = PROFILES.find((p) => p.name.toLowerCase() === name.toLowerCase());
    setState((prev) => ({
      ...prev,
      matchIds: matchedProfile
        ? prev.matchIds.filter((id) => id !== matchedProfile.id)
        : prev.matchIds,
      settings: {
        ...prev.settings,
        blockedUsers: [
          {
            id: `blk-${Date.now()}`,
            name,
            reason,
            date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
          },
          ...prev.settings.blockedUsers,
        ],
      },
    }));
  };

  const handleUnblock = (id: string) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        blockedUsers: prev.settings.blockedUsers.filter((b) => b.id !== id),
      },
    }));
  };

  const handleUpdateSettings = (settings: AppSettings) => {
    setState((prev) => ({ ...prev, settings }));
  };

  const handleUpdateFilters = (filters: DiscoverFilters) => {
    setState((prev) => ({ ...prev, filters }));
  };

  const handleSaveProfileBasics = (name: string, location: string, shortLocation: string) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, name, location, shortLocation },
    }));
  };

  const handleSignOut = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    navigate('landing');
  };

  const handleDeleteAccount = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    setDeleteModalOpen(false);
    setActiveThreadId('julian');
    navigate('landing');
  };

  const renderScreen = () => {
    switch (route) {
      case 'landing':
        return (
          <LandingScreen
            isAuthenticated={state.isAuthenticated}
            onNavigateAuth={handleOpenAuth}
            onEnterApp={() => navigate('dashboard')}
            onOpenLegal={setLegalTopic}
          />
        );
      case 'auth':
        return (
          <AuthScreen
            initialMode={authMode}
            defaultEmail={state.user.email}
            onBackHome={() => navigate('landing')}
            onLoginSuccess={handleLoginSuccess}
            onSignupSuccess={handleSignupSuccess}
            onOpenLegal={setLegalTopic}
          />
        );
      case 'profile-creation':
        return (
          <ProfileCreationScreen
            user={state.user}
            onSaveDraft={handleSaveProfileDraft}
            onComplete={handleCompleteProfile}
            onCancel={() => navigate(state.isAuthenticated ? 'dashboard' : 'landing')}
          />
        );
      case 'dashboard':
        return (
          <AppShell
            activeTab="dashboard"
            user={state.user}
            unreadTotal={unreadTotal}
            onNavigate={navigate}
          >
            <DashboardScreen
              user={state.user}
              recommended={visibleProfiles}
              activity={state.activity}
              unreadTotal={unreadTotal}
              onOpenProfileEdit={() => navigate('profile-creation')}
              onOpenDiscover={handleOpenDiscover}
              onOpenMessages={handleOpenMessages}
              onOpenMatches={() => navigate('matches')}
            />
          </AppShell>
        );
      case 'discover':
        return (
          <AppShell
            activeTab="discover"
            user={state.user}
            unreadTotal={unreadTotal}
            onNavigate={navigate}
          >
            <DiscoverScreen
              profiles={visibleProfiles}
              initialProfileId={discoverFocusId}
              filters={state.filters}
              isPaused={state.settings.privacy.pauseDiscovery}
              onUpdateFilters={handleUpdateFilters}
              onResumeDiscovery={() =>
                handleUpdateSettings({
                  ...state.settings,
                  privacy: { ...state.settings.privacy, pauseDiscovery: false },
                })
              }
              onPass={handlePass}
              onLike={(p) => handleLikeAction(p, false)}
              onSuperLike={(p) => handleLikeAction(p, true)}
              onResetDeck={() => setState((prev) => ({ ...prev, passedIds: [] }))}
            />
          </AppShell>
        );
      case 'matches':
        return (
          <AppShell
            activeTab="matches"
            user={state.user}
            unreadTotal={unreadTotal}
            onNavigate={navigate}
          >
            <MatchesScreen
              matches={matches}
              conversations={state.conversations}
              onStartChat={handleOpenMessages}
              onOpenDiscover={() => navigate('discover')}
            />
          </AppShell>
        );
      case 'messages':
        return (
          <AppShell
            activeTab="messages"
            user={state.user}
            unreadTotal={unreadTotal}
            onNavigate={navigate}
            fullBleed
          >
            <MessagingScreen
              matches={matches}
              activeThreadId={activeThreadId}
              conversations={state.conversations}
              unreadCounts={state.unreadCounts}
              showOnlineStatus={state.settings.privacy.showOnlineStatus}
              onSelectThread={handleSelectThread}
              onSendMessage={handleSendMessage}
              onUnmatch={handleUnmatch}
              onBlockReport={(profile) => {
                setReportInitialName(profile.name);
                setBlockedModalOpen(true);
              }}
              onOpenDiscover={() => navigate('discover')}
            />
          </AppShell>
        );
      case 'settings':
        return (
          <AppShell
            activeTab="settings"
            user={state.user}
            unreadTotal={unreadTotal}
            onNavigate={navigate}
          >
            <SettingsScreen
              user={state.user}
              settings={state.settings}
              onSaveProfile={handleSaveProfileBasics}
              onUpdateSettings={handleUpdateSettings}
              onOpenBlockedModal={() => {
                setReportInitialName('');
                setBlockedModalOpen(true);
              }}
              onOpenDeleteModal={() => setDeleteModalOpen(true)}
              onSignOut={handleSignOut}
            />
          </AppShell>
        );
    }
  };

  return (
    <>
      {renderScreen()}

      {matchModalProfile && (
        <MatchModal
          profile={matchModalProfile}
          userPhoto={state.user.photo}
          userName={state.user.name}
          onKeepDiscovering={() => setMatchModalProfile(null)}
          onStartChat={() => {
            const id = matchModalProfile.id;
            setMatchModalProfile(null);
            handleOpenMessages(id);
          }}
        />
      )}

      {blockedModalOpen && (
        <BlockedUsersModal
          blockedUsers={state.settings.blockedUsers}
          initialReportName={reportInitialName}
          onUnblock={handleUnblock}
          onAddReport={handleAddBlockReport}
          onClose={() => setBlockedModalOpen(false)}
        />
      )}

      {deleteModalOpen && (
        <DeleteAccountModal
          onCancel={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteAccount}
        />
      )}

      {legalTopic && <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />}
    </>
  );
}
