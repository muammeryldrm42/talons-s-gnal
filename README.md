# Talons Signal

Farcaster mini app skeleton for **Talons Signal**.

## Included
- Farcaster-inspired dark mobile UI
- Auto user detection from `sdk.context` with browser fallback
- Home / Rankings / Radar / Quest / Profile
- Quest screen includes **Referral** only for now
- **10 TS per referral**
- Placeholder `.well-known/farcaster.json`

## Pages
- `/` → Home
- `/rankings`
- `/radar`
- `/quest`
- `/profile`

## Notes
- In a real Farcaster session, the app tries to read the current user from `@farcaster/miniapp-sdk`.
- Outside Farcaster, it falls back to a demo user so the UI still works.
- `app/api/auth/me/route.ts` is a simple placeholder endpoint for future Quick Auth integration.

## Run
```bash
npm install
npm run dev
```

## Production
Before publishing, replace:
- `NEXT_PUBLIC_URL` in metadata and manifest placeholders
- `public/.well-known/farcaster.json`
- demo data in `lib/mock-data.ts`
