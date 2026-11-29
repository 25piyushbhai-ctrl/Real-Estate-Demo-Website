import React from 'react';
import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-[72px]">
      <AdminDashboardClient />
    </div>
  );
}
