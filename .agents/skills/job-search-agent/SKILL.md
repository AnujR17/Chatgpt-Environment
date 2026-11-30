---
name: job-search-agent
description: Maintain the existing design job board and its public research feed, preserving browser-local progress and evidence.
---

# Existing design job board

Use `topics/job-search-agent/app` on `topic/job-search-agent` in
`AnujR17/Chatgpt-Environment`. Read the app README and topic HANDOFF first.
The live board is `https://chatgpt-environment.vercel.app`; keep the existing
Vercel project and deployment protection. Do not create another tracker,
repository or deployment project or merge main for this work.

## Assistant removed

The user removed the application assistant on11November2026. Its page,
navigation, application workspace, server/API generation, AI dependency and
Gateway checks are removed. Do not restore it or require Gateway activation
or approval of that removed feature to publish daily job research.
Old `/assistant` links redirect to the board. The existing factual email draft
remains a local editable template; it sends no model request or application.

The `applicationKit` data helper is retained only for compatibility with older
browser backups. Preserve existing saved document fields, application stages,
notes, profile, company overrides, blacklist and requirement assessments.
Do not delete or publish private records while removing a feature. Legacy
saved documents can remain in JSON backups; there is no document-generation UI.

## Research and publication

Run `python app/scripts/audit_deadlines.py --date YYYY-MM-DD` from the topic
directory before finishing each refresh. Resolve active records with past listed
deadlines using source evidence and renewed-intake checks. Archive stale dated
adverts with an explicit research-deadline reason, preserving IDs/history and
browser overrides; do not claim employer closure from a deadline alone. A deadline
today stays visible until its actual cutoff is established. Ignore posting dates
and aggregator validThrough as expiry. Review dates embedded only in source prose
separately. The audit reads public research only and never edits application stages.

Follow the latest user instructions for roles, geography, stipend floors,
source coverage, exclusions and privacy. Current instructions take precedence
over earlier dated criteria. Read actual source evidence; never invent an open
role, pay period, posting date, current intake or applicant fit. Unknown-pay
roles may remain on hold with a useful next action. Keep salary benchmarks
separate from current advertised compensation and preserve original units.

Preserve role/company/requirement IDs, sources, exclusions and browser-local
state compatibility. Never run seed.py as a refresh. Regenerate supported
research workbook and directory exports when the feed changes. Do not commit
CVs, private profile, backups, contact details, assessments or secrets. Private
workspace files belong in the ignored `topics/job-search-agent/private/`.
No applications or employer messages without explicit user authorization.

The authorized daily maintenance workflow publishes exact researched commits
from `topic/job-search-agent` to production in existing Vercel project
`prj_o1CANE3Uj8jY3AWgGku9nV0qjqPg`, root `topics/job-search-agent/app`, Vite,
`npm ci`, `npm run build`, output `dist`, Node24. Use the default authenticated
connection scope; do not add teamId. Preserve preview isolation and protection.
A branch push is not publication: verify READY, exact commit/ref/project,
production alias and live feed/export bytes before claiming refresh. Do not
redeploy for documentation-only changes or unchanged feeds. If access fails,
finish authorized research/checks and report the specific failure honestly.

Read `topics/job-search-agent/REFERENCE_COMPARISON.md` for the earlier reference
review. Software tests do not establish better hiring outcomes or writing.

## Hiring-post discovery

Read `topics/job-search-agent/SOCIAL_RESEARCH.md` and the public social-watchlist
before each pass. LinkedIn Posts/company Updates/founder/design-lead/recruiter
posts and X hiring posts require separate searches from job listings. Check
Onething Design and HireDesigners every pass, distinguish agency client roles
from internal jobs, and record exact post IDs/URLs, original/relative/index dates,
access limits and employer corroboration. No Jobs-tab duplicate is required to
retain a credible post-only lead on hold. Generated search-plan links are not
search results; execute and log actual checks. Preserve the existing task and
schedule. Never promise complete feed access or zero missed posts.

## Employer reputation and Lala-style screening

Prioritise established product/design employers alongside relevant smaller
teams. Preserve employerProfile, workplaceReview and sources.employerScreeningPolicy.
The visibility label records documented organisational/product presence, not
workplace quality or a live vacancy. Public screening states are unassessed,
processes-documented and terms-concerns. Cite exact sources, date, confidence,
limits and useful next action. Brand/family ownership/company size/low pay or
missing evidence alone must not become a Yes/No culture classification. A
specific advert conflict supports a terms check, not a company-wide allegation.
Formal policies are not proof of consistent team practice. Anonymous reviews
need attributable dates/sample/limitations; do not invent ratings or consensus.
Keep recurring programmes, out-of-geography/senior positions and actual current
eligible vacancies separate. Preserve all stable source and requirement IDs.
Private lalaAssessment Yes/No/Unknown values and reasons live in companyOverrides;
never put them in public feeds, exports, memory or research handoff. Include
only public screening evidence in supported static CSV/Excel exports. Keep
unknown companies unassessed and never infer internship pay from a known brand.

### Social publication age

Social-only active recommendations require a verifiable original hiring post no
older than14days. Unknown original dates, edits, reposts, crawls and discovery
dates do not establish recency. Retain older source/role history; archive
social-only cards using the existing schema with an explicit age-policy reason,
never implying employer closure. Independently current exact employer vacancies
may stand on their own evidence, with old social crossposts marked historical.
Use the rolling social-search-plan and check its expanded job-board families;
generated queries are not executed searches. Preserve coverage histories.

## Discovery accounting and separate tracks —21November2026

Read the public discovery-ledger before fixed-target rechecks;retry due unresolved
checks. Use scripts/discovery_audit.py on actual supplied public-search receipts
and disposition decisions before calling a pass complete. Missing leads,source
errors and omitted matches must remain explicit. The audit is recording only,not
verified vacancies or internet completeness. Keep profile hiring snippets,roundups
and exact form destinations in discovery;never publish unrelated personal CVs or
contact aggregates. Preserve nonmatching awareness separately from active roles.

From22November,the existing daily task researches Junior/fresher and Internships
independently with separate discovery/coverage/digest sections and existing board
roleType categories. Use the date-gated query plan;do not redesign today's UI or
create another task/assistant. Salary units,student/experience/cohort/geography,
14day social freshness and all existing privacy/publication rules remain.
