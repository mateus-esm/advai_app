export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Solo Ventures Branding
export const BRAND_NAME = "Solo Ventures";
export const PRIMARY_COLOR = "#FF7A00"; // Solar Orange
export const SECONDARY_COLOR = "#101010"; // Deep Black
export const ACCENT_COLOR = "#F2F2F2"; // Soft Gray

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "AdvAI - Powered by Solo Ventures";

export const APP_LOGO = "/solo-ventures-logo.png";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
