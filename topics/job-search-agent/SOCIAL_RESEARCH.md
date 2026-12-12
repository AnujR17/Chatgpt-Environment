# Hiring posts and design studios

Search employer and recruiter posts as a separate source family on every research
pass. LinkedIn Jobs alone is insufficient: internships may be announced in company
Updates, founder/design-lead posts or recruiter roundups without a Jobs-tab advert.

Read `app/public/data/social-watchlist.json`. Generate the dated query links with:

```sh
python app/scripts/social_search_plan.py
```

This builds `app/public/data/social-search-plan.json`, a research checklist, not a
scraper or proof of live platform access. The connected research task must actually
run the queries and inspect evidence. It does not log in, fetch private feeds,
create alerts, send messages or change application state. The existing task owns
the schedule; do not start another scheduler or duplicate task.

## Every pass

### Candidate accounting and two research tracks — 21 November repair

Discovery found a Snapdeal hiring snippet in a saved search receipt, but that
lead had no follow-through or recorded disposition. Executing a query checklist
did not prevent that review failure. The repaired workflow adds simple title
queries, explicit UX-research and trainee variants, referral-roundup discovery
and exact public form destinations. Follow newly encountered employers; adding
Snapdeal to the named targets is not a substitute for broad discovery.

Read `app/public/data/discovery-ledger.json` before fixed-target rechecks. Retry
due unresolved leads, keeping current eligible roles separate from historical,
outside-geography, unpaid and unverified awareness. Record each plausible lead
in the supplied result corpus as feed, duplicate, watchlist, historical,
excluded, unresolved or not_role, with reason, evidence and next action. An
unresolved disposition needs a next-check date. Never erase a lead merely
because its location, salary or original date is not yet eligible/verified.
Do not promote it to an active recommendation just to avoid a missing result.

Save actual public-search tool receipts outside Git in JSON `batches`, each
with its `result.content` text. Reconcile them using:

```sh
python app/scripts/discovery_audit.py --receipts /path/outside-git/search-receipts.json \
  --inventory /path/outside-git/candidate-inventory.json
python app/scripts/discovery_audit.py --receipts /path/outside-git/search-receipts.json \
  --decisions /path/outside-git/accounting-decisions.json \
  --jobs app/public/data/jobs.json --companies app/public/data/companies.json
```

The audit fails for missing/invalid decisions, source receipt errors or omitted
keyword matches. Its broad matcher includes false positives, generic job counts
and personal profiles; explicitly classify them. Publish only relevant public
role/hiring-author evidence, never unrelated CVs/contact aggregates or applicant
data. A passing audit establishes accounting for the supplied corpus, not
vacancy truth, exhaustive internet search or zero missed posts. Keep unresolved
checks visible and report source-access gaps. Generated query links are not
executed searches; reuse exact fresh same-day receipts with timestamps.

Snapdeal is now an every-pass awareness target with public hiring authors
Navya Grover and Prateek Dayal. Carrerlift's reported25k/month and2day label
conflict with matching FirstOffer's Expired state and linked Googleform401.
Normal employer application access/current intake are unverified. Old author
posts and edited referral roundups do not renew publication. Gurugram remains
outside usual active geography; the existing Onething exception does not extend
to all NCR roles. Brahmaverse aliases/author and distinct historical/experienced
roles remain separately checked as before.

**Effective22November2026:** the same scheduled task runs two independent tracks:
**Junior / fresher** and **Internships**, with separate discovery, verification,
coverage, unresolved actions and digest sections. Junior roles must not depend
on an internship-title query or leftover slots. The generator date-switch adds
dedicated junior queries only from22November and tags query tracks. Keep the
existing board roleType categories and stable crosspost IDs; classify by actual
responsibilities, experience and employment terms, not a misleading entry-level
tag. Record junior salary in original units and never apply monthly internship
stipend matching to an annual salary. Internships retain region-specific floors,
student/cohort/joining checks and paid/no-fee requirements. Shared discovery can
feed either track, but duplicates remain one role. Do not change today's UI,
create another task/assistant or alter the existing7amAsia/Kolkata schedule.

### Discover employers before rechecking the watchlist — 20 November repair

The former 44-query checklist concentrated on known names. A completed checklist
did not establish that new employers, former brands, parent studios or public
hiring authors had been found. Query totals must never serve as a completeness
claim. The generator now emits workflowVersion2, with discovery queries first,
then board checks and named-target searches. The current watchlist produces74
links; that number changes with its source-backed aliases and hiring people.

1. Run the **discovery** phase first: employer careers/ATS, broader startup/studio
   and regional queries, spelling variants UI/UX/UIUX, intern/junior/fresher,
   and location-free social-post searches. Apply eligibility after discovery;
   outside-region company awareness does not broaden active recommendations.
2. Follow a bounded sample of newly encountered employer names to original roles
   and their public hiring people. Inspect a named author's actual posts where
   accessible, not just biographies. Resolve former/parent brands only from
   published evidence; similar names do not establish the same employer.
3. Record candidates checked, existing-record duplicates, next actions, exclusions
   and access limits. A new employer can remain a watchlist target even when its
   currently found role is senior, expired or outside usual geography. Such a
   target is not a current suitable vacancy. Keep the active shortlist separate.
4. Execute new query links and keep a dated receipt. Reuse exact fresh same-day
   searches with their timestamp; do not repeat checks merely to inflate totals.
   If a query fails, log/retry normally or mark unresolved. A generated link,
   restricted feed or empty extraction is not a completed vacancy check.

Use `python app/scripts/social_search_plan.py --phase discovery --output /tmp/design-discovery.json`
for a focused checklist, or omit `--phase` for the full plan. Generation performs
no network calls. Continue the existing scheduled task; do not start another one.

Brahmaverse AI is an every-pass discovery target, including published aliases
Brahmaa.ai/Fastor7 Technology and public author Abhinav Kumar Dwivedi. The indexed
0–2year post has12October2026 deadline and no verified exact dated permalink.
Separate Jobs4468586366 requires3+years in its body despiteEntry level metadata.
Keep those distinct. No current internship, remote approval or NCR-wide eligibility
is inferred; do not confuse unrelated BRAHMA AI/brahma.io with this employer.

### Publication-age rule — updated 16 November 2026

Social-only recommendations must come from an original hiring post published
within the last 14 days. Verify its publication date; a recent crawl, edit,
repost, firstSeen date, comment or search-engine date filter does not reset age.
Unverifiable or older posts stay as historical research, outside active
recommendations. Archive their public feed records using the supported closed
stage with an explicit research-age reason, not an employer-closure claim;
retain IDs, source evidence and browser-local application overrides/history.
An independently current employer vacancy can remain a recommendation on its
own evidence, with an old social post retained only as historical additionalSource.
Never infer an open role merely from a careers landing page or declare a vacancy
closed because a post is old. A genuinely new, dated employer hiring post can
support a renewed cohort after verification; do not reset old dates silently.

The generator now includes dated social queries and additional public job-board
queries. Execute and log the searches; generation alone is not source coverage.

1. Run broad LinkedIn **Posts** searches, including `/posts/` and `/feed/update/`,
   plus public X hiring-post searches. Search wording such as product design
   intern, UX intern, interaction-design internship, hiring interns, portfolio,
   joining the team and internship cohort. Search company Updates separately
   from Jobs, and inspect a dated public sample of founder/design-lead/recruiter
   posts. Do not count profile biographies or generic community membership as jobs.
2. Check every-pass targets Onething Design, HireDesigners and Devoq. Rotate deeper
   checks across existing product/studio targets. Keep recruitment agencies and
   communities distinct from actual employers. HireDesigners' client openings are
   not automatically vacancies at HireDesigners; never guess an unnamed client.
3. Follow the exact post permalink and employer application/careers destination
   where public and allowed. A credible post can be the primary vacancy evidence;
   it does not require a Jobs-tab duplicate. Record post/activity ID, named author,
   employer relationship if verified, wording of title/location/pay/cohort, and
   exact source URL. Unknown pay stays null/on_hold with a useful next action.
4. Distinguish original publication, visible relative labels, search crawl/repost,
   discovery and check dates. Do not call a post fresh from its index date. If a
   timestamp is derived, label its method and limitations; do not silently use it
   as an employer-confirmed date. Read closed/filled edits and application status.
5. Deduplicate employer roles, social posts, recruiter crossposts and job-board
   advertisements into one card when identity is established. Keep stable job,
   post and requirement IDs; put genuine corroboration in additionalSources.
   Similar titles alone do not prove the same requisition or allow pay transfer.
6. Update separate LinkedIn-post, X and recruitment-source coverage with actual
   query strings, targets, access method, checkedAt, findings and limitations.
   A generated query is **not searched**. Restricted, empty or unsearched feeds
   must not be reported as no vacancies. Retain useful negative and stale evidence.

Onething's current Gurugram internship is explicitly marked outside the usual
location set; this does not make all NCR vacancies eligible. The original role
states15kINR/month, six months and four office days plus Wednesday home working.
Company Updates mention final-semester students; cohort eligibility must be checked.
Public hiring advertisements are opportunities, not applicant-received offers.

## Access and captures

Use public pages/indexed evidence where allowed. Respect robots, rate limits,
login gates and CAPTCHA. Public X/Naukri search may be unavailable; say so and
try a permitted employer corroboration route. Do not claim a linked account from
an opened tab, request cookies/passwords or run a logged-in background scraper.

The browser clipper supports reviewed LinkedIn/Naukri/Indeed **job details**. It
currently has no dedicated LinkedIn-post or X-post reader. For post-only evidence,
use the board's Add role form, or manually complete the clipper's required role,
company and vacancy-text fields on the exact permalink before exporting/importing.
Imported captures are browser-local, unclassified/on_hold with pay unverified.
They are not shared with the background task or published public feed. No automatic
application or message is sent. Never promise complete social-feed coverage.


### Original/profile follow-through repair —28November2026

boAt's25November mixed visual/UIUX full-time/internship post was missing from
the board. A cached research profile exposed only an older internship post;
a normal public author profile exposed the new exact permalink. For a bounded
sample of newly encountered hiring authors,compare available normal public
profile/post evidence with the index,follow exact published application links,
and read the original post's own publication metadata,not comment dates.
Do not repeatedly retry blocked/rate-limited feeds or use login/session bypass.
An inaccessible form is an unresolved next action,not an automatic discard or
closure. Unknown pay,location orstudent terms stay explicit on held credible
leads;outside-geography rules still apply. Full-time in a mixed post does not
establish junior experience eligibility.

Include simple visual-design and UI UX spelling variants alongside product,
interaction and UI/UX titles in broad employer/author discovery. Record relevant
unknown-date hiring snippets in the ledger for follow-through;only date-verified
social originals within14days qualify as active recommendations. boAt andTech
Mahindra/BORN XDS/public authors are watchlist discovery targets,not substitutes
for new-employer discovery or guarantees of complete internet coverage.
# Regional research page —4 December supplemental request

The user separately requested a wider regional sweep and a new dated page after
the daily data refresh. `/#regional` (live link `https://chatgpt-environment.vercel.app/#regional`)
separates Gandhinagar/Ahmedabad checks from other locations. Its public data is
`app/public/data/regional-research.json`;company and role IDs refer to the existing
feeds. Check dates and original publication dates remain separate. Browser-local
company blacklists hide these checks while saved applications remain preserved.

For this wider regional sweep,the user waived the14day social-age cutoff on
4December. Older/undated evidence may remain visible with honest dates and
verification limits. This scoped waiver does not reopen closed application
routes,passed selection dates or already-started cohorts,and does not verify pay,
geography or student eligibility. Do not reset original dates. The earlier daily
shortlist rule remains separate;do not silently change the task schedule or claim
authenticated LinkedIn/X access from this request.

Maintain dated public check history with reviewed source evidence. Append a
researched batch using `python app/scripts/regional_research.py --input /path/outside-git/batch.json`;
validate without writing with `--validate-only`. Changed evidence needs a distinct
dated check ID;the importer refuses silent overwrites and private application
fields. Do not populate checks from company names or generic job counts alone.

Tcules is now in the company directory and regional research. Its exact current
FIL join page explicitly opens the next cohort and states fixed monthly financial
support;amount,duration andjoining remain unknown. FIL is a fellowship separate
from employment. The older three-month Design Residency has19September selection
and1October–31December cohort wording;do not borrow these dates or the older
six-month FIL duration into the current programme. Company careers lists full-time
roles separately;senior annual salary is not internship pay. The historical
residency short link was inaccessible,not proven closed by that access failure.

## Research priority from Tuesday15December2026

The existing task prioritises Junior / fresher employment from15December,with internships as a separately researched secondary track. Spend most new discovery and verification on new employers,different openings and remote work explicitly open to India. Verify actual early-career requirements,including whether internships/projects count,and completed-degree/current-student/joining constraints; do not infer professional years from tool lists or projects. Rank stronger advertised pay in original annual/monthly/currency units. No new numerical junior salary floor is confirmed; unknown pay remains held with next actions. Existing geography,internship floors,social age/privacy/source/publication rules remain. Lead the digest with Junior / fresher,then Internships. The same existing7amAsia/Kolkata schedule and environment remain; no new task or assistant.
