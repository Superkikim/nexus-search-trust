# Anti-Abuse Model (MVP)

## Mandatory safeguards implemented

- IP-based submission rate limiting
- Reporter hash daily and weekly limits
- One meaningful contribution per reporter/domain per 30 days
- Downweighting low-context reports
- Anomaly-penalty field support in scoring pipeline

## Planned near-term hardening

- Redis-backed distributed limiters
- Burst correlation heuristics by domain/query/reporter patterns
- Enhanced trust-tier calibration from verified history
- Moderator decision trail and audit export
