import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageLoader from "@/components/Shared/PageLoader";
import { SeoHead } from "@/components/Shared/SeoHead";
import { ROUTES } from "@/constants/routes";

const MainLayout = () => {
  const { pathname } = useLocation();
  const isAuthPage = pathname === ROUTES.SIGNIN || pathname === ROUTES.SIGNUP;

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
      {!isAuthPage && <Footer />}
      {/* Changing filters on one page should not jump to the top. */}
      <ScrollRestoration getKey={(location) => location.pathname} />
      <Toaster position="bottom-right" richColors />
      <Analytics />
    </>
  );
};

export default MainLayout;
