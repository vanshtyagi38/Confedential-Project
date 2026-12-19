# Project rules

- Discovery recharge offers must read active recharge packages instead of inventing prices or bonuses, so admin changes remain authoritative.
- Gate signed-in discovery offers by live profile balance and reset local dismissal only for account changes or a new low-balance episode, so reminders remain relevant without reopening on every balance update.
- Recharge entry offers keep signup and payment authorization in existing flows; presentation changes must not refactor authentication, billing, chat, or admin logic.
- Show package links with a plan query parameter and resolve it only against active packages, so a selected offer matches the recharge screen.
- Keep recharge authorization on existing Razorpay/PhonePe endpoints; snapshot server-resolved active plans in recharge_orders and use the service-only credit_verified_recharge function after provider verification so credits are atomic and idempotent.
- Treat payment return parameters as untrusted; verify stored, user-owned orders and offer payment-status recovery before claiming success so redirects cannot manufacture credits.
- Grant paid reels access from server-recorded credited recharge orders rather than client flags so successful recharge unlocks the presented benefit.
- Publish editorial topics through the existing seo_pages records and sitemap functions; disclose AI companionship and link related articles instead of introducing a second publishing system.
- Use the public /articles directory with database-filtered, deterministic pagination to expose every published guide without fetching growing tables in one response.
- Keep canonical and social URLs on the verified published origin, and describe the actual AI service and trial rather than implying unlimited free chat or guaranteed anonymity.
- Keep both existing sitemap functions aligned through the shared XML renderer; paginate published records, exclude protected routes, and derive lastmod only from stored page-specific updates.
- Read shared online indicators through the bounded get_online_status projection, never full presence rows or their realtime payloads; refresh discovery with TanStack Query so last-seen timestamps stay owner/admin-only.
