import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import ErrorFallback from "@/components/Shared/ErrorFallback";
import { ROUTES } from "@/constants/routes";
import { withAuth } from "@/contexts/AuthContext";
import MainLayout from "@/layouts/MainLayout";
import { routeMeta } from "./routesMeta";

const HomePage = lazy(() => import("@/pages/HomePage"));
const PropertiesPage = lazy(() => import("@/pages/PropertiesPage"));
const PropertyDetailPage = lazy(() => import("@/pages/PropertyDetailPage"));
const AgentsPage = lazy(() => import("@/pages/AgentsPage"));
const AgentDetailPage = lazy(() => import("@/pages/AgentDetailPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const Favourite = withAuth(lazy(() => import("@/pages/Favourite")));
const Login = lazy(() => import("@/pages/Login"));
const Signup = lazy(() => import("@/pages/Signup"));
const OAuthCallback = lazy(() => import("@/pages/OAuthCallback"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const pages = [
  { path: ROUTES.HOME, element: <HomePage />, handle: routeMeta.HOME },
  { path: ROUTES.PROPERTIES, element: <PropertiesPage />, handle: routeMeta.PROPERTIES },
  { path: ROUTES.PROPERTY_DETAIL, element: <PropertyDetailPage /> },
  { path: ROUTES.AGENTS, element: <AgentsPage />, handle: routeMeta.AGENTS },
  { path: ROUTES.AGENT_DETAIL, element: <AgentDetailPage />, handle: routeMeta.AGENT_DETAIL },
  { path: ROUTES.ABOUT, element: <AboutPage />, handle: routeMeta.ABOUT },
  { path: ROUTES.CONTACT, element: <ContactPage />, handle: routeMeta.CONTACT },
  { path: ROUTES.FAVORITES, element: <Favourite />, handle: routeMeta.FAVORITES },
  { path: ROUTES.SIGNIN, element: <Login />, handle: routeMeta.SIGNIN },
  { path: ROUTES.SIGNUP, element: <Signup />, handle: routeMeta.SIGNUP },
  { path: ROUTES.CALLBACK, element: <OAuthCallback /> },
  { path: "*", element: <NotFound />, handle: routeMeta.NOT_FOUND },
];

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    errorElement: <ErrorFallback />,
    children: pages.map((page) => ({ ...page, errorElement: <ErrorFallback /> })),
  },
]);

export default router;
