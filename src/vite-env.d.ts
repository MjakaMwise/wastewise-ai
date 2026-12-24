/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional web address of the site, see .env.example. */
  readonly VITE_SITE_URL?: string;
  /** Optional address of a form service, see .env.example. */
  readonly VITE_FORM_ENDPOINT?: string;
}
