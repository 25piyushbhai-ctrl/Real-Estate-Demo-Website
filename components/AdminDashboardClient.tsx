'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Building2,
  Check,
  Inbox,
  Lock,
  LogOut,
  Plus,
  Settings,
  Star,
  Trash2,
} from 'lucide-react';
import { useSite } from './SiteContext';
import { AVAILABLE_IMAGES } from '@/lib/seed-data';
import { formatIndianCurrency } from '@/lib/property-utils';
import type {
  BrandConfig,
  Enquiry,
  EnquiryStatus,
  FurnishingStatus,
  InsightArticle,
  Property,
  PropertyAvailability,
  PropertyCategory,
  PropertyPurpose,
  PropertyStatus,
} from '@/lib/types';

type AdminTab = 'properties' | 'enquiries' | 'insights' | 'settings';

export default function AdminDashboardClient() {
  const { updateBrandConfigState } = useSite();
  const [authMode, setAuthMode] = useState<'loading' | 'env' | 'claimed' | 'unclaimed'>(
    'loading'
  );
  // Bearer token kept strictly in React memory — never persisted in localStorage/sessionStorage
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('properties');
  const [properties, setProperties] = useState<Property[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [insights, setInsights] = useState<InsightArticle[]>([]);
  const [config, setConfig] = useState<BrandConfig | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Add Property Form State
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [newProp, setNewProp] = useState({
    title: '',
    referenceId: '',
    purpose: 'Buy' as PropertyPurpose,
    category: 'Luxury Apartments' as PropertyCategory,
    locality: 'Vaishali Nagar',
    price: '',
    bedrooms: '3',
    bathrooms: '3',
    carpetAreaSqFt: '1850',
    builtUpAreaSqFt: '2300',
    furnishing: 'Semi-Furnished' as FurnishingStatus,
    availability: 'Ready to Move' as PropertyAvailability,
    featured: true,
    isSample: false,
    summary: '',
    description: '',
    selectedImages: ['/images/luxury-apartment-jaipur.jpg'] as string[],
  });

  // Add Insight Form State
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Market Insights',
    excerpt: '',
    bodyText: '',
    coverImage: '/images/jaipur-residential-enclave.jpg',
  });

  useEffect(() => {
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data: { mode?: 'env' | 'claimed' | 'unclaimed' }) => {
        setAuthMode(data.mode ?? 'unclaimed');
      })
      .catch(() => setAuthMode('unclaimed'));
  }, []);

  const loadDashboardData = useCallback(async (authToken: string) => {
    const headers = { Authorization: `Bearer ${authToken}` };
    const [propRes, enqRes, insRes, cfgRes] = await Promise.all([
      fetch('/api/properties'),
      fetch('/api/enquiries', { headers }),
      fetch('/api/insights'),
      fetch('/api/config'),
    ]);

    if (propRes.ok) {
      const d = (await propRes.json()) as { properties: Property[] };
      setProperties(d.properties);
    }
    if (enqRes.ok) {
      const d = (await enqRes.json()) as {
        enquiries: Enquiry[];
        subscribersCount: number;
      };
      setEnquiries(d.enquiries);
      setSubscribersCount(d.subscribersCount ?? 0);
    }
    if (insRes.ok) {
      const d = (await insRes.json()) as { insights: InsightArticle[] };
      setInsights(d.insights);
    }
    if (cfgRes.ok) {
      const d = (await cfgRes.json()) as { config: BrandConfig };
      setConfig(d.config);
    }
  }, []);

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');

    if (authMode === 'unclaimed') {
      if (password.length < 8) {
        setAuthError('Please choose a password of at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: authMode === 'unclaimed' ? 'claim' : 'login',
          password,
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        mode?: 'env' | 'claimed';
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error ?? 'Authentication failed.');
        return;
      }
      setToken(data.token);
      if (data.mode) setAuthMode(data.mode);
      setPassword('');
      setConfirmPassword('');
      await loadDashboardData(data.token);
    } catch {
      setAuthError('Unable to reach authentication service.');
    } finally {
      setAuthLoading(false);
    }
  }

  function flashMessage(msg: string) {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3500);
  }

  async function handleCreateProperty(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/properties', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: newProp.title,
        referenceId: newProp.referenceId || undefined,
        purpose: newProp.purpose,
        category: newProp.category,
        locality: newProp.locality,
        price: Number(newProp.price) || 0,
        bedrooms: Number(newProp.bedrooms) || 0,
        bathrooms: Number(newProp.bathrooms) || 0,
        carpetAreaSqFt: Number(newProp.carpetAreaSqFt) || 0,
        builtUpAreaSqFt: Number(newProp.builtUpAreaSqFt) || 0,
        furnishing: newProp.furnishing,
        availability: newProp.availability,
        featured: newProp.featured,
        isSample: newProp.isSample,
        summary: newProp.summary,
        description: newProp.description,
        images: newProp.selectedImages,
      }),
    });

    if (res.ok) {
      const d = (await res.json()) as { property: Property };
      setProperties((prev) => [d.property, ...prev]);
      setShowAddProperty(false);
      setNewProp((p) => ({ ...p, title: '', referenceId: '', price: '', summary: '', description: '' }));
      flashMessage(`Added "${d.property.title}" to listings.`);
    } else {
      flashMessage('Please provide a valid title and locality.');
    }
  }

  async function handleToggleFeatured(prop: Property) {
    if (!token) return;
    const res = await fetch(`/api/properties/${prop.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ featured: !prop.featured }),
    });
    if (res.ok) {
      const d = (await res.json()) as { property: Property };
      setProperties((prev) => prev.map((p) => (p.id === prop.id ? d.property : p)));
      flashMessage(`Updated featured flag for "${prop.title}".`);
    }
  }

  async function handleUpdatePropertyStatus(prop: Property, status: PropertyStatus) {
    if (!token) return;
    const res = await fetch(`/api/properties/${prop.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const d = (await res.json()) as { property: Property };
      setProperties((prev) => prev.map((p) => (p.id === prop.id ? d.property : p)));
      flashMessage(`Status updated to ${status}.`);
    }
  }

  async function handleDeleteProperty(prop: Property) {
    if (!token) return;
    const res = await fetch(`/api/properties/${prop.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setProperties((prev) => prev.filter((p) => p.id !== prop.id));
      flashMessage(`Removed "${prop.title}".`);
    }
  }

  async function handleUpdateEnquiryStatus(id: string, status: EnquiryStatus) {
    if (!token) return;
    const res = await fetch('/api/enquiries', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      flashMessage(`Enquiry marked as ${status}.`);
    }
  }

  async function handlePublishArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/insights', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newArticle),
    });
    if (res.ok) {
      const d = (await res.json()) as { article: InsightArticle };
      setInsights((prev) => [d.article, ...prev]);
      setNewArticle({
        title: '',
        category: 'Market Insights',
        excerpt: '',
        bodyText: '',
        coverImage: '/images/jaipur-residential-enclave.jpg',
      });
      flashMessage(`Published "${d.article.title}".`);
    } else {
      flashMessage('Please fill in title, excerpt, and article content.');
    }
  }

  async function handleDeleteArticle(id: string) {
    if (!token) return;
    const res = await fetch(`/api/insights?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setInsights((prev) => prev.filter((a) => a.id !== id));
      flashMessage('Insight article deleted.');
    }
  }

  async function handleSaveConfig(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !config) return;
    const res = await fetch('/api/config', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(config),
    });
    if (res.ok) {
      const d = (await res.json()) as { config: BrandConfig };
      setConfig(d.config);
      updateBrandConfigState(d.config);
      flashMessage('Brand & contact configuration updated live.');
    }
  }

  function toggleImageSelection(imgPath: string) {
    setNewProp((prev) => {
      const exists = prev.selectedImages.includes(imgPath);
      if (exists && prev.selectedImages.length === 1) return prev;
      return {
        ...prev,
        selectedImages: exists
          ? prev.selectedImages.filter((p) => p !== imgPath)
          : [...prev.selectedImages, imgPath],
      };
    });
  }

  // --- AUTH GATE ---
  if (!token) {
    return (
      <div className="min-h-[82vh] flex items-center justify-center px-5 py-16">
        <div className="max-w-md w-full bg-white border border-[#D9D4CA] p-8 sm:p-10 space-y-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="w-10 h-10 bg-[#101B2D] text-[#C5A46D] inline-flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7A43]">
                Demonstration Interface
              </span>
            </div>
            <h1 className="font-editorial text-3xl font-semibold text-[#101B2D]">
              {authMode === 'unclaimed'
                ? 'Demo Admin Portal Setup'
                : 'Property Junction Admin Demo'}
            </h1>
            <p className="text-xs text-[#575757] leading-relaxed">
              {authMode === 'unclaimed'
                ? 'Choose a session passcode (min. 8 characters) to unlock the demonstration management interface. Listings, enquiries, and insights are stored locally for preview only—not a production-hardened backend.'
                : 'Sign in with your session passcode to explore the demonstration management console for Jaipur listings, enquiries, insights, and brand settings.'}
            </p>
          </div>

          {authMode === 'loading' ? (
            <p className="text-xs text-[#858585]">Checking authentication status...</p>
          ) : (
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-[#101B2D] mb-1.5"
                >
                  {authMode === 'unclaimed'
                    ? 'Choose Admin Password (min. 8 characters)'
                    : 'Administrator Password'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] rounded-[2px]"
                />
              </div>

              {authMode === 'unclaimed' && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-xs font-semibold text-[#101B2D] mb-1.5"
                  >
                    Confirm Admin Password
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F5F0] border border-[#D9D4CA] text-[#17191D] focus:outline-none focus:border-[#101B2D] rounded-[2px]"
                  />
                </div>
              )}

              {authError && (
                <p className="text-xs text-red-600" role="alert">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 bg-[#101B2D] text-white text-xs font-semibold tracking-wide hover:bg-[#1e2f4a] disabled:opacity-60 transition-colors rounded-[2px]"
              >
                {authLoading
                  ? 'Verifying...'
                  : authMode === 'unclaimed'
                    ? 'Claim Admin Access'
                    : 'Sign In to Dashboard'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED DASHBOARD ---
  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 space-y-8">
      {/* Top Summary Bar */}
      <div className="bg-[#101B2D] text-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs text-[#C5A46D] tracking-[0.14em] uppercase">
              Demonstration Administration Interface · Local Preview Session
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
              Property Junction Management
            </h1>
            <p className="text-xs text-white/65 mt-1.5 max-w-2xl leading-relaxed">
              Interactive preview console for managing sample listings, demonstration
              enquiries, editorial guides, and brand contact details. Requires a production
              database and managed authentication for live commercial deployment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setToken(null)}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs font-semibold text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors self-start md:self-auto rounded-[2px]"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 tabular-nums">
          <div className="bg-white/5 border border-white/10 p-4">
            <p className="text-[11px] text-white/60 uppercase tracking-wider">Portfolio</p>
            <p className="font-editorial text-3xl font-semibold text-white mt-1">
              {properties.length}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4">
            <p className="text-[11px] text-white/60 uppercase tracking-wider">Enquiries</p>
            <p className="font-editorial text-3xl font-semibold text-white mt-1">
              {enquiries.length}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4">
            <p className="text-[11px] text-white/60 uppercase tracking-wider">Insights</p>
            <p className="font-editorial text-3xl font-semibold text-white mt-1">
              {insights.length}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 p-4">
            <p className="text-[11px] text-white/60 uppercase tracking-wider">Subscribers</p>
            <p className="font-editorial text-3xl font-semibold text-[#C5A46D] mt-1">
              {subscribersCount}
            </p>
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="bg-white border border-[#C5A46D] px-5 py-3 text-xs font-medium text-[#101B2D] flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-[#C5A46D]" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex flex-wrap gap-2 border-b border-[#D9D4CA] pb-3"
      >
        {[
          { id: 'properties', label: `Listings (${properties.length})`, icon: Building2 },
          { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
          { id: 'insights', label: `Insights (${insights.length})`, icon: BookOpen },
          { id: 'settings', label: 'Brand & Contact', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold transition-colors rounded-[2px] ${
                active
                  ? 'bg-[#101B2D] text-white'
                  : 'bg-white border border-[#D9D4CA] text-[#575757] hover:text-[#101B2D]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#C5A46D]" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PROPERTIES */}
      {activeTab === 'properties' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Manage Property Portfolio
            </h2>
            <button
              type="button"
              onClick={() => setShowAddProperty((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#C5A46D] text-[#101B2D] text-xs font-semibold hover:bg-[#d4b681] rounded-[2px]"
            >
              <Plus className="w-4 h-4" />
              {showAddProperty ? 'Close Form' : 'Add New Property'}
            </button>
          </div>

          {showAddProperty && (
            <form
              onSubmit={handleCreateProperty}
              className="bg-white border border-[#D9D4CA] p-6 sm:p-8 space-y-5"
            >
              <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                Create Property Listing
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Property Title *
                  </label>
                  <input
                    required
                    value={newProp.title}
                    onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                    placeholder="e.g. Emerald Courtyard Villa"
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Jaipur Locality *
                  </label>
                  <input
                    required
                    value={newProp.locality}
                    onChange={(e) => setNewProp({ ...newProp, locality: e.target.value })}
                    placeholder="Vaishali Nagar"
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Reference ID
                  </label>
                  <input
                    value={newProp.referenceId}
                    onChange={(e) =>
                      setNewProp({ ...newProp, referenceId: e.target.value })
                    }
                    placeholder="Auto-generated if blank"
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Purpose
                  </label>
                  <select
                    value={newProp.purpose}
                    onChange={(e) =>
                      setNewProp({
                        ...newProp,
                        purpose: e.target.value as PropertyPurpose,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  >
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Category
                  </label>
                  <select
                    value={newProp.category}
                    onChange={(e) =>
                      setNewProp({
                        ...newProp,
                        category: e.target.value as PropertyCategory,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  >
                    <option value="Luxury Apartments">Luxury Apartments</option>
                    <option value="Residential Villas">Residential Villas</option>
                    <option value="Independent Houses">Independent Houses</option>
                    <option value="Residential Plots">Residential Plots</option>
                    <option value="Commercial Spaces">Commercial Spaces</option>
                    <option value="Office Spaces">Office Spaces</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Price (INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newProp.price}
                    onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
                    placeholder="18500000"
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Bedrooms
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newProp.bedrooms}
                    onChange={(e) => setNewProp({ ...newProp, bedrooms: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Built-Up (sq.ft.)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newProp.builtUpAreaSqFt}
                    onChange={(e) =>
                      setNewProp({ ...newProp, builtUpAreaSqFt: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#101B2D] mb-2">
                  Select Gallery Images (Multi-Select)
                </span>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_IMAGES.map((img) => {
                    const selected = newProp.selectedImages.includes(img.path);
                    return (
                      <button
                        key={img.path}
                        type="button"
                        onClick={() => toggleImageSelection(img.path)}
                        className={`px-3 py-1.5 text-xs border transition-colors ${
                          selected
                            ? 'bg-[#101B2D] text-white border-[#101B2D]'
                            : 'bg-[#F7F5F0] text-[#444] border-[#D9D4CA]'
                        }`}
                      >
                        {img.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Short Summary
                  </label>
                  <textarea
                    rows={2}
                    value={newProp.summary}
                    onChange={(e) => setNewProp({ ...newProp, summary: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                    Full Architectural Description
                  </label>
                  <textarea
                    rows={2}
                    value={newProp.description}
                    onChange={(e) =>
                      setNewProp({ ...newProp, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs text-[#17191D]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newProp.featured}
                    onChange={(e) =>
                      setNewProp({ ...newProp, featured: e.target.checked })
                    }
                  />
                  Feature on Homepage
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newProp.isSample}
                    onChange={(e) =>
                      setNewProp({ ...newProp, isSample: e.target.checked })
                    }
                  />
                  Mark as Illustrative Sample
                </label>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] rounded-[2px]"
              >
                Save Property Listing
              </button>
            </form>
          )}

          {/* Properties Table */}
          <div className="bg-white border border-[#D9D4CA] overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#D9D4CA] bg-[#FAF8F4] text-xs text-[#575757]">
                  <th className="p-4">Property</th>
                  <th className="p-4">Locality</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Featured</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E3DA] tabular-nums">
                {properties.map((prop) => (
                  <tr key={prop.id}>
                    <td className="p-4">
                      <p className="font-medium text-[#101B2D]">{prop.title}</p>
                      <p className="text-xs text-[#858585]">
                        {prop.referenceId} · {prop.purpose} · {prop.category}
                      </p>
                    </td>
                    <td className="p-4 text-[#444]">{prop.locality}</td>
                    <td className="p-4 font-medium text-[#101B2D]">
                      {formatIndianCurrency(prop.price, prop.purpose)}
                    </td>
                    <td className="p-4">
                      <select
                        aria-label={`Status for ${prop.title}`}
                        value={prop.status}
                        onChange={(e) =>
                          handleUpdatePropertyStatus(prop, e.target.value as PropertyStatus)
                        }
                        className="px-2.5 py-1 text-xs bg-[#F7F5F0] border border-[#D9D4CA]"
                      >
                        <option value="Available">Available</option>
                        <option value="Reserved">Reserved</option>
                        <option value="Sold / Leased">Sold / Leased</option>
                      </select>
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(prop)}
                        aria-label={`Toggle featured for ${prop.title}`}
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          prop.featured ? 'text-[#9A7A43]' : 'text-[#858585]'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 ${prop.featured ? 'fill-current' : ''}`}
                        />
                        {prop.featured ? 'Featured' : 'Standard'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteProperty(prop)}
                        aria-label={`Delete ${prop.title}`}
                        className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ENQUIRIES */}
      {activeTab === 'enquiries' && (
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
            Client Enquiries &amp; Leads
          </h2>
          {enquiries.length === 0 ? (
            <div className="bg-white border border-[#D9D4CA] p-10 text-center text-sm text-[#575757]">
              No enquiries submitted yet. Enquiries from property pages and the Contact
              page appear here automatically.
            </div>
          ) : (
            <div className="space-y-4">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white border border-[#D9D4CA] p-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-[#9A7A43] font-medium">
                      {enq.type}
                      {enq.propertyRefId ? ` · Ref ${enq.propertyRefId}` : ''} ·{' '}
                      {new Date(enq.createdAt).toLocaleString('en-IN')}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#101B2D]">
                      {enq.name}{' '}
                      <span className="text-sm font-sans font-normal text-[#575757] tabular-nums">
                        ({enq.phone}
                        {enq.email ? ` · ${enq.email}` : ''})
                      </span>
                    </h3>
                    {enq.propertyTitle && (
                      <p className="text-xs text-[#101B2D] font-medium">
                        Property: {enq.propertyTitle}
                      </p>
                    )}
                    {(enq.localityPreference || enq.budgetRange) && (
                      <p className="text-xs text-[#575757]">
                        {enq.localityPreference && `Locality: ${enq.localityPreference}`}{' '}
                        {enq.budgetRange && `· Budget: ${enq.budgetRange}`}
                      </p>
                    )}
                    <p className="text-sm text-[#333] leading-relaxed">{enq.message}</p>
                  </div>

                  <div className="shrink-0">
                    <select
                      aria-label={`Update enquiry status for ${enq.name}`}
                      value={enq.status}
                      onChange={(e) =>
                        handleUpdateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                      }
                      className="px-3 py-1.5 text-xs bg-[#F7F5F0] border border-[#D9D4CA] font-semibold text-[#101B2D]"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INSIGHTS / BLOG */}
      {activeTab === 'insights' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handlePublishArticle}
            className="lg:col-span-5 bg-white border border-[#D9D4CA] p-6 space-y-4"
          >
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Publish Market Insight
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Article Headline *
              </label>
              <input
                required
                value={newArticle.title}
                onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Category
              </label>
              <select
                value={newArticle.category}
                onChange={(e) =>
                  setNewArticle({ ...newArticle, category: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              >
                <option value="Market Insights">Market Insights</option>
                <option value="Buying Guide">Buying Guide</option>
                <option value="Documentation Guide">Documentation Guide</option>
                <option value="Locality Guide">Locality Guide</option>
                <option value="Investment Education">Investment Education</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Cover Image
              </label>
              <select
                value={newArticle.coverImage}
                onChange={(e) =>
                  setNewArticle({ ...newArticle, coverImage: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              >
                {AVAILABLE_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Short Excerpt *
              </label>
              <textarea
                rows={2}
                required
                value={newArticle.excerpt}
                onChange={(e) =>
                  setNewArticle({ ...newArticle, excerpt: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Article Body (separate paragraphs with blank line) *
              </label>
              <textarea
                rows={5}
                required
                value={newArticle.bodyText}
                onChange={(e) =>
                  setNewArticle({ ...newArticle, bodyText: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#101B2D] text-white text-xs font-semibold rounded-[2px]"
            >
              Publish Article
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
              Published Articles ({insights.length})
            </h2>
            {insights.map((art) => (
              <div
                key={art.id}
                className="bg-white border border-[#D9D4CA] p-5 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#9A7A43]">
                    {art.category} · {art.publishedAt}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#101B2D]">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#575757] line-clamp-2">{art.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteArticle(art.id)}
                  aria-label={`Delete article ${art.title}`}
                  className="text-xs text-red-700 hover:underline shrink-0"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BRAND & CONTACT SETTINGS */}
      {activeTab === 'settings' && config && (
        <form
          onSubmit={handleSaveConfig}
          className="bg-white border border-[#D9D4CA] p-7 sm:p-8 max-w-3xl space-y-5"
        >
          <h2 className="font-editorial text-2xl font-semibold text-[#101B2D]">
            Centralized Brand &amp; Contact Configuration
          </h2>
          <p className="text-xs text-[#575757]">
            Updates here apply immediately across the navigation drawer, contact page,
            footer, and prefilled WhatsApp links.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Representative Name
              </label>
              <input
                value={config.representativeName}
                onChange={(e) =>
                  setConfig({ ...config, representativeName: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Display Phone Number
              </label>
              <input
                value={config.phoneDisplay}
                onChange={(e) => setConfig({ ...config, phoneDisplay: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA] tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                WhatsApp Digits (with country code)
              </label>
              <input
                value={config.whatsappDigits}
                onChange={(e) =>
                  setConfig({ ...config, whatsappDigits: e.target.value })
                }
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA] tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Email Address (optional)
              </label>
              <input
                type="email"
                value={config.email}
                onChange={(e) => setConfig({ ...config, email: e.target.value })}
                placeholder="Leave blank if not published"
                className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#101B2D] mb-1">
              Office Address / Appointment Note
            </label>
            <textarea
              rows={2}
              value={config.officeAddressNote}
              onChange={(e) =>
                setConfig({ ...config, officeAddressNote: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-[#F7F5F0] border border-[#D9D4CA]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Instagram URL
              </label>
              <input
                value={config.instagramUrl}
                onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                Facebook URL
              </label>
              <input
                value={config.facebookUrl}
                onChange={(e) => setConfig({ ...config, facebookUrl: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#101B2D] mb-1">
                YouTube URL
              </label>
              <input
                value={config.youtubeUrl}
                onChange={(e) => setConfig({ ...config, youtubeUrl: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-[#F7F5F0] border border-[#D9D4CA]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#101B2D] text-white text-xs font-semibold hover:bg-[#1e2f4a] rounded-[2px]"
          >
            Save Brand Configuration
          </button>
        </form>
      )}
    </div>
  );
}
