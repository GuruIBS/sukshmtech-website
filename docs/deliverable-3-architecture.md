# Deliverable 3: Architecture, Data Model and Threat Model

## 1. Architecture

```text
Visitor
  -> CDN / WAF
      -> Pre-rendered React public site
      -> Spring Boot API
          -> PostgreSQL
          -> Redis
          -> CRM
          -> Email provider
          -> WhatsApp Business Platform
          -> Approved LLM provider

CMS -> Translation and rebuild webhook -> Pre-rendered React site
```

## 2. Repository Structure

```text
frontend/
  src/
  public/
  docs/
backend/
  src/main/java/
  src/main/resources/
  src/test/
infra/
  docker/
  terraform/
docs/
  deliverables/
  runbooks/
  architecture/
```

The current website is a Vite React frontend and is the existing prototype baseline. Backend services should begin only when the static form and lead workflows require them.

## 3. Technology Decisions

### Frontend

- React 18 in the existing application
- TypeScript migration planned
- Vite build
- React Router
- Tailwind CSS
- React Hook Form and Zod for forms
- react-i18next for the launch languages
- PWA manifest and service worker
- Build-time pre-rendering for public routes

### Backend

Start with one modular Spring Boot application:

- Java 25 LTS
- Latest supported Spring Boot 4.x
- Spring Security
- Spring Data JPA
- Flyway
- PostgreSQL
- Redis
- OpenAPI
- Maven

Modules:

- leads
- booking webhooks
- content
- chat gateway
- translation
- admin

Do not split these modules into microservices until operational need is demonstrated.

## 4. Environments

| Environment | Purpose |
|---|---|
| Local | Development and automated tests |
| Preview | Pull-request review |
| Staging | Integration and acceptance testing |
| Production | Public service |

Environment variables and secrets must be separate. No secret may be included in frontend code or repository files.

## 5. Data Model

### Lead

- id
- reference number
- name
- preferred contact method
- email, optional
- WhatsApp number, optional
- company, optional
- need
- optional budget range
- message
- language
- marketing consent
- consent timestamp
- status
- created at
- updated at

Store a lead before attempting CRM, email or WhatsApp delivery. Record delivery attempts separately.

### DeliveryAttempt

- id
- lead id
- destination
- status
- attempt count
- last attempt at
- error category
- alert status

### CMSContent

- id
- route or content type
- status
- locale
- source content
- translated draft
- reviewer
- approved at
- published at

### PermissionRecord

- id
- organisation or person
- content type
- approved asset
- approver
- approval date
- expiry or review date
- evidence reference

No testimonial, case-study logo or claim may be published without an associated permission record.

### ConsentRecord

- subject reference
- consent purpose
- consent text version
- accepted or rejected
- timestamp
- source
- withdrawal timestamp

## 6. API

Versioned endpoints will use `/api/v1`.

Examples:

- `POST /api/v1/leads`
- `GET /api/v1/leads/{reference}`
- `POST /api/v1/booking/webhooks`
- `POST /api/v1/chat/messages`
- `GET /api/v1/content/{route}`
- `POST /api/v1/admin/translations/review`

Every mutation requires validation, rate limiting and least-privilege authorization.

## 7. Lead Reliability

1. Validate the request.
2. Store the lead transactionally.
3. Return a reference number.
4. Enqueue CRM and email delivery.
5. Retry transient failures.
6. Alert an owner after a delivery threshold.
7. Preserve a redacted audit trail.

CRM failure must not remove the lead or lose the visitor's confirmation.

## 8. Security Threat Model

### Primary Threats

| Threat | Control |
|---|---|
| Lead spam and abuse | Turnstile, rate limits, honeypot, request limits |
| Script injection | Server validation and output encoding |
| Cross-site request forgery | CSRF protection where cookies are used |
| Credential theft | MFA, short-lived sessions, secrets manager |
| Unauthorized CMS access | Roles and least privilege |
| PII exposure | Redacted logs, limited fields, retention |
| Prompt injection | Approved content scope and prompt boundaries |
| Model misuse | Tool allowlists, approval and cost limits |
| Dependency compromise | Pinning, SBOM and dependency scanning |
| Account takeover | MFA and reviewed admin roles |
| Lead data loss | PostgreSQL backups and restore testing |

### OWASP and AI Controls

The implementation will align with OWASP Top 10:2025, ASVS 5.0, OWASP Top 10 for LLM Applications 2026, OWASP Top 10 for Agentic Applications and NIST SSDF practices. Claims remain worded as "aligned with" until evidence exists.

## 9. Data Handling

- Encryption in transit and at rest
- Principle of least privilege
- No PII in application logs
- Retention schedule approved before collecting personal data
- Export, correction and deletion procedures
- Subprocessor and data-location records
- Separate consent and marketing preferences

## 10. Deployment

The initial static frontend can use Netlify or Vercel at zero or minimal monthly cost. A Spring Boot API should be deployed only when the backend is needed, initially as one container to one managed platform or VM.

The final host choice depends on data-location requirements and the availability of an account and budget.

## 11. CI/CD

Required checks:

- Lint
- Type check
- Unit tests
- Production build
- Dependency and secret scans
- SAST
- Preview deployment
- Staging approval
- Production deployment
- Rollback procedure

## 12. Observability

- Lead storage and delivery metrics
- Error alerts
- Uptime monitoring
- Sentry for exceptions
- Structured logs without PII
- Audit logs for administrative access

## 13. Architecture Approval

- [ ] Approve static-first versus immediate backend split
- [ ] Approve Netlify or Vercel for the frontend
- [ ] Approve PostgreSQL provider
- [ ] Approve CRM and email provider
- [ ] Approve Cal.com if booking is in scope
- [ ] Approve WhatsApp Business Platform account before agent work
- [ ] Approve data-retention period
- [ ] Approve external LLM provider only for a later AI release
