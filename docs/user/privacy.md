# Privacy Notes

## Data minimization

- Sensitive reporter/network identifiers are expected to be hashed
- API stores only fields required for anti-abuse and scoring integrity

## Security posture

- All extension input is treated as untrusted
- Server-side validation and canonicalization are always applied
- Logs should avoid exposing sensitive raw identifiers
