import { MotionConfig } from "framer-motion";
import { ErrorBoundary } from "react-error-boundary";
import { RouterProvider } from "react-router-dom";
import ErrorFallback from "@/components/Shared/ErrorFallback";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/contexts/AuthContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import router from "@/routes/router";

const App = () => (
  <ThemeProvider>
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AuthProvider>
        <FavoritesProvider>
          <MotionConfig reducedMotion="user">
            <RouterProvider router={router} />
          </MotionConfig>
        </FavoritesProvider>
      </AuthProvider>
    </ErrorBoundary>
  </ThemeProvider>
);

export default App;
