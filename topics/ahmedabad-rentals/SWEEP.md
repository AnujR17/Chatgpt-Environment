# Daily rental sweep

Read `site/dist/listings.json` on `topic/ahmedabad-rentals` and retain its current GitHub blob SHA. Use current public search and open the individual property pages. Start with Magicbricks and Housing.com. Check public 99acres pages when available. Use Facebook posts or local broker confirmations only when there is authorized access to the evidence. Treat CAPTCHA and sign-in pages as access limits. Avoid inferring anything from search snippets alone. NoBroker's Ahmedabad coverage is unconfirmed.

When the user has saved and authorized a rental-portal sign-in, use it for read-only checks on that portal. Keep the public feed limited to listings with public original links and facts suitable for publication. Keep private account data, login details and gated contact details out of the feed.

Search a 5 km radius first and include qualifying pins through 6 km. Cover Science City Road, Sola, Sattadhar, Ghatlodia, Hebatpur, Thaltej, Memnagar, Bodakdev, Bhadaj, Chandlodiya, Gota, Ognaj, Jagatpur, Shilaj and Vastrapur. Along SG Highway, check around Sola Overbridge, Gujarat High Court, Thaltej Cross Road and Gota Bridge. The office anchor is 23.0738867, 72.513642. Use each property's exact pin or a building pin tied to the listing. Neighborhood center coordinates are for map browsing.

Keep only current 1 RK or 1 BHK rentals with base monthly rent at or below ₹12,000. Prioritize homes at ₹10,000 or less, with no minimum rent. Report the verified homes above ₹10,000 through ₹12,000 separately as stretch options. Confirm that the listing allows a single male bachelor and has its own kitchen and bathroom. Independent apartments, houses and floors require a private entrance and independent layout. Attached units are private units within an occupied house. Exclude shared rooms and PG beds. Flag fully and semi-furnished properties. Record maintenance, deposit and brokerage when public. An original listing's dated availability verification, or a dated owner or broker confirmation, must be less than seven days old. An unqualified portal badge, a posting date or a recent profile contact does not establish availability.

Add qualifying rentals to `listings` with these fields. Use stable property identifiers, deduplicate the same unit across portals and prefer the clearest current evidence and contact route.

| Fields | Values |
| --- | --- |
| `id`, `title`, `area`, `source` | Stable ID, short title, neighborhood and portal or source name |
| `type`, `category` | `1 RK` or `1 BHK`, followed by `independent` or `attached` |
| `rent`, `maintenance`, `deposit`, `brokerage` | Amounts in rupees, with unknown fees omitted |
| `furnishing` | `furnished`, `semi-furnished`, `unfurnished` or `unknown` |
| `lat`, `lon`, `locationEvidence` | Exact property pin and how it was verified |
| `available`, `maleBachelorAllowed`, `privateKitchen`, `privateBathroom`, `privateEntrance` | Booleans supported by listing or confirmation evidence |
| `sourceUrl`, `contactUrl`, `contactType` | Original listing URL, HTTPS contact route and `owner` or `broker` |
| `verification` | Object with ISO timestamp `date`, `method` of `portal-availability`, `owner-confirmed` or `broker-confirmed`, and short `evidence`, `eligibilityEvidence` and `layoutEvidence` |

Recheck previous matches. Remove advertisements confirmed closed, disqualified or expired. If a source is temporarily inaccessible, preserve independently verified records through their verification expiry without changing the evidence date. Only update `checkedAt` after carrying out a sweep. Write a concise coverage `summary` and update `sources` when access changes. Keep personal contact details and private messages out of the public feed. Link to the portal's owner or broker contact control. The sweep never contacts anyone.

Update only `topics/ahmedabad-rentals/site/dist/listings.json` on the topic branch through the GitHub contents API, with the blob SHA as a concurrency check. If the SHA changed, reread the current file and reconcile before retrying. Read the file back after writing and report the latest match count, nearest furnished match if present, and access blockers. If GitHub access is unavailable, report the sweep evidence and the failed feed update. A sweep that finds no fully qualifying listings may still publish an empty shortlist with a current coverage note.
