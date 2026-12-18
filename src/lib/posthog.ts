/* PostHog client. Configured once here; the rest of the app uses posthogClient(), which is null until started.

   CONSENT: like the other analytics, PostHog starts only after the visitor taps "Accept" on the
   cookie bar (initPostHog is called from start() in ./analytics.ts), and never during pre-rendering.
   The library itself is downloaded only then, so visitors who don't accept never load it. */
import type { PostHog } from 'posthog-js';

const token = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined;
const host = import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined;

let started = false;
let client: PostHog | null = null;

export const posthogClient = () => client;

export async function initPostHog() {
  if (started || typeof window === 'undefined') return;
  if (!token) {
    const message =
      'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured';
    // Development fails loudly; production stays a no-op.
    if (import.meta.env.DEV) console.error(message);
    return;
  }
  started = true;
  const { default: posthog } = await import('posthog-js');
  posthog.init(token, {
    ...(host ? { api_host: host } : {}), // SDK default host applies when unset
    defaults: '2026-08-30',
    // Error tracking: wraps window.onerror / onunhandledrejection so uncaught errors reach PostHog as $exception.
    capture_exceptions: true,
    // Logs: only lines sent via posthog.logger are exported (console capture stays off).
    logs: {
      serviceName: 'shama-react',
      environment: import.meta.env.MODE,
    },
  });
  client = posthog;
  posthog.logger.info('posthog analytics started', { page_path: window.location.pathname });
}
