# Scoring Model v1

## Principles

- No naive up/down vote counter
- Weighted reports based on trust context
- Confidence rises with reporter/query diversity and evidence
- Anomaly penalties reduce burst/correlated influence
- Raw counts and weighted score are separate dimensions

## Dimensions

- `reports_count_raw`
- `reports_count_weighted`
- `unique_reporters`
- `query_diversity`
- `evidence_count`
- `anomaly_penalty`
- `confidence_score`

## Thresholds

- `< 3`: hidden
- `3 - < 7`: suspect
- `7 - < 15`: light warning
- `>= 15`: strong warning

No hard automatic block in MVP.
