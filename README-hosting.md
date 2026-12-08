# LOR™ Caster — own-domain hosting package

## What's inside
- `index.html` — the complete Return Cast once-a-day beta app in one self-contained file. No Muse URL anywhere in it.
- `lor-caster-logo-transparent.png` — the LOR™ Caster mark.

## Fastest way live (managed static hosting, no server to maintain)
1. Buy your domain (e.g. lorcaster.com) from any registrar.
2. Create a free account at Cloudflare Pages or Netlify.
3. Unzip the package first, then drag-and-drop the unzipped folder as a new site, so `index.html` sits at the top level of the upload.
4. In the host's settings, add your custom domain and follow its DNS instructions at your registrar.
5. Done — the app lives at your domain, with HTTPS handled by the host.

## Honest limits of this beta build
- The once-a-day gate is stored on the visitor's device. It stops casual rerolls, not a determined person clearing storage or switching devices.
- No accounts, email capture, analytics, or payments yet.
- For unbypassable enforcement and paid features, add a managed backend with accounts later — no need to run your own server.

## Updating
When the app changes, replace `index.html` with the new export and redeploy. The domain and link never change.
