# API Contract (v1)

Base path: `/api/v1`

## POST `/report`

Submit a domain caution report.

Request fields:

- `url`
- `queryText`
- `sourceEngine`
- `reasonCode`
- `freeText?`
- `evidenceTitle?`
- `evidenceSnippet?`
- `reporterHash`
- `reporterAccountId?`
- `ipHash`
- `userAgentHash`

Behavior:

- strict validation
- server-side canonicalization
- one meaningful contribution per reporter/domain/30 days
- daily/weekly reporter rate limits
- IP rate limits

## GET `/reputation?domain=`

Returns reputation snapshot:

- score, level, status
- weighted/raw report counters
- confidence dimensions
- reason-code sample list

## GET `/list?limit=`

Returns compact list payload for extension sync.

## POST `/appeal`

Accepts false-positive/appeal submissions for moderation workflow.

## Error format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request payload is invalid.",
    "details": {}
  }
}
```
