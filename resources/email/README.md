# Transactional email copy

Implement with Resend. Keep subject + body structure here for consistency.

## Free tier

| Email | Trigger |
| --- | --- |
| Download ready | Free user completes review / download stage |
| Abandonment resume | 24h after email captured without interview complete (once) |

All free links must use **signed expiring tokens**.

## Paid tier

| Email | Trigger |
| --- | --- |
| Verify email | Signup |
| Password reset | User request |
| Payment confirmation | Purchase `paid` (full or refresh) |
| Download ready | ZIP available |
| Refresh confirmation | Refresh purchase paid |

## Shared rules

- Plain language, product voice (`resources/copy/voice.md`)
- No dark patterns; clear CTA and expiry note for download links (30 days)
