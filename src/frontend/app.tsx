"use client";

import { BrowserRouter, Route, Routes } from "react-router";
import { lazy } from "react";
// Lazy load components
const LandingPage = lazy(() => import("../app/(landing)/page"));
const Dashboard = lazy(() => import("../app/(dashboard)/dashboard/page"));
const Pricing = lazy(() => import("../app/(public)/pricing/page"));
const Auth = lazy(() => import("../app/(auth)/sign-in/[[...rest]]/page"));
const SignUp = lazy(() => import("../app/(auth)/sign-up/[[...rest]]/page"));
const BlogClient = lazy(() => import('../components/blog/BlogClient'));
const BlogPostWrapper = lazy(() => import('../components/blog/BlogPostWrapper'));
const NotFound = lazy(() => import("../app/not-found"));

// Dashboard sub-pages
const DashboardBilling = lazy(() => import("../app/(dashboard)/dashboard/billing/page"));
const DashboardCampaigns = lazy(
  () => import("../app/(dashboard)/dashboard/campaigns/page")
);
const DashboardCampaignDetail = lazy(
  () => import("../app/(dashboard)/dashboard/campaigns/[id]/page")
);
const DashboardForm = lazy(() => import("../app/(dashboard)/dashboard/form/page"));
const DashboardFormDetail = lazy(
  () => import("../app/(dashboard)/dashboard/form/[id]/page")
);
const DashboardFormCustomize = lazy(
  () => import("../app/(dashboard)/dashboard/form/customize/page")
);
const DashboardLogs = lazy(() => import("../app/(dashboard)/dashboard/logs/page"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Authentication routes */}
        <Route path="/sign-in" element={<Auth />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Dashboard routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/billing" element={<DashboardBilling />} />
        <Route path="/dashboard/campaigns" element={<DashboardCampaigns />} />
        <Route
          path="/dashboard/campaigns/:id"
          element={<DashboardCampaignDetail />}
        />
        <Route path="/dashboard/form" element={<DashboardForm />} />
        <Route path="/dashboard/form/:id" element={<DashboardFormDetail />} />
        <Route
          path="/dashboard/form/customize"
          element={<DashboardFormCustomize />}
        />
        <Route path="/dashboard/logs" element={<DashboardLogs />} />

        {/* Public pages */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<BlogClient />} />
        <Route path="/blog/:slug" element={<BlogPostWrapper />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
