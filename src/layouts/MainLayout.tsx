import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { matchPath, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import Navbar, { TabBar } from "@/components/Navbar";
import PageLoader from "@/components/Shared/PageLoader";
import { SeoHead } from "@/components/Shared/SeoHead";
import { ROUTES } from "@/constants/routes";

const MainLayout = () => {
  const { pathname } = useLocation();
  const isAuthPage = pathname === ROUTES.SIGNIN || pathname === ROUTES.SIGNUP;
  // A listing has its own bar at the bottom, for booking a viewing.
  const isListing = !!matchPath(ROUTES.PROPERTY_DETAIL, pathname);

  return (
    <>
      <SeoHead />
      <a href="#main" className="sr-only z-60 rounded bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      {!isAuthPage && <Navbar />}
      <main id="main" tabIndex={-1} className="min-h-[70vh]">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      {!isAuthPage && (
        <div className="bg-card pb-20 md:pb-0">
          <Footer />
        </div>
      )}
      {!isAuthPage && !isListing && <TabBar />}
      {/* Changing filters on one page should not jump to the top. */}
      <ScrollRestoration getKey={(location) => location.pathname} />
      <Toaster position="top-center" richColors />
      <Analytics />
    </>
  );
};

export default MainLayout;
