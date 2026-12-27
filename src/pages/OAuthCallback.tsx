import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageLoader from "@/components/Shared/PageLoader";
import { ROUTES } from "@/constants/routes";
import { supabase } from "@/Services/supabase";

const OAuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => navigate(data.session ? ROUTES.HOME : ROUTES.SIGNIN, { replace: true }));
  }, [navigate]);

  return <PageLoader />;
};

export default OAuthCallback;
