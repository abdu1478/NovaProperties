import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { supabase } from "@/Services/supabase";

const OAuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => navigate(data.session ? ROUTES.HOME : ROUTES.SIGNIN, { replace: true }));
  }, [navigate]);

  return (
    <p role="status" className="wrap min-h-[70svh] py-20 text-lg">
      Signing you in.
    </p>
  );
};

export default OAuthCallback;
