import { createBrowserRouter } from "react-router-dom";
import ErrorFallback from "@/components/Shared/ErrorFallback";
import { ROUTES } from "@/constants/routes";
import { withAuth } from "@/contexts/AuthContext";
import MainLayout from "@/layouts/MainLayout";
import AboutPage from "@/pages/AboutPage";
import AgentDetailPage from "@/pages/AgentDetailPage";
import AgentsPage from "@/pages/AgentsPage";
import ContactPage from "@/pages/ContactPage";
import FavouritesPage from "@/pages/Favourite";
import HomePage from "@/pages/HomePage";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import OAuthCallback from "@/pages/OAuthCallback";
import PropertiesPage from "@/pages/PropertiesPage";
import PropertyDetailPage from "@/pages/PropertyDetailPage";
import Signup from "@/pages/Signup";
import { routeMeta } from "./routesMeta";

const Favourite = withAuth(FavouritesPage);

// Every page ships in the first download, so moving between them never waits for the network.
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
