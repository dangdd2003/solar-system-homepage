// @ts-check
import { defineConfig } from "astro/config";
import scenePreload from "./src/build/scene-preload.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://www.dangdd.dev",
  integrations: [scenePreload()],
  server: {
    host: "0.0.0.0",
    // Hosting platforms assign the port via PORT; Astro's default 4321 otherwise
    port: Number(process.env.PORT) || 4321,
    // Applies to both `astro dev` and `astro preview`; vite.server.allowedHosts covers dev only
    allowedHosts: true
  },
  devToolbar: {
    enabled: false
  },
  // Content-Security-Policy: Astro hashes every script and style it emits and
  // writes the policy into a <meta http-equiv> tag on each page.
  // https://docs.astro.build/en/reference/configuration-reference/#securitycsp
  // frame-ancestors is ignored in a <meta> CSP, so it is sent as a header from
  // .github/deployment/sws.toml instead.
  security: {
    csp: {
      algorithm: "SHA-256",
      directives: [
        "default-src 'self'",
        "img-src 'self' data: blob:",
        "connect-src 'self' data: blob:",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests"
      ],
      scriptDirective: {
        resources: ["'self'"]
      },
      styleDirective: {
        resources: [
          "'self'",
          // Contact cards set a CSS custom property via style="--brand: …"
          { resource: "'unsafe-inline'", kind: "attribute" }
        ]
      }
    }
  }
});
