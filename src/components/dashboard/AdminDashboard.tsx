'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Calendar,
  ChartBar,
  Check,
  CircleAlert,
  CircleCheck,
  Copy,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Menu,
  Plus,
  Search,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  INITIAL_COMMITMENTS,
  INITIAL_PARTNERS,
  INITIAL_USERS,
  type Commitment,
  type CommitmentSector,
  type CommitmentStatus,
  type ManagedUser,
  type PartnerItem,
  type UserRole,
  type UserStatus,
} from '@/data/commitments';

type NavTab =
  | 'overview'
  | 'commitments'
  | 'briefs'
  | 'partners'
  | 'users'
  | 'settings';

interface AdminUser {
  email: string;
  name: string;
  role: string;
  organization: string;
}

const STORAGE_KEY_COMMITMENTS = 'hpt_admin_commitments_v1';
const STORAGE_KEY_PARTNERS = 'hpt_admin_partners_v1';
const STORAGE_KEY_USERS = 'hpt_admin_users_v1';

const STATUS_STYLES: Record<CommitmentStatus, string> = {
  Urgent: 'bg-red-50 text-red-700 border-red-200',
  'Under Review': 'bg-amber-50 text-amber-700 border-amber-200',
  'On Track': 'bg-blue-50 text-blue-700 border-blue-200',
  Completed: 'bg-green-50 text-green-700 border-green-200',
};

const USER_STATUS_STYLES: Record<UserStatus, string> = {
  Active: 'bg-green-50 text-green-700 border-green-200',
  Invited: 'bg-amber-50 text-amber-700 border-amber-200',
  Suspended: 'bg-red-50 text-red-700 border-red-200',
};

export function AdminDashboard({ user }: { user: AdminUser }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [commitments, setCommitments] =
    useState<Commitment[]>(INITIAL_COMMITMENTS);
  const [partners, setPartners] = useState<PartnerItem[]>(INITIAL_PARTNERS);
  const [users, setUsers] = useState<ManagedUser[]>(INITIAL_USERS);
  const [hydrated, setHydrated] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CommitmentStatus>(
    'All'
  );
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All');
  const [selectedCommitment, setSelectedCommitment] =
    useState<Commitment | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newSector, setNewSector] = useState<CommitmentSector>('Healthcare');
  const [newJurisdiction, setNewJurisdiction] = useState('National');
  const [newStatus, setNewStatus] = useState<CommitmentStatus>('Under Review');
  const [newTimeline, setNewTimeline] = useState('90 days');
  const [newSummary, setNewSummary] = useState('');

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('Standard User');
  const [newUserDept, setNewUserDept] = useState('Health Policy');
  const [userFormError, setUserFormError] = useState('');
  const [isSendingInvite, setIsSendingInvite] = useState(false);
  const [inviteNotice, setInviteNotice] = useState<{
    email: string;
    emailSent: boolean;
    message: string;
    setPasswordUrl: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [publicSync, setPublicSync] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    try {
      const savedCommitments = localStorage.getItem(STORAGE_KEY_COMMITMENTS);
      if (savedCommitments) {
        const parsed = JSON.parse(savedCommitments);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCommitments(parsed);
        }
      }
      const savedPartners = localStorage.getItem(STORAGE_KEY_PARTNERS);
      if (savedPartners) {
        const parsed = JSON.parse(savedPartners);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPartners(parsed);
        }
      }
      const savedUsers = localStorage.getItem(STORAGE_KEY_USERS);
      if (savedUsers) {
        const parsed = JSON.parse(savedUsers);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const normalized: ManagedUser[] = parsed.map((u) => ({
            ...u,
            role:
              u.role === 'Superuser' || u.role === 'Administrator'
                ? 'Superuser'
                : 'Standard User',
          }));
          setUsers(normalized);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY_COMMITMENTS,
        JSON.stringify(commitments)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [commitments, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_PARTNERS, JSON.stringify(partners));
    } catch {
      // Ignore storage write errors
    }
  }, [partners, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    } catch {
      // Ignore storage write errors
    }
  }, [users, hydrated]);

  const filteredCommitments = useMemo(() => {
    return commitments.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q) ||
        item.jurisdiction.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [commitments, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const urgent = commitments.filter((c) => c.status === 'Urgent').length;
    const underReview = commitments.filter(
      (c) => c.status === 'Under Review'
    ).length;
    const completed = commitments.filter(
      (c) => c.status === 'Completed'
    ).length;
    const avgProgress = commitments.length
      ? Math.round(
          commitments.reduce((acc, c) => acc + c.progress, 0) /
            commitments.length
        )
      : 0;
    return {
      total: commitments.length,
      urgent,
      underReview,
      completed,
      avgProgress,
    };
  }, [commitments]);

  const sectorBreakdown = useMemo(() => {
    const sectors: CommitmentSector[] = [
      'Healthcare',
      'Financing',
      'Maternal & Child',
      'Immunization',
      'Supply Chain',
    ];
    return sectors.map((sector) => {
      const items = commitments.filter((c) => c.sector === sector);
      const avg = items.length
        ? Math.round(
            items.reduce((sum, item) => sum + item.progress, 0) / items.length
          )
        : 0;
      return { sector, count: items.length, avg };
    });
  }, [commitments]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/login');
      router.refresh();
    }
  };

  const handleCreateCommitment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const nextNum = String(commitments.length + 1).padStart(2, '0');
    const created: Commitment = {
      id: `cmt-${Date.now()}`,
      code: newCode.trim() || `HPT-2026-${nextNum}`,
      title: newTitle.trim(),
      sector: newSector,
      jurisdiction: newJurisdiction.trim() || 'National',
      status: newStatus,
      progress:
        newStatus === 'Completed'
          ? 100
          : newStatus === 'On Track'
            ? 70
            : newStatus === 'Under Review'
              ? 40
              : 25,
      updatedAt: 'Just now',
      timeline: newTimeline.trim() || '90 days',
      impactLevel: newStatus === 'Urgent' ? 'High' : 'Medium',
      summary:
        newSummary.trim() ||
        'Policy commitment logged by ISMPH Admin for legislative monitoring and stakeholder accountability.',
    };

    setCommitments((prev) => [created, ...prev]);
    setNewTitle('');
    setNewCode('');
    setNewSummary('');
    setIsModalOpen(false);
    setActiveTab('commitments');
  };

  const handleStatusChange = (id: string, status: CommitmentStatus) => {
    setCommitments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              progress: status === 'Completed' ? 100 : item.progress,
              updatedAt: 'Just now',
            }
          : item
      )
    );
    if (selectedCommitment?.id === id) {
      setSelectedCommitment((prev) =>
        prev
          ? {
              ...prev,
              status,
              progress: status === 'Completed' ? 100 : prev.progress,
              updatedAt: 'Just now',
            }
          : null
      );
    }
  };

  const handleDeleteCommitment = (id: string) => {
    setCommitments((prev) => prev.filter((item) => item.id !== id));
    if (selectedCommitment?.id === id) {
      setSelectedCommitment(null);
    }
  };

  const handleTogglePartner = (id: string) => {
    setPartners((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = roleFilter === 'All' || u.role === roleFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [users, roleFilter, searchQuery]);

  const userStats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.status === 'Active').length,
      invited: users.filter((u) => u.status === 'Invited').length,
      superusers: users.filter((u) => u.role === 'Superuser').length,
    };
  }, [users]);

  const sendPasswordSetLink = async (
    email: string,
    name: string,
    role: UserRole
  ) => {
    const res = await fetch('/api/users/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error || 'Failed to send password setup link.');
    }
    return data as {
      ok: boolean;
      emailSent: boolean;
      setPasswordUrl: string;
      message: string;
    };
  };

  const handleCreateUser = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = newUserEmail.trim().toLowerCase();
    if (!newUserName.trim() || !trimmedEmail) return;

    if (users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      setUserFormError('A user with this email already exists.');
      return;
    }

    setIsSendingInvite(true);
    setUserFormError('');

    try {
      const inviteResult = await sendPasswordSetLink(
        trimmedEmail,
        newUserName.trim(),
        newUserRole
      );

      const created: ManagedUser = {
        id: `usr-${Date.now()}`,
        name: newUserName.trim(),
        email: trimmedEmail,
        role: newUserRole,
        department: newUserDept.trim() || 'Health Policy',
        status: 'Invited',
        lastActive: 'Password link sent just now',
      };

      setUsers((prev) => [...prev, created]);
      setInviteNotice({
        email: trimmedEmail,
        emailSent: inviteResult.emailSent,
        message: inviteResult.message,
        setPasswordUrl: inviteResult.setPasswordUrl,
      });
      setCopiedLink(false);
      setNewUserName('');
      setNewUserEmail('');
      setNewUserRole('Standard User');
      setNewUserDept('Health Policy');
      setIsUserModalOpen(false);
    } catch (err) {
      setUserFormError(
        err instanceof Error
          ? err.message
          : 'Unable to send password setup link.'
      );
    } finally {
      setIsSendingInvite(false);
    }
  };

  const handleResendInvite = async (targetUser: ManagedUser) => {
    try {
      const inviteResult = await sendPasswordSetLink(
        targetUser.email,
        targetUser.name,
        targetUser.role
      );
      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetUser.id
            ? { ...u, lastActive: 'Password link resent just now' }
            : u
        )
      );
      setInviteNotice({
        email: targetUser.email,
        emailSent: inviteResult.emailSent,
        message: inviteResult.message,
        setPasswordUrl: inviteResult.setPasswordUrl,
      });
      setCopiedLink(false);
    } catch {
      // Ignore transient error
    }
  };

  const handleCopyInviteLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleUserRoleChange = (id: string, role: UserRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id && !u.isPrimary ? { ...u, role } : u))
    );
  };

  const handleUserStatusChange = (id: string, status: UserStatus) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id && !u.isPrimary ? { ...u, status } : u))
    );
  };

  const handleDeleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id || u.isPrimary));
  };

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

  const navItems: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] =
    [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'commitments', label: 'Commitments', icon: FileText },
      { id: 'briefs', label: 'AI Briefs', icon: Sparkles },
      { id: 'partners', label: 'Partners', icon: Building2 },
      { id: 'users', label: 'Users', icon: Users },
      { id: 'settings', label: 'Settings', icon: Settings },
    ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-black text-white fixed inset-y-0 left-0 z-30">
        <div className="flex items-center gap-2.5 px-6 h-16 border-b border-gray-800">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-black" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-base leading-tight truncate">
              OpenPolicy
            </p>
            <p className="text-[11px] text-gray-400 leading-tight">
              ISMPH Admin
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white text-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
              IA
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{isLoggingOut ? 'Signing out...' : 'Sign out'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-black text-white flex flex-col h-full z-10">
            <div className="flex items-center justify-between px-5 h-16 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-black" />
                </div>
                <span className="font-semibold text-base">OpenPolicy</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white p-1"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-white text-black'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-gray-800 space-y-3">
              <p className="text-xs text-gray-400 px-2 truncate">
                {user.email}
              </p>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-lg border-b border-gray-200 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-black rounded-md"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 capitalize truncate">
              {activeTab === 'briefs'
                ? 'AI Policy Briefs'
                : activeTab === 'users'
                  ? 'User Management'
                  : activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'users'
                    ? 'Search users...'
                    : 'Search commitments...'
                }
                className="pl-9 h-9 bg-gray-50 border-gray-200"
              />
            </div>

            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-black px-3 py-2 rounded-md transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {activeTab === 'users' ? (
              <Button
                onClick={() => {
                  setUserFormError('');
                  setIsUserModalOpen(true);
                }}
                className="bg-black text-white hover:bg-gray-800 h-9 px-3.5 gap-1.5"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Add User</span>
                <span className="sm:hidden">Add</span>
              </Button>
            ) : (
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-black text-white hover:bg-gray-800 h-9 px-3.5 gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Commitment</span>
                <span className="sm:hidden">New</span>
              </Button>
            )}
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Welcome back, {user.name}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Monitoring health policy commitments, public records, and
                    partner accountability for {user.organization}.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full self-start sm:self-auto">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                  Signed in as {user.email}
                </span>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Tracked Commitments
                    </span>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-3">
                    {stats.total}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Active on public record
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Urgent Attention
                    </span>
                    <CircleAlert className="w-5 h-5 text-red-600" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-3">
                    {stats.urgent}
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Immediate follow-up required
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Average Progress
                    </span>
                    <TrendingUp className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-3">
                    {stats.avgProgress}%
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Across all health sectors
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Active Partners
                    </span>
                    <ChartBar className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-3">
                    {partners.filter((p) => p.active).length}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Of {partners.length} registered organizations
                  </p>
                </div>
              </div>

              {/* Two-column Overview Grid */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Recent Commitments */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        Recent Commitments
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Latest policy updates requiring review
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('commitments')}
                      className="text-xs font-medium text-black hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {commitments.slice(0, 5).map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedCommitment(item);
                          setActiveTab('commitments');
                        }}
                        className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          {item.status === 'Urgent' ? (
                            <CircleAlert className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                          ) : item.status === 'Completed' ? (
                            <CircleCheck className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <FileText className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {item.code} — {item.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {item.sector} · {item.jurisdiction} · Updated{' '}
                              {item.updatedAt}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border flex-shrink-0 ${STATUS_STYLES[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* At A Glance Sector Progress */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-gray-900">
                      At A Glance
                    </h3>
                    <span className="text-xs text-gray-500">By sector</span>
                  </div>
                  <div className="space-y-4">
                    {sectorBreakdown.map((row) => (
                      <div key={row.sector} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-700 font-medium">
                            {row.sector}
                          </span>
                          <span className="text-gray-900 font-semibold">
                            {row.avg}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-black rounded-full h-2 transition-all duration-300"
                            style={{ width: `${row.avg}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          AI Briefs Ready
                        </p>
                        <p className="text-xs text-gray-600 mt-0.5">
                          {commitments.length} commitments analyzed with impact
                          timelines.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* COMMITMENTS TAB */}
          {activeTab === 'commitments' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      'All',
                      'Urgent',
                      'Under Review',
                      'On Track',
                      'Completed',
                    ] as const
                  ).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        statusFilter === status
                          ? 'bg-black text-white'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500">
                  Showing {filteredCommitments.length} of {commitments.length}{' '}
                  commitments
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/70 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <th className="py-3.5 px-6">Commitment</th>
                        <th className="py-3.5 px-4">Sector</th>
                        <th className="py-3.5 px-4">Jurisdiction</th>
                        <th className="py-3.5 px-4">Progress</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {filteredCommitments.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-gray-50/80 transition-colors"
                        >
                          <td className="py-4 px-6">
                            <button
                              onClick={() => setSelectedCommitment(item)}
                              className="text-left group"
                            >
                              <p className="font-medium text-gray-900 group-hover:underline">
                                {item.title}
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5">
                                {item.code} · Updated {item.updatedAt}
                              </p>
                            </button>
                          </td>
                          <td className="py-4 px-4 text-gray-700 whitespace-nowrap">
                            {item.sector}
                          </td>
                          <td className="py-4 px-4 text-gray-600 whitespace-nowrap">
                            {item.jurisdiction}
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2 w-28">
                              <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-black rounded-full h-1.5"
                                  style={{ width: `${item.progress}%` }}
                                />
                              </div>
                              <span className="text-xs font-medium text-gray-700">
                                {item.progress}%
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                handleStatusChange(
                                  item.id,
                                  e.target.value as CommitmentStatus
                                )
                              }
                              className={`text-xs font-medium px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${STATUS_STYLES[item.status]}`}
                            >
                              <option value="Urgent">Urgent</option>
                              <option value="Under Review">Under Review</option>
                              <option value="On Track">On Track</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            <button
                              onClick={() => handleDeleteCommitment(item.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 rounded-md transition-colors"
                              aria-label={`Delete ${item.title}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredCommitments.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-12 text-center text-sm text-gray-500"
                          >
                            No commitments match your current filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {selectedCommitment && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-gray-500">
                        {selectedCommitment.code} · {selectedCommitment.sector}{' '}
                        · {selectedCommitment.jurisdiction}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mt-1">
                        {selectedCommitment.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedCommitment(null)}
                      className="text-gray-400 hover:text-black p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedCommitment.summary}
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Impact Level</p>
                      <p className="text-sm font-semibold text-gray-900 mt-0.5">
                        {selectedCommitment.impactLevel}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Timeline</p>
                      <p className="text-sm font-semibold text-gray-900 mt-0.5">
                        {selectedCommitment.timeline}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Completion</p>
                      <p className="text-sm font-semibold text-gray-900 mt-0.5">
                        {selectedCommitment.progress}%
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* AI BRIEFS TAB */}
          {activeTab === 'briefs' && (
            <div className="grid md:grid-cols-2 gap-6">
              {commitments.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-black" />
                      <span className="text-xs font-semibold text-gray-900">
                        {item.code}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${STATUS_STYLES[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <div className="bg-blue-50/70 rounded-lg p-4 border border-blue-100">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Impact Level</p>
                      <p className="text-base font-bold text-gray-900 mt-0.5">
                        {item.impactLevel}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500">Timeline</p>
                      <p className="text-base font-bold text-gray-900 mt-0.5">
                        {item.timeline}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PARTNERS TAB */}
          {activeTab === 'partners' && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-base font-semibold text-gray-900">
                  Partner Organizations
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Manage visibility and tracking coverage for organizations
                  featured on the public site.
                </p>
              </div>
              <div className="divide-y divide-gray-100">
                {partners.map((partner) => (
                  <div
                    key={partner.id}
                    className="px-6 py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {partner.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {partner.focus} · {partner.commitmentsTracked}{' '}
                        commitments tracked
                      </p>
                    </div>
                    <button
                      onClick={() => handleTogglePartner(partner.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        partner.active
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {partner.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              {inviteNotice && (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {inviteNotice.emailSent
                            ? `Password setup email sent to ${inviteNotice.email}`
                            : `Password setup link ready for ${inviteNotice.email}`}
                        </p>
                        <p className="text-xs text-gray-600">
                          {inviteNotice.message}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setInviteNotice(null)}
                      className="text-gray-400 hover:text-black p-1"
                      aria-label="Dismiss notice"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pl-11">
                    <Input
                      value={inviteNotice.setPasswordUrl}
                      readOnly
                      className="h-9 text-xs bg-gray-50 font-mono"
                    />
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleCopyInviteLink(inviteNotice.setPasswordUrl)
                        }
                        className="gap-1.5"
                      >
                        {copiedLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Link</span>
                          </>
                        )}
                      </Button>
                      <Button
                        asChild
                        size="sm"
                        className="bg-black text-white hover:bg-gray-800 gap-1.5"
                      >
                        <a
                          href={inviteNotice.setPasswordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">
                    Total Users
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {userStats.total}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">Active</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {userStats.active}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">
                    Pending Invites
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {userStats.invited}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <p className="text-xs font-medium text-gray-500">
                    Superusers
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {userStats.superusers}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(['All', 'Superuser', 'Standard User'] as const).map(
                    (role) => (
                      <button
                        key={role}
                        onClick={() => setRoleFilter(role)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          roleFilter === role
                            ? 'bg-black text-white'
                            : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {role}
                      </button>
                    )
                  )}
                </div>
                <p className="text-xs text-gray-500">
                  Showing {filteredUsers.length} of {users.length} users
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50/70 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <th className="py-3.5 px-6">User</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Department</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4">Last Active</th>
                        <th className="py-3.5 px-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                      {filteredUsers.map((u) => (
                        <tr
                          key={u.id}
                          className="hover:bg-gray-50/80 transition-colors"
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                                {getInitials(u.name)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-gray-900 truncate">
                                    {u.name}
                                  </p>
                                  {u.isPrimary && (
                                    <span className="text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200">
                                      Primary
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500 truncate">
                                  {u.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            {u.isPrimary ? (
                              <span className="text-xs font-medium text-gray-900">
                                {u.role}
                              </span>
                            ) : (
                              <select
                                value={u.role}
                                onChange={(e) =>
                                  handleUserRoleChange(
                                    u.id,
                                    e.target.value as UserRole
                                  )
                                }
                                className="text-xs font-medium px-2.5 py-1.5 rounded-md border border-gray-200 bg-white text-gray-800 cursor-pointer focus:outline-none focus:border-black"
                              >
                                <option value="Superuser">Superuser</option>
                                <option value="Standard User">
                                  Standard User
                                </option>
                              </select>
                            )}
                          </td>
                          <td className="py-4 px-4 text-gray-600 whitespace-nowrap">
                            {u.department}
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            {u.isPrimary ? (
                              <span
                                className={`text-xs font-medium px-2.5 py-1 rounded-full border ${USER_STATUS_STYLES[u.status]}`}
                              >
                                {u.status}
                              </span>
                            ) : (
                              <select
                                value={u.status}
                                onChange={(e) =>
                                  handleUserStatusChange(
                                    u.id,
                                    e.target.value as UserStatus
                                  )
                                }
                                className={`text-xs font-medium px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${USER_STATUS_STYLES[u.status]}`}
                              >
                                <option value="Active">Active</option>
                                <option value="Invited">Invited</option>
                                <option value="Suspended">Suspended</option>
                              </select>
                            )}
                          </td>
                          <td className="py-4 px-4 text-xs text-gray-500 whitespace-nowrap">
                            {u.lastActive}
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            {u.isPrimary ? (
                              <span className="text-xs text-gray-400">
                                Protected
                              </span>
                            ) : (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  onClick={() => handleResendInvite(u)}
                                  className="p-1.5 text-gray-400 hover:text-black rounded-md transition-colors"
                                  title="Send password setup link"
                                  aria-label={`Send password setup link to ${u.name}`}
                                >
                                  <Mail className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(u.id)}
                                  className="p-1.5 text-gray-400 hover:text-red-600 rounded-md transition-colors"
                                  title="Remove user"
                                  aria-label={`Remove ${u.name}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                      {filteredUsers.length === 0 && (
                        <tr>
                          <td
                            colSpan={6}
                            className="py-12 text-center text-sm text-gray-500"
                          >
                            No users match your current filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
                <h3 className="text-base font-semibold text-gray-900">
                  Administrator Account
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input value={user.email} readOnly className="bg-gray-50" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Organization</Label>
                    <Input
                      value={user.organization}
                      readOnly
                      className="bg-gray-50"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
                <h3 className="text-base font-semibold text-gray-900">
                  Monitoring & Alerts
                </h3>
                {[
                  {
                    label: 'Instant email alerts on urgent commitments',
                    value: emailAlerts,
                    toggle: () => setEmailAlerts((v) => !v),
                  },
                  {
                    label: 'Weekly ISMPH policy accountability digest',
                    value: weeklyDigest,
                    toggle: () => setWeeklyDigest((v) => !v),
                  },
                  {
                    label: 'Publish verified updates to public tracker',
                    value: publicSync,
                    toggle: () => setPublicSync((v) => !v),
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="text-sm text-gray-700">{pref.label}</span>
                    <button
                      onClick={pref.toggle}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        pref.value ? 'bg-black' : 'bg-gray-200'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          pref.value ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add User Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Add Staff User
              </h3>
              <button
                onClick={() => setIsUserModalOpen(false)}
                className="text-gray-400 hover:text-black p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4">
              {userFormError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                  {userFormError}
                </div>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="usr-name">Full Name</Label>
                <Input
                  id="usr-name"
                  placeholder="e.g. Dr. Ngozi Okafor"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="usr-email">Work Email</Label>
                <Input
                  id="usr-email"
                  type="email"
                  placeholder="name@ismph.org"
                  value={newUserEmail}
                  onChange={(e) => {
                    setNewUserEmail(e.target.value);
                    setUserFormError('');
                  }}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="usr-role">User Category</Label>
                  <select
                    id="usr-role"
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Superuser">Superuser</option>
                    <option value="Standard User">Standard User</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="usr-dept">Department</Label>
                  <Input
                    id="usr-dept"
                    placeholder="e.g. Health Financing"
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                  />
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-600 flex items-start gap-2">
                <Mail className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                <span>
                  Adding a new user will automatically send a password setup
                  link to their email address so they can choose their password.
                </span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsUserModalOpen(false)}
                  disabled={isSendingInvite}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSendingInvite}
                  className="bg-black text-white hover:bg-gray-800 gap-2"
                >
                  {isSendingInvite ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending link...</span>
                    </>
                  ) : (
                    <span>Send Password Link</span>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Commitment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                New Health Commitment
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-black p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCommitment} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cmt-title">Commitment Title</Label>
                <Input
                  id="cmt-title"
                  placeholder="e.g. State Primary Health Fund Expansion"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="cmt-code">Reference Code</Label>
                  <Input
                    id="cmt-code"
                    placeholder="HPT-2026-08"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cmt-sector">Sector</Label>
                  <select
                    id="cmt-sector"
                    value={newSector}
                    onChange={(e) =>
                      setNewSector(e.target.value as CommitmentSector)
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Healthcare">Healthcare</option>
                    <option value="Financing">Financing</option>
                    <option value="Maternal & Child">Maternal & Child</option>
                    <option value="Immunization">Immunization</option>
                    <option value="Supply Chain">Supply Chain</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="cmt-jurisdiction">Jurisdiction</Label>
                  <Input
                    id="cmt-jurisdiction"
                    value={newJurisdiction}
                    onChange={(e) => setNewJurisdiction(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cmt-status">Status</Label>
                  <select
                    id="cmt-status"
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(e.target.value as CommitmentStatus)
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="Under Review">Under Review</option>
                    <option value="On Track">On Track</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cmt-timeline">Timeline</Label>
                <Input
                  id="cmt-timeline"
                  value={newTimeline}
                  onChange={(e) => setNewTimeline(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cmt-summary">Summary</Label>
                <textarea
                  id="cmt-summary"
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Brief summary of policy scope and expected impact..."
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Save Commitment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
