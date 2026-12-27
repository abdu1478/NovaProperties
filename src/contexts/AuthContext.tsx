import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/Services/supabase";
import PageLoader from "@/components/Shared/PageLoader";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface SignupResponse {
  message: string;
}
type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: {
    email: string;
    password: string;
  }) => Promise<{ message: string }>;
  logout: () => Promise<boolean>;
  signup: (credentials: {
    email: string;
    password: string;
    name: string;
  }) => Promise<SignupResponse>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Listen to supabase auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          name: session.user.user_metadata?.name ?? session.user.user_metadata?.full_name ?? "",
          email: session.user.email!,
          role: "user",
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = useCallback(
    async ({ email, password }: { email: string; password: string }) => {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setUser({
          id: data.user.id,
          name: data.user.user_metadata?.name ?? data.user.user_metadata?.full_name ?? "",
          email: data.user.email!,
          role: "user",
        });
        return { message: "Welcome back" };
      } catch (error) {
        throw error instanceof Error ? error : new Error("Login failed");
      }
    },
    [],
  );

  const signup = useCallback(
    async (credentials: {
      email: string;
      password: string;
      name: string;
    }): Promise<SignupResponse> => {
      try {
        const { error } = await supabase.auth.signUp({
          email: credentials.email,
          password: credentials.password,
          options: { data: { name: credentials.name } },
        });
        if (error) throw error;
        return { message: "Check your email to verify your account" };
      } catch (error) {
        throw error instanceof Error ? error : new Error("Signup failed");
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    return true;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        signup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const withAuth = <P extends object>(
  Component: React.ComponentType<P>,
) => {
  return function WithAuthComponent(props: P) {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
      if (!isLoading && !isAuthenticated) {
        navigate("/signin", {
          state: { from: location.pathname },
          replace: true,
        });
      }
    }, [isAuthenticated, isLoading, location, navigate]);

    if (isLoading)
      return <PageLoader />;
    return isAuthenticated ? <Component {...props} /> : null;
  };
};

export const withoutAuth = <P extends object>(
  Component: React.ComponentType<P>,
) => {
  return function WithoutAuthComponent(props: P) {
    const { isAuthenticated, isLoading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
      if (!isLoading && isAuthenticated) {
        const from = location.state?.from || "/";
        navigate(from, { replace: true });
      }
    }, [isAuthenticated, isLoading, location, navigate]);

    if (isLoading)
      return <PageLoader />;
    return !isAuthenticated ? <Component {...props} /> : null;
  };
};
