// One source and two new chapters for each original topic, in library order.
const caseSources=[
 "https://aws.amazon.com/message/41926/",
 "https://github.blog/news-insights/company-news/github-security-update-a-bug-related-to-handling-of-authenticated-sessions/",
 "https://www.ftc.gov/news-events/news/press-releases/2003/06/guess-settles-ftc-security-charges-third-ftc-case-targets-false-claims-about-information-security",
 "https://about.fb.com/news/2018/09/security-update/",
 "https://wordpress.org/news/2024/06/wordpress-6-5-5/",
 "https://docs.aws.amazon.com/guardduty/latest/ug/how-malware-protection-for-s3-gdu-works.html",
 "https://blog.google/innovation-and-ai/technology/safety-security/project-strobe/",
 "https://community.letsencrypt.org/t/2020-02-29-caa-rechecking-bug/114591",
 "https://github.blog/news-insights/product-news/content-security-policy/",
 "https://openai.com/index/march-20-chatgpt-outage/",
 "https://github.blog/news-insights/company-news/security-alert-stolen-oauth-user-tokens/",
 "https://about.gitlab.com/blog/gitlab-dot-com-database-incident/",
 "https://developers.cloudflare.com/cache/cache-security/cache-deception-armor/",
 "https://web.dev/articles/trusted-types",
 "https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/",
 "https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/",
 "https://aws.amazon.com/about-aws/whats-new/2022/12/amazon-s3-automatically-enable-block-public-access-disable-access-control-lists-buckets-april-2023/",
 "https://shopify.engineering/building-resilient-graphql-apis-using-idempotency",
 "https://www.atlassian.com/blog/company-news/pir-update-november2022",
 "https://blog.mozilla.org/security/2021/03/22/firefox-87-trims-http-referrers-by-default-to-protect-user-privacy/",
 "https://blog.x.com/en_in/topics/company/2018/keeping-your-account-secure",
 "https://github.blog/changelog/2026-09-30-opt-in-dist-tag-permissions-for-npm-trusted-publishing/",
 "https://blog.cloudflare.com/18-november-2025-outage/",
 "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
 "https://github.blog/changelog/2022-10-18-introducing-fine-grained-personal-access-tokens/",
 "https://stripe.com/blog/api-versioning",
 "https://docs.stripe.com/webhooks",
 "https://github.blog/changelog/2023-01-11-second-factor-validation-after-2fa-setup/",
 "https://support.google.com/mail/answer/81126",
 "https://developer.salesforce.com/docs/platform/api/guide/api-eol-soap.html",
]
const detectionText=`
0|When the gateway returns errors|Service health
The catalogue starts returning 503 responses. Decide whether requests stop at the edge or reach an application that cannot get a reply from storage.
The edge records the outward status. A matching application event establishes that the request reached the service. A dependency span measures the next call. Correlate the three by request reference and compare failure rates by route and region.
A scheduled storage failover could briefly produce the same sequence. A single timeout during that window is weak evidence of sustained impact.
Compare the affected route with a route that uses a different store. Check the provider update and deployment timeline before calling this a security incident.
Gateway|request=A7 status=200|request=A7 status=503
Catalog|request=A7 route=books reached=yes|=
Storage|request=A7 result=ok|request=A7 result=timeout
Which observation narrows the failure to a dependency?|The application received A7 and its storage call timed out|The gateway sent an error|The customer refreshed the page|A status code describes the outward result. The correlated span identifies the operation that failed.
AWS|Incident report · 2017|When a status dashboard depends on storage
AWS described a disruption to Amazon S3 in Northern Virginia. During part of the outage, the team could not update individual service status on its dashboard because the administration tool also depended on S3.
Draw the path from an application event to the dashboard a responder reads. A healthy-looking page can simply be stale. Record the timestamp of the last successful refresh and compare it with an independent service observation.
What would expose a stale status display?|Time since its last confirmed refresh|The color of its last badge|A successful request for the dashboard page|A reachable page can display an old result. A freshness signal asks whether the reporting path is still working.

1|When sign-in and response owners differ|Identity
A sign-in succeeds, but the account assigned to the outgoing response differs from the identity that completed authentication. That mismatch deserves review even when every HTTP request succeeded.
Use an opaque request reference and pseudonymous account labels. Check the principal established by the identity provider, the effective principal used by the service and the owner recorded by the response layer. Keep cookie contents and tokens out of these events.
A documented support delegation can change the effective principal. It needs an independently recorded approval and a clearly distinguished actor.
Confirm the application recorded the final owner after all delegations. If the mismatch is unexplained, preserve the affected time range and ask the identity team to assess containment and affected users.
Sign-in|request=K4 actor=A2 result=ok|=
Service|request=K4 effective=A2 delegation=none|=
Response|request=K4 owner=A2|request=K4 owner=B9
What makes the final response unexpected?|Its owner differs from the effective account|The user signed in successfully|The service used a request label|Ownership is the relevant relationship. Success at sign-in cannot establish who received the resulting data.
GitHub|Security report · 2021|A session reached another browser
GitHub described a rare race condition in backend request handling. An authenticated session could be associated with the browser of a different signed-in person. GitHub corrected the issue and invalidated earlier sessions as a precaution.
Separate the evidence that new requests behave correctly from the decision about existing sessions. A successful deployment answers the first question only partially. The response record should also name the affected period and how older sessions were handled.
Why consider sessions created before a fix?|Their ownership may still be uncertain|They all contain identical data|A deployment automatically renews every session|A fix changes future processing. Earlier state can persist until it expires or is invalidated.

2|Reading a database permission alert|Data handling
A catalog request reaches a database permission boundary. The alert links an ordinary search operation to a restricted data class, even though the database refuses the read.
Database audit events can carry a service identity, object class and decision. Pair those fields with a stable application operation. A denied operation is evidence that a control responded. It cannot establish that a query was injected or that records left the database.
An application release may introduce a reporting join under the wrong service identity. An incomplete permission migration can also generate denials.
Compare the requested data class with the service contract. Ask the database owner whether any related operation succeeded, and keep raw queries, search text and payment data out of tickets.
Catalog|request=C2 operation=search|=
Database|request=C2 role=catalog class=products|request=C2 role=catalog class=payments
Audit|request=C2 result=allow rows=12|request=C2 result=deny rows=0
What can the analyst conclude?|A restricted read was denied|Payment records were returned|A database injection was proven|The audit decision supports a denied operation. It supplies neither a cause nor proof of disclosure.
FTC|Regulatory case · 2003|Guess and the reach of a database query
The US Federal Trade Commission described a 2002 incident in which a visitor used SQL injection to read unencrypted payment card numbers in Guess databases. The agency announced a settlement in 2003. This describes the historical system.
Consider three controls separately. Bound parameters protect query structure. Limited database roles constrain what an application can read. Reducing stored card data limits potential exposure even if a read succeeds. Each control requires different evidence.
Which measure limits what a catalog account can read?|Restricting the database role to product views|Increasing log retention|Renaming the search form|A restricted database role controls the accessible data even when application behavior is unexpected.

3|A write during a read-only preview|Identity
A profile preview should show another perspective without changing account state. An audit entry showing a committed write in that mode needs an explanation.
A policy engine may report a denial while another component reports success. Join events on the same operation and compare the requested action, effective mode and durable result. Distinguish an update to the profile from an analytics event about the preview.
Preference tracking can write a harmless last-viewed timestamp. Confirm the affected record class before treating a generic write counter as a profile change.
Ask the service owner to reconcile the policy result with the committed record. Record the scope using internal references and include the affected business fields without copying their values.
Preview|operation=P6 mode=read_only|=
Policy|operation=P6 profile_write=deny|=
Audit|operation=P6 profile_changed=no|operation=P6 profile_changed=yes
Which fact justifies escalation?|The profile changed after a deny decision|A read-only preview opened|An event was counted|The durable result contradicts the policy for that same profile operation.
Meta|Incident report · 2018|Facebook’s View As feature
Facebook reported that several defects interacted in its profile preview feature. The result could compromise account access. The team disabled the feature temporarily, corrected the underlying problem and reset affected access tokens.
Review the capability of each component inside a preview, including components shared with an editing screen. A preview needs explicit read-only behavior across those boundaries. Keep a separate record for restoring users’ account safety after a defect is corrected.
What is the most useful design review question?|Do embedded components preserve the preview’s permissions?|Does the preview have a separate color scheme?|Is the profile page cached for a short period?|A component can retain behavior from an editing context unless the service enforces the preview restriction.

4|A browser reports a blocked script|Browser
A security policy report identifies a script the browser refused to run. Decide whether a release introduced an unexpected dependency and whether any execution occurred.
Group reports by page template, release, directive and enforcement mode. Keep a coarse source category instead of a full address. An enforced block and a report-only observation describe different outcomes.
A browser extension or a recently approved analytics change may create a similar report. An isolated event on one device has a different scope from repeated events across a new build.
Compare approved asset records with reports from the affected template. Check a privacy-safe rendering result from the release pipeline before deciding whether a page changed unexpectedly.
Renderer|view=V3 template=article build=52|=
Assets|view=V3 script=approved|view=V3 script=unlisted
Browser|view=V3 mode=enforce result=loaded|view=V3 mode=enforce result=blocked
What does the enforced block establish?|The browser prevented this load|The entire site was compromised|The script executed|A blocked load is a control outcome. Other evidence is needed to infer cause or broader impact.
WordPress|Security release · 2024|A fix in the HTML API
WordPress listed a cross-site scripting correction affecting its HTML API in the 6.5.5 release. A published security fix establishes that a defect was addressed. It does not say that a specific installation was compromised.
An editor preview and the published page can render the same stored text through different code. Keep a release inventory and compare the two renderers using an ordinary heading such as Research & Development. Record each result separately.
What would demonstrate that both renderers follow the intended rule?|The same text renders correctly in both views|An announcement of a new version|A screenshot of the editor alone|Release information and observed rendering behavior answer different questions.

5|An upload becomes available before review|Data handling
An upload service marks a file available while its scan result is still pending. Check whether the event describes a public release or a private staging step.
An object name can point to different versions over time. Join the upload record, scan decision and release event using the same version reference. A result for yesterday’s object cannot clear a replacement uploaded today.
Storage events can arrive out of order. A delayed copy of a completed scan may reach the log collector after a release notification.
Compare event times at the source and confirm the decision recorded by the release service. If a required review is missing, ask the owner to keep the object private pending a confirmed result.
Storage|version=F8 state=staged|=
Scanner|version=F8 verdict=clear|version=F8 verdict=pending
Delivery|version=F8 visible=yes|=
Which pairing matters most?|The verdict and visibility of the same file version|The upload name and browser version|The file color and download count|The approval applies to a particular object version. A reused name cannot establish that relationship.
AWS|Product example · GuardDuty|Following an S3 object through review
Amazon GuardDuty Malware Protection for S3 can scan newly uploaded objects in protected buckets. AWS describes publishing scan outcomes to EventBridge and optional tagging of the object with its scan status.
A document portal can use that outcome as one input to its release policy. Treat missing, skipped and inconclusive outcomes separately from a clear result. Access permissions and the decision to publish remain responsibilities of the portal.
What should the portal do when the result is missing?|Keep the file pending under its review policy|Assume a missing finding means a clean scan|Apply the last result from a different object|The absence of a finding cannot confirm that this object completed a scan.

6|An API returns a field outside its contract|Data handling
A profile API responds successfully but includes a private field class in a public representation. Ordinary success-rate dashboards may stay green.
Capture a response schema label, the caller’s permission class and a count of unexpected fields at the final serializer. Inspect the shape of the response without retaining personal values. Compare the observation with the contract for that exact API version.
A stale contract registry can flag a newly approved public field. A migration might also rename a harmless property without updating the registry.
Reconcile the field classification with the API owner. Distinguish a field available internally from one actually serialized into a response. Estimate affected responses by version and audience.
API|request=R4 audience=public schema=v3|=
Policy|request=R4 private_fields_allowed=0|=
Serializer|request=R4 private_fields_sent=0|request=R4 private_fields_sent=1
Which signal most directly describes disclosure risk?|A private field was serialized for a public audience|The API used version three|The database contains private information|The serializer records what was included in this particular response.
Google|API disclosure · 2018|Who could read a Google+ profile field?
Google’s Project Strobe review reported a Google+ API defect involving profile fields shared with another person but not made public. Some applications could receive data outside the intended audience. Google said it found no evidence of misuse of those profile data.
Represent the person, the connected application and the permitted audience as three distinct parts of the decision. Evidence that a person can view a field does not by itself authorize every application connected to that person.
Which additional decision matters for a connected app?|Whether the app may receive the particular field|Whether the user has a profile picture|Whether the request was fast|The person’s viewing permissions and the application’s delegated access need separate checks.

7|Certificate checks that miss a name|Integrity
An issuance report says all checks completed, yet the number of distinct names reviewed is smaller than the approved set. A simple job count can hide missing coverage.
Certification Authority Authorization, or CAA, lets domain owners indicate which authorities may issue certificates. For this example, compare the distinct expected names with the names covered by the completed policy checks. Retain opaque labels where names are sensitive.
Repeated retries inflate job counts. An inventory that stores aliases differently can also produce apparent gaps until the names are normalized.
Reconcile the expected set with the successful results. Ask the certificate owner to classify missing entries before assuming an issuance was unauthorized. Equal counts alone still need a membership comparison.
Order|batch=T9 expected=A,B,C|=
CAA|batch=T9 completed=3 names=A,B,C|batch=T9 completed=3 names=A,A,A
Summary|batch=T9 missing=0|batch=T9 missing=2
Why is a count of three insufficient?|Three checks can cover the same name|Each name requires exactly three certificates|Every retry changes domain ownership|The check must cover each expected member of the set.
Let’s Encrypt|Incident report · 2020|Repeated checks in a certificate order
Let’s Encrypt described a CAA rechecking bug in its certificate authority software. When multiple domains required rechecking, the implementation could repeatedly check one domain instead of covering all of them.
For any batch control, preserve the identifiers of completed items as well as the total. A useful reconciliation report identifies what was missed, which items repeated and which orders need follow-up.
Which evidence best demonstrates coverage?|The expected names matched individually to successful results|The number of worker threads|The total processing time|A one-to-one comparison catches duplicate work and omitted items even when headline totals agree.

8|A policy reports but never blocks|Browser
A release marked as enforced only generates report-only events. Read the mode before interpreting a Content Security Policy alert as a blocked action.
A report-only policy helps teams measure compatibility while preparing a change. Browsers can receive both a reporting policy and an enforced one. Match the policy identifier, response and directive so that a second policy cannot confuse the result.
A staged rollout may deliberately leave one group in observation mode. A cached response can also carry the previous policy.
Compare the intended deployment group with the final response metadata. Record the effective policy at the browser and distinguish a missing control from a completed block.
Release|group=B policy=S4 expected=enforce|=
Response|group=B policy=S4 mode=enforce|group=B policy=S4 mode=report_only
Browser|policy=S4 decision=blocked|policy=S4 decision=reported
What does the alert establish about S4?|Its observed mode differs from the release plan|Every script was blocked|No other policy exists|A report-only observation says what that policy would flag. Separate evidence is needed for an enforced block.
GitHub|Engineering example · 2013|Moving JavaScript out of inline handlers
GitHub described adopting Content Security Policy and moving page configuration and inline event handling into forms compatible with its policy. The engineering work involved changes to the application as well as the header.
A useful rollout record links a policy revision to the templates that changed. If reports cluster around one old template, assign the repair to its owner and verify the intended behavior before expanding the rollout.
Which detail connects a report with a repair?|The affected template and policy revision|The total number of browser tabs|The size of an unrelated image|An actionable report connects an observed browser decision to the code that generated the page.

9|A shared connection still has a reply|Integrity
A connection returns to a shared pool with unfinished work after a request is cancelled. This is a warning about isolation between callers.
A pool lets multiple operations reuse a connection at different times. Its release record should account for the previous reply. Correlate cancellation, cleanup and reuse eligibility using an opaque connection reference. Never include the response body.
A worker may record a pending reply just before retiring a connection. Confirm that it became available to a new caller before counting this as a failed handoff.
Ask the service owner to isolate connections with uncertain state. Review the affected worker version and any independent evidence of a mismatch between the next request and its response.
Worker|connection=L6 operation=cancel|=
Client|connection=L6 replies_pending=0|connection=L6 replies_pending=1
Pool|connection=L6 reusable=yes|=
Which combination needs attention?|A pending reply and a reusable connection|Cancellation by itself|A connection with a short label|Both conditions must coincide to indicate an unsafe handoff. They do not establish that another person saw data.
OpenAI|Postmortem · 2023|What happened after a cancelled request
OpenAI traced the March 20 ChatGPT outage to a bug in the asynchronous Redis client. Under certain cancellation conditions a reply could remain on a connection and reach another request. The report described exposure of some chat titles and possible exposure of limited billing information.
Review the unsuccessful path as carefully as the successful path. A completed cancellation needs an explicit outcome for the underlying connection. The incident record should distinguish users who could have been affected from cases with confirmed evidence.
Which design decision limits uncertainty after cancellation?|Retire a connection when its state cannot be established|Reuse every connection immediately|Record every private reply|Discarding uncertain state avoids handing it to the next caller without retaining sensitive response bodies.

10|When a connected service leaves no audit trail|Coverage
An integration still processes jobs, but the central log service has stopped receiving its audit records. A quiet dashboard may represent missing coverage.
Define the expected service, event family, responsible owner and reporting interval in the inventory. Compare an independent job counter with the last successful delivery for that same service. A heartbeat alone only verifies that the sender is alive.
A collector migration can move the events to a different dataset. Batch processing can also delay delivery until a reporting window closes.
Check collector health and delivery lag with the integration owner. Document the period that cannot be assessed and identify an independent record that covers it. Avoid describing unseen activity as clean.
Inventory|service=export audit=required|=
Worker|service=export window=H3 jobs=42|=
Collector|service=export window=H3 audit_events=42|service=export window=H3 audit_events=0
What makes the empty stream meaningful?|An independent source confirms activity in the same window|The dashboard has no red entries|The integration has a short name|The workload counter provides the missing denominator. Zero events means something different for an idle service.
GitHub|Incident report · 2022|Who owns an external integration?
GitHub’s investigation concerned stolen OAuth tokens issued to two outside integrators. Its response included coordinating with Heroku and Travis CI and notifying affected users. That work crossed organizational boundaries.
For each integration, document who grants access, who records its use and who can revoke it. An inventory with a product name alone leaves responders guessing where to find activity history and who can act.
What makes a service inventory useful during an incident?|Named owners for evidence and revocation|Alphabetical order|A count of public pages|A current responsibility map tells responders who can answer each question and take action.

11|A service is back but records are missing|Service health
The service health check passes after recovery. A reconciliation job still reports missing records from the last business window.
Recovery time measures how long restoration took. Recovery point concerns the age of recoverable data. Compare the latest verified record with a trusted checkpoint for each store. A successful page load measures neither completeness nor consistency.
A delayed read replica might briefly trail the restored source. A reporting job can also group records into a different time zone.
Check the authoritative store and the agreed loss window. Record the affected record classes, the last verified time and the owner of unresolved gaps before closing the incident.
Restore|run=R9 service=online|=
Agreement|run=R9 loss_limit_min=15|=
Ledger|run=R9 gap_min=4|run=R9 gap_min=50
What remains unresolved in the alert?|The data loss window exceeds the objective|The service never came back|The objective has no unit|The observed gap exceeds 15 minutes even though the service is responding.
GitLab|Postmortem · 2017|Restoring a repository is only one milestone
GitLab reported losing six hours of database changes, including issues, comments and merge requests. Git repositories and wikis were unaffected. These stores represented different parts of a developer’s work.
Build a recovery record around the business activity. One example is a change with a commit, a discussion and an approval. Verify each part against its own checkpoint and document any remaining gap in the final report.
Which evidence supports a complete recovery claim?|Reconciliation of both repository and discussion records|One successful repository read|A returning homepage|Different stores can recover to different points. A single successful read covers one part of the workflow.

12|A private response enters shared storage|Data handling
An origin marks a response private while an edge service records a shared cache write. Determine exactly which representation was stored.
Match the response reference, cache tier and content classification. A cache hit on a public style sheet is routine. A shared write of personalized HTML deserves review even if both requests share the same page name.
A proxy may cache a public shell and fetch private details separately. Some dashboards also combine browser-local events with shared edge activity.
Review the final classification and disposition at each tier. Preserve the reference and affected time range. A stored copy and a later read by a different person are separate findings.
Origin|response=E2 type=html class=private|=
Policy|response=E2 shared_storage=forbidden|=
Edge|response=E2 shared_write=no|response=E2 shared_write=yes
Which conclusion follows directly?|A shared write conflicts with the origin policy|A second person read the page|Every cached asset is private|The record confirms storage. Evidence of delivery is needed to establish a later disclosure.
Cloudflare|Product example · Cache Deception Armor|When a filename and content type disagree
Cloudflare documents a cache control that compares a requested file extension with the content type returned by the origin. A mismatch can keep an unsuitable response out of cache. The documentation also describes exceptions and interactions with cache settings.
Use this as one check in a broader cache policy. An ordinary HTML page can still contain personalized content even when its type is correct. Evaluate the audience, response directives and actual cache disposition together.
What remains unknown when the name and type agree?|Whether the response is appropriate for sharing|Whether a file type was returned|Whether an extension exists|Format consistency does not establish whether other users may receive the same content.

13|A component violates a browser rendering rule|Browser
After a UI update the browser starts recording Trusted Types errors in a single component. The first question is which rendering operation changed.
Trusted Types can require an approved typed value for certain sensitive DOM operations. A plain string reaching such an operation can cause a failure under enforcement. Keep a component name, build label and operation category. Avoid collecting the text being rendered.
A library update may introduce an incompatible rendering call while displaying entirely ordinary content. A report can identify a broken widget without establishing malicious input.
Compare the affected build with the previous one. Ask the component owner whether plain text rendering is sufficient. Check that the corrected widget renders normally under the intended policy.
Page|view=V8 component=summary|=
Policy|view=V8 trusted_types=enforced|=
Renderer|view=V8 result=rendered|view=V8 result=type_error
What is the most precise first finding?|A rendering operation failed under the enforced policy|The browser stored a new password|A script definitely executed|A type error is evidence about the operation and policy. It cannot identify the intent behind the content.
Google|Platform guidance · Trusted Types|Choosing how a browser inserts text
Google’s web.dev guidance explains how Trusted Types can restrict selected DOM operations and how applications can migrate existing rendering code. The browser can reject an ordinary string where a trusted value is required.
Consider an order summary containing a customer-supplied nickname. A text-only display can use a text operation. A formatted description needs an explicitly reviewed transformation and a different rendering contract. These two fields need different engineering decisions.
What is the simplest suitable rendering contract for a nickname?|Display it as text|Treat it as a full page template|Allow every markup feature|The field needs characters on screen. A text operation provides that behavior with less interpretation.

14|An attachment read has no matching case|Identity
A support-file access event does not match a case assignment or approved delegation. Reviewing the ticket history alone could miss the file activity.
Join the actor, case reference and file operation across the support application and storage audit trail. A separate file service may log activities under a different event family. Preserve the event reference and avoid copying private support material.
An approved escalation or automated redaction job may operate under a separate identity. Check the effective assignment at the time of access.
Ask the support owner to validate the business purpose and identity mapping. If the access remains unexplained, preserve the relevant audit events and involve the privacy team for scope assessment.
Ticket|case=C9 owner=team_A|=
Access|case=C9 delegated=no|=
Files|case=C9 reader=team_A result=read|case=C9 reader=team_B result=read
What warrants a closer look?|A different team read the file with no recorded delegation|The ticket has an owner|The file service recorded a read|The unexplained relationship between the assignment and the file event is the concern.
Okta|Incident report · 2023|The gap between case logs and file logs
Okta reported unauthorized access to customer support files. Its investigation initially focused on support cases. Additional evidence helped the team identify file-access events associated with the compromised account.
Document the event families generated by opening a case, previewing an attachment and retrieving a file. Verify that the central collection includes each family and that authorized responders can correlate them without republishing attachment contents.
Why include the attachment service in the evidence plan?|It can record reads separately from case views|Attachments can never contain private information|A case title includes every file action|A complete activity record may span multiple systems even when the user sees one interface.

15|Processing time jumps after a rule change|Service health
The request rate remains steady while a text-processing rule consumes much more CPU. Decide whether the timing change is connected to a release.
Compare processing time distributions for the same rule version and workload. The 99th percentile describes a slow tail that an average can hide. A matching rise in worker saturation and queue delay helps establish user impact.
A document import with unusually long records can change the workload even at a constant request rate. Compare document size bands and job classes.
Correlate the timing shift with the release history. Share the relevant version, affected worker pool and service impact with its owner. Use aggregated timings in the report instead of retaining submitted text.
Traffic|window=W5 requests=800|=
Rules|window=W5 version=12 p99_ms=18|window=W5 version=13 p99_ms=820
Queue|window=W5 backlog=3|window=W5 backlog=460
Which comparison is most informative?|Processing time and queue depth at similar traffic levels|The number of letters in the rule name|A lifetime average across every release|Holding workload roughly constant makes a release-related change easier to distinguish from ordinary demand.
Cloudflare|Postmortem · 2019|When a protective rule exhausted CPU
Cloudflare attributed its July 2 outage to a regular expression in a web application firewall rule. Processing consumed CPU across its network, interrupting service. The postmortem also discussed how the change was deployed.
Treat a rule as executable work with a performance budget. Compare a limited rollout with an unchanged group and agree on a rollback decision before expansion. A correct classification can still have an unacceptable operating cost.
What should accompany a rule’s correctness result?|Processing cost under representative workloads|The author’s time zone|Only the count of matched records|Correctness and computational cost are independent properties of a rule.

16|A private storage policy changes|Configuration
A storage audit record shows a policy change outside the approved release. Check whether the effective audience of the data actually changed.
A bucket policy is one layer of a storage decision. Organization and account controls can still restrict access. Compare the intended audience, resource-level change and effective access summary for the same resource.
A documented publishing workflow may intentionally release a separate set of public assets. A policy change that remains blocked by a higher-level control also has a different impact.
Confirm ownership and data classification with the storage team. If public access is unexpected, request a return to the approved policy and assess read activity separately from exposure.
Inventory|store=S2 class=private|=
Policy|store=S2 revision=8|=
Access|store=S2 public_read=no|store=S2 public_read=yes
What is the strongest evidence of an exposure window?|Effective public read access on a private store|A new revision number|A storage job completing|The effective decision matters more than a configuration change alone. Actual reads require their own evidence.
AWS|Product change · 2023|What new bucket defaults cover
Amazon S3 introduced stronger defaults for newly created buckets, including Block Public Access and disabled access control lists. Its announcement distinguished changes for new buckets from the settings of existing resources.
Split the inventory by resource age and creation workflow. Include older stores, restored environments and documented exceptions in a configuration review. A statement about the current default cannot establish the state of a particular bucket.
Which resource still needs its own evidence?|An older bucket created before the default changed|Only buckets named public|Only buckets created today|Existing resources may retain earlier decisions until an owner reviews them.

17|A retry creates another business effect|Integrity
Two requests refer to the same checkout. The application reports two completed purchases although the order has only one approved intent.
A retry repeats a delivery. Idempotency means repeating the same operation should preserve its intended effect. Compare the operation reference, approved order revision and count of durable effects. A second successful HTTP response can still describe the original result.
Two separate orders can share a customer and amount. A split shipment can legitimately create multiple records. Use the business operation and fulfillment model to define what counts as a duplicate.
Ask the payments owner to reconcile the provider ledger with the local order. Preserve reference numbers and the exact business outcome while excluding payment details.
Checkout|intent=I5 revision=3|=
API|intent=I5 attempts=2|=
Ledger|intent=I5 purchases=1|intent=I5 purchases=2
Which measurement points to a business integrity problem?|Two completed purchases for one unchanged intent|Two requests arriving|A repeated success status|Multiple attempts can be expected. Repeated durable effects for one unchanged intent require reconciliation.
Shopify|Engineering example · 2019|A payment request survives a retry
Shopify described a GraphQL payment service that records incoming requests and uses an idempotency key to recognize repeated work. Persisted progress helps the service recover when an earlier attempt ended without a clear reply.
Think about a checkout that loses connectivity just after payment. A retry should recover the earlier outcome for the same purchase. Track a business reference across processing stages and reconcile uncertain provider outcomes before repeating financial work.
What needs to survive an interrupted attempt?|The operation identity and its recorded progress|Only the color of the checkout button|Only the browser response time|Durable progress lets a service distinguish unfinished work from a completed payment whose reply was lost.

18|A recovery channel shares the failed dependency|Coverage
The customer portal is offline and the support directory becomes unavailable at the same time. The response team may have lost its way to reach affected users.
Map dependencies for the support process as well as the product. Compare the product health event, contact lookup result and availability of an independent communication channel. An incident can impair its own response process.
A directory migration can temporarily disable one lookup while an alternative remains available. A regional failure may leave another approved channel healthy.
Confirm that a verified recipient can receive an update independently. Use a public status message for general impact and a protected channel for account-specific information.
Portal|incident=J8 state=offline|=
Directory|incident=J8 lookup=unavailable|=
Support|incident=J8 alternate=ready|incident=J8 alternate=unavailable
What makes the communication failure more serious?|The independent communication route is also unavailable|The incident has a reference number|A status message uses plain language|The response process loses its fallback while the primary route is unavailable.
Atlassian|Post-incident review · 2022|When a site outage affects support
In a follow-up to its April outage, Atlassian described losing key contact information during site deletions. That loss delayed communication with affected customers. The review addressed communication and restoration as separate areas of work.
A dependency diagram should include the people and systems responsible for recovery. Give contact data a clear owner, access controls and a retention policy. A communication drill can use synthetic recipients to check independence without retaining unnecessary customer data.
Which exercise directly evaluates this dependency?|Deliver an update to a test recipient while the portal is unavailable|Open a support page during normal operation|Count help links on the homepage|An independent channel has to function under the same failure conditions that make the main channel unavailable.

19|A referrer contains more detail than intended|Browser
An outbound navigation includes a path or query where the privacy policy allows only the site origin. The alert should describe the kind of information shared without recording it again.
The Referer header can describe the previous page. Referrer-Policy influences how much of that address travels with a new request. Compare the destination boundary, effective policy and observed level of detail. Record categories such as origin, path or query.
A same-origin request can legitimately carry more detail. A redirect or a first-party service on a separate origin can change how a destination is classified.
Review the final destination and response policy. Ask the page owner whether personal information belongs in addresses at all. Preserve only the category of the unexpected disclosure.
Page|journey=D6 policy=origin_only|=
Navigation|journey=D6 boundary=cross_origin|=
Privacy|journey=D6 detail=origin|journey=D6 detail=path_and_query
Which field helps triage without collecting private text?|The category of referrer detail|The entire previous address|The contents of every query parameter|A category can show a policy mismatch without creating a second copy of sensitive information.
Mozilla|Browser change · 2021|Firefox 87 reduced cross-site referrer detail
Mozilla explained that Firefox 87 adopted a stricter default referrer policy. For cross-origin requests the browser generally trims the path and query, reducing information passed to other sites.
A marketing report may show less referral detail immediately after a browser change. Compare affected browser versions and destination boundaries before interpreting the change as broken logging or missing visitors.
What could explain a drop in recorded referral paths?|A change in the browser’s default privacy policy|All visitors stopped loading the page|The destination gained more permissions|A change in what a browser sends can change analytics without changing the number of visits.

20|A private field reaches the log pipeline|Data handling
A logging safeguard detects a sensitive field in an event that should carry only an outcome and request reference. The first question is where the safeguard intervened.
An application may redact a value before export, or the collector may catch it later. Join producer schema, redaction stage and delivery result. Record the field class and count without showing the original value in an alert.
A field name can be classified as sensitive even when the supplied value is already masked. Confirm the classification method and whether the safeguard acts before storage.
Follow the event through each permitted destination. Ask the logging owner to contain affected copies if necessary. Keep sensitive values out of support tickets, screenshots and investigation notes.
Producer|event=Z4 class=account_change|=
Privacy|event=Z4 sensitive_fields=1|=
Collector|event=Z4 result=discard_before_store|event=Z4 result=stored_unmasked
Which event changes the privacy assessment?|The collector stored an unmasked field|The producer recorded an account change|The event had a correlation label|A classification at input is a warning. Confirmed storage establishes a new location that needs review.
Twitter|Security disclosure · 2018|A separate copy in an internal log
Twitter disclosed that a bug caused passwords to appear unmasked in an internal log before normal password protection took place. The company described removing the affected data and reported no indication of breach or misuse in its investigation.
Draw the order of operations around sensitive input. Database protection cannot cover a copy created earlier in a logging path. Prefer a short list of allowed event fields and verify behavior during errors as well as successful requests.
Where should a logging privacy safeguard first apply?|When the application builds the event|Only after a report is shared|Only after a database backup|Preventing collection at the producer protects downstream destinations from unnecessary copies.

21|A release label moves without approval|Configuration
The package version exists in the registry, but a release label now points to a build outside the approved promotion record.
Publishing creates an artifact. Promotion decides which artifact a channel presents to consumers. Correlate the artifact version, channel, workflow identity and approval for the label change. A valid build alone cannot establish promotion authority.
An emergency rollback can deliberately move a label to an older version. A delayed approval feed can make the first audit event look incomplete.
Confirm the rollback record or promotion approval with the release owner. Reconcile the label and artifact digest with the approved destination and note which deployments consumed it.
Approval|release=L2 channel=stable version=4.2|=
Registry|release=L2 builds=4.2,4.3|=
Channel|release=L2 stable=4.2|release=L2 stable=4.3
What makes this a promotion alert?|The stable label differs from the authorized version|Two builds exist in storage|The label has a familiar name|An available build can be legitimate while the decision to promote it remains unapproved.
GitHub|Product change · npm · 2026|Separating publish and promotion permissions
GitHub announced an opt-in permission for managing npm distribution tags through trusted publishing. The announcement describes tag management as independent of direct publishing, allowing release responsibilities to be assigned separately.
Review the purpose of each automation identity. A workflow that prepares a candidate can have a different permission set from the one that changes the stable label. Record which workflow moved the label and the approval covering that decision.
Which responsibility can be assigned separately?|Changing a distribution tag|Choosing the package description font|Reading the public release title|A tag change affects what consumers receive and deserves its own authorization record.

22|An access change alters generated configuration|Configuration
A configuration generator suddenly emits repeated entries. The consumer rejects the new file even though the upstream job reported success.
A permissions change can alter which database rows a generator sees. Compare the change record, total rows, distinct logical entries and the consumer’s accepted capacity. Successful generation only establishes that a file was produced.
A planned data expansion can increase both total and distinct rows. Two entries with the same label may also represent different regions, so define the logical key before counting duplicates.
Keep the previous accepted version available. Ask the configuration owner to reconcile duplicates and confirm consumer acceptance in a limited release before restoring normal distribution.
Catalog|batch=B2 unique_features=30|=
Generator|batch=B2 rows=30|batch=B2 rows=60
Consumer|batch=B2 limit=50 result=accepted|batch=B2 limit=50 result=rejected
Which observation best explains this rejection?|The generated rows exceeded the consumer limit|The catalog contained thirty distinct features|The generator ran at all|The output exceeded the reader’s capacity even though the logical feature count stayed steady.
Cloudflare|Postmortem · 2025|A database permission change affected a feature file
Cloudflare’s November 18 report traced an outage to a database permissions change that led to duplicate entries in a generated feature file. The file grew beyond a limit in downstream software and was distributed across the network.
Define the contract from the consumer’s point of view. Check uniqueness, limits and compatibility before broad distribution. Record which readers accepted each revision so responders can separate a generation failure from a rollout failure.
Which gate would catch this class of problem before rollout?|Validate the generated file against consumer limits|Check that the file has a name|Confirm only that a database connection opened|The output contract connects an upstream data change with the limits of the software that reads it.

23|Account recovery reveals membership|Identity
A recovery flow sends different public responses for registered and unregistered identities. A privacy monitor flags the difference using two controlled test profiles.
A recovery system can make different internal decisions while presenting a consistent outward acknowledgement. Compare the public response category and disclosed field count from a scheduled quality check using synthetic accounts. Real phone numbers do not belong in this dataset.
A localization change can alter message text while preserving the same meaning. Compare semantic response categories for equivalent languages, channels and application versions.
Ask the identity owner to review the public contract separately from internal delivery. Check whether the received information reveals account membership or private profile details before assigning impact.
Fixture|run=Q3 profiles=synthetic locale=en|=
Member|run=Q3 public_reply=received|=
Other|run=Q3 public_reply=received|run=Q3 public_reply=unknown_account
Which comparison addresses membership privacy?|The outward replies for equivalent synthetic profiles|The size of the user database|The number of internal message queues|Different internal processing can be necessary. The outward reply is what reveals membership in this example.
OWASP|Web design guidance|What a password reset message can reveal
OWASP recommends a consistent public message and similar response times when people request a password reset. The site can privately send instructions to an eligible account while keeping membership information off the public page.
Treat the link between a person and a service as potentially sensitive on its own. Describe exactly which relationship became visible and keep separate records for identity disclosure, account activity and confirmed account compromise.
What should a report distinguish?|Disclosure of account association from control of the account|A phone number from its country code only|A browser tab from a window|Knowing that a person uses a service is a privacy issue with a different evidence requirement from unauthorized account use.

24|An API grant exceeds its approved scope|Identity
An automation job approved for reading a single project receives broader permissions. Review the grant record before drawing conclusions from an otherwise valid authentication event.
Authentication identifies the principal. Authorization controls the operation and resource that principal may use. Compare the approved owner, resource set and operations with the effective grant recorded by the authorization service. Do not collect the credential itself.
An approved maintenance window might temporarily require wider access. A stale permissions inventory may omit a documented change.
Confirm who approved the change and when any exception expires. Ask the owner to reconcile effective permissions and review activity history separately to see which operations actually occurred.
Approval|job=J3 project=P8 action=read|=
Grant|job=J3 project=P8 action=read|job=J3 project=P8 action=read_write
Audit|job=J3 observed_writes=0|=
What can be concluded from this record?|The grant is broader than approved|An unauthorized write definitely occurred|A valid identity proves the grant is correct|A permission is a capability. The activity record supplies separate evidence about use.
GitHub|Product release · 2022|Giving an automation job a smaller scope
GitHub’s original fine-grained personal access token announcement described a choice of more specific permissions and a scope tied to a particular account or organization. This example reflects the design described at launch.
For a reporting integration, write down the owner, permitted projects, necessary operations and review date. An inventory of grants can then be compared against a business purpose without copying or viewing secret values.
Which inventory field helps justify a permission?|The operation required by the job|The visual length of the secret|The theme selected by the owner|The job’s actual responsibility is the basis for a permission decision.

25|Two components disagree about an amount|Integrity
An API adapter accepts a money value, but the ledger sees a different amount after conversion. Check units and contract versions before deciding whether the change was deliberate.
Compare a normalized amount, currency and operation reference at the boundary and at the final write. A rupee amount and a paise amount require conversion before comparison. Preserve the unit in every stage of the record.
A documented fee, rounding rule or currency conversion can legitimately change a total. In this example the order has no fee or exchange step.
Ask the owner which representation the adapter expects. Reconcile the submitted order and ledger in the same unit, and hold uncertain accounting outcomes for review.
Order|order=O7 rupees=80 fee=0|=
Adapter|order=O7 expected_paise=8000|=
Ledger|order=O7 paise=8000|order=O7 paise=80
Which observation identifies the discrepancy?|The expected and stored amounts disagree in paise|The currency has two unit names|The order uses an identifier|₹80 corresponds to 8,000 paise. The comparison is meaningful once both amounts have the same unit.
Stripe|Engineering example · 2017|API compatibility across versions
Stripe described using ordered version changes to translate current API representations into forms expected by older clients. This is an engineering pattern for compatibility. The currency example here is a fictional application of that principle.
When a schema changes, record the meaning of each field in addition to its name and type. Preserve fixtures for supported versions. Compare the same business value after conversion and include missing and rounded values in the contract review.
Why can a valid numeric field still be wrong?|Two versions can assign different units to the same number|Numbers cannot appear in an API|Every older client rejects numeric fields|A schema can validate the type while the application interprets the units incorrectly.

26|Duplicate delivery or duplicate shipment?|Integrity
A payment notification arrives twice. Decide whether the system received a routine retry or actually queued a second shipment.
The delivery log counts attempts. The payment service records whether the underlying event was verified. The fulfillment system records what happened to the order. Join an opaque event reference with the order and count the final effects.
Some orders intentionally have multiple shipments. Confirm whether this order has one fulfillment group and whether the second record is a status update on the same shipment.
Reconcile the verified payment record with unique shipment references. If the order has more shipments than approved, refer it to fulfillment operations before treating a retry as a second purchase.
Provider|event=E5 deliveries=2 verified=yes|=
Order|order=O2 event=E5 expected_shipments=1|=
Dispatch|order=O2 shipments=1|order=O2 shipments=2
Which fact separates an ordinary retry from duplicate fulfillment?|Two shipments for a one-shipment order|Two notification deliveries|A verified provider notification|The business effect is the shipment. A notification can arrive multiple times for the same payment.
Stripe|Product guidance · Webhooks|Multiple deliveries of a single event
Stripe’s webhook documentation explains that an event may arrive more than once. It also describes situations where separate event records concern the same underlying object and event type.
A delivery record should support two questions. Has this event already been processed, and has this business transition already been applied to the order? Keep a durable processing decision and reconcile it with the downstream fulfillment record.
Why retain a business operation reference as well as a delivery reference?|Several records can describe one business change|Every delivery means a separate order|A delivery identifier proves a shipment arrived|Delivery tracking and business reconciliation operate at different levels.

27|A recovery change is missing verification|Identity
An account recovery workflow changes a second factor while the required independent verification is incomplete. The change record matters more than a count of unsuccessful prompts.
Link the recovery request, approved verification method and factor change by workflow reference. Record method categories and outcomes. Never include one-time codes, backup codes or recovery links in the alert.
A staffed recovery workflow may use an approved alternative verification method. Check that its evidence was recorded under the same case or a linked support record.
Ask the identity team to validate the authorization and independent notification. If verification cannot be established, follow the organization’s account protection process and preserve the decision history.
Recovery|case=H3 replacement=requested|=
Identity|case=H3 verification=confirmed|case=H3 verification=pending
Account|case=H3 factor=replaced|=
Which sequence deserves escalation?|Replacement completed while required verification was pending|A recovery request was opened|Verification completed before replacement|A completed security change with an unmet prerequisite is more significant than a request alone.
GitHub|Product change · 2023|Checking that a second factor still works
GitHub announced a follow-up prompt 28 days after two-factor authentication setup. Its purpose was to help users confirm their second-factor settings while they could still address problems.
Distinguish initial enrollment, a later usability check and account recovery in activity history. A user who cannot complete a follow-up prompt may need support. A completed factor change without the required approval raises a different concern.
What did the follow-up prompt help establish?|Whether the user could still use the configured factor|Whether every account had been compromised|Whether the user had changed employers|Enrollment records setup. A subsequent successful challenge provides evidence of continued usability.

28|Mail authenticates for the wrong domain|Configuration
A mail provider reports successful authentication but the result does not align with the domain a recipient sees. Read the identities as well as the pass indicators.
SPF evaluates an envelope identity and DKIM verifies a signing domain. DMARC requires at least one successful method aligned with the visible From domain. This simplified example assumes direct mail and distinct organizational domains.
A legitimate vendor change can leave mail signed under the provider’s own domain. Forwarding and mailing lists need separate analysis because they can alter authentication results.
Identify the approved sender behind the stream. Review the mail provider’s alignment report and compare affected messages with an unaffected stream. Omit recipients and message content from the sample.
Message|mail=M6 from=store.example|=
Signer|mail=M6 dkim=pass aligned=yes|mail=M6 dkim=pass aligned=no
Receiver|mail=M6 spf_aligned=no dmarc=pass|mail=M6 spf_aligned=no dmarc=fail
How can DKIM pass while DMARC fails?|The signing domain is unaligned and SPF provides no aligned pass|DMARC ignores all domain names|A pass always means the recipient opened the message|Authentication for one domain cannot establish alignment with a different visible sender.
Google|Provider guidance · Gmail|Sender identity in direct mail
Google’s sender guidelines for personal Gmail accounts describe authentication requirements for bulk senders and explain how direct mail must align the visible sender domain with an authenticated SPF or DKIM identity.
Consider receipts and newsletters sent through different providers. An aggregate organization-wide pass rate can hide one broken stream. Group results by sending service and visible domain, then compare the change with the provider rollout date.
Which breakdown would isolate one misconfigured vendor?|Sending service and visible domain|Average message length|Number of images in the email|A stream-specific comparison connects the alignment result to the system responsible for sending it.

29|Distinguishing a SOAP fault from a service outage|Service health
A SOAP integration reports failures while the network and gateway are healthy. A fault category and contract version can narrow the investigation.
An HTTP response confirms that a message crossed a boundary. A SOAP fault describes a problem in message processing. Compare contract version, operation family and sanitized fault class with the service’s supported version registry.
A client release may briefly mix two versions during rollout. A stale compatibility register can also flag a version that is still available.
Compare affected client groups with a healthy group using the same service. Request the version mapping and migration owner. Keep complete SOAP envelopes, signatures and attachments out of routine incident tickets.
Gateway|call=W6 transport=complete|=
Client|call=W6 contract=current|call=W6 contract=retired
Service|call=W6 result=accepted|call=W6 result=version_fault
What is the most relevant follow-up?|Compare client versions with the service support register|Assume a network outage|Collect every attachment|The service recorded a version fault after receiving the message. Compatibility is the strongest lead.
Salesforce|Lifecycle policy · SOAP API|A supported contract has an end date
Salesforce publishes a SOAP API end-of-life policy that distinguishes supported, unsupported and retired versions. Its table identifies versions 21.0 through 30.0 as retired and unavailable as of Summer 2025.
Keep the contract version with each integration owner and migration record. A review should account for infrequent clients such as monthly finance jobs. A day of successful requests may entirely miss those scheduled consumers.
Which client could an ordinary daily report miss?|A monthly process using an older contract|Every client that ran today|Only a newly registered browser|Coverage needs to span the actual schedule of the integration.

`.trim()

// Keep all original note IDs. Topic order determines what Previous and Next mean.
const baseNoteCount=lessons.length
const baseReferenceCount=resources.length
// Keep old links to detection and story notes valid. The eight retired slots are intentionally empty.
lessons.length=128
const investigations=detectionText.split(/\n\n+/).map((block,topic)=>{
 const [head,trigger,read,alternative,follow,...more]=block.split('\n')
 const [num,title,group]=head.split('|')
 const [org,kind,caseTitle]=more[4].split('|')
 const [q,a,b,c,why]=more[3].split('|')
 const [cq,ca,cb,cc,cwhy]=more[7].split('|')
 const events=more.slice(0,3).map(line=>{
  const [source,normal,flagged]=line.split('|')
  return {source,normal,alert:flagged==='='?normal:flagged}
 })
 const ref=resources.push({src:org,name:caseTitle,desc:kind+' · '+topics[topic].name,type:'Examples',url:caseSources[topic]})-1
 const id=lessons.length
 const sample=events.map(e=>e.source+'  '+e.alert).join('\n')
 note(title,trigger,['How to read the events',read],['What else could explain this?',alternative],sample,follow,q,[a,b,c],why,[37,ref])
 Object.assign(lessons[id],{topic,format:'detection',keywords:'SOC analyst logs alerts detection monitoring triage '+group+' '+topics[topic].name})
 note(caseTitle,more[5],['What this means for an analyst',more[6]],['Practice scenario',trigger],sample,follow,cq,[ca,cb,cc],cwhy,[ref])
 Object.assign(lessons[id+1],{topic,format:'story',keywords:'real world example case study '+org+' '+kind+' '+topics[topic].name})
 return {topic,num,title,group,id,org,kind,caseTitle,events,ref}
})
const lessonOrder=topics.flatMap(t=>lessons.filter(l=>l.topic===t.id).map(l=>l.id))
const pulseIcon=`<svg class="ico" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h5l3-9 4 18 3-9h5"/></svg>`
function lessonRoutes(t){
 const f=investigations[t.id]
 return `<div class="focusLinks"><a href="#note/${f.id}" aria-label="Detection for ${esc(t.name)}">${pulseIcon}Detection</a><a href="#note/${f.id+1}" aria-label="Real-world HTTP case for ${esc(t.name)}">${icon('book',16)}HTTP case</a></div>`
}
function sampleFields(e,alert){
 const other=(alert?e.normal:e.alert).split(' ')
 return (alert?e.alert:e.normal).split(' ').map(val=>other.includes(val)?`<span>${esc(val)}</span>`:`<mark>${esc(val)}</mark>`).join(' ')
}
function evidenceRows(f,alert){
 return verdict(f,alert)+f.events.map((e,i)=>`<div class="signalRow"><span class="eventNo">${sampleTime(f,i)}</span><span class="sourceLabel">${esc(e.source)}</span><code>${sampleFields(e,alert)}</code></div>`).join('')
}
function primarySource(f){
 return `<a class="evidenceSource" href="${esc(resources[f.ref].url)}" rel="noopener noreferrer" target="_blank">
 <span>${esc(f.org)} · ${esc(f.kind)}</span><b>Read source ${icon('link',16)}</b></a>`
}
function signalBox(f){
 return `<section class="signalBox" aria-label="Compare sample logs">
 <div class="signalHead"><div>${pulseIcon} Sample logs</div><div class="stage" role="group" aria-label="Log comparison">
 <button type="button" data-stage="normal" aria-pressed="false">Routine</button><button type="button" data-stage="alert" aria-pressed="true">Alert</button></div></div>
 <div class="stream" aria-live="polite">${evidenceRows(f,true)}</div>
 <div class="sampleCaption"><small>Fictional records · UTC · Changed fields are highlighted.</small>
 <button type="button" data-sample-copy aria-label="Copy displayed logs">${icon('copy',16)} Copy</button></div>
 </section>`
}
function bindSample(){
 const box=$('.signalBox')
 if(!box)return
 const f=investigations[lessons[current].topic]
 box.onclick=async e=>{
  const swap=e.target.closest('[data-stage]')
  if(swap){
   const alert=swap.dataset.stage==='alert'
   box.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b===swap)))
   box.classList.toggle('routine',!alert)
   box.querySelector('.stream').innerHTML=evidenceRows(f,alert)
   $('#signalExchange').innerHTML=signalExchange(f.topic,alert)
  }
  if(e.target.closest('[data-sample-copy]')){
   const text=f.events.map((e,i)=>sampleTime(f,i)+'Z  '+e.source+'  '+(box.classList.contains('routine')?e.normal:e.alert)).join('\n')
   try{await navigator.clipboard.writeText('Fictional sample logs\n'+text);toast('Sample logs copied')}
   catch{const selection=getSelection();selection.removeAllRanges();const range=document.createRange();range.selectNodeContents(box.querySelector('.stream'));selection.addRange(range);toast('Logs selected. Use your copy shortcut.')}
  }
 }
}
function newChapter(l){
 const f=investigations[l.topic],isAlert=l.format==='detection'
 return `<div class="contextLine">${isAlert?pulseIcon:icon('book',18)} ${esc(isAlert?'Detection · '+f.group:'Real-world example · '+f.org)}</div>
 <h1>${esc(l.title)}</h1>
 ${isAlert?'':primarySource(f)}
 ${beginner?simpleIntro(l):`<p class="lead">${esc(l.lead)}</p>`}
 ${beginner&&isAlert?'<div class="simpleHint">Choose <strong>Routine</strong> to see what usually happens. Choose <strong>Alert</strong> to see what changed. The highlighted words show the difference.</div>':''}
 ${isAlert?signalBox(f)+'<div id="signalExchange" aria-live="polite">'+signalExchange(l.topic,true)+'</div>':''}
 ${beginner?`<details class="extraNotes"><summary>${isAlert?'How to read the records':'Read the full account'}</summary><p>${esc(l.lead)}</p>`:''}
 <h2>${esc(l.partA[0])}</h2><p>${esc(l.partA[1])}</p>
 ${isAlert?`<h2>${esc(l.partB[0])}</h2><p>${esc(l.partB[1])}</p><h2>What to check next</h2><p>${esc(l.explain)}</p>`:''}
 ${beginner?'</details>':''}
 ${isAlert?'':webCase(l.topic)}
 <a class="relatedSignal" href="#note/${isAlert?f.id+1:f.id}">${isAlert?icon('book',23):pulseIcon}<span><small>${isAlert?'Real-world example · '+esc(f.org):'Compare fictional logs'}</small><strong>${esc(isAlert?f.caseTitle:f.title)}</strong></span><b aria-hidden="true">→</b></a>`
}
function applicationPanel(l){
 const f=investigations[l.topic]
 return `<div class="applied"><div>${pulseIcon} Detection in this topic</div><p>${esc(beginner?plainCards[l.topic].question:lessons[f.id].lead)}</p><div><a href="#note/${f.id}">Compare logs →</a><a href="#note/${f.id+1}">${esc(f.org)} HTTP case →</a></div></div>`
}
let signalFilter='All',signalQuery='',signalUnread=false
function signalPage(){
 main.innerHTML=`<section class="wrap page signalIndex"><a class="crumb" href="#home">← Topic library</a>
 ${titleSection('Web cases and detections','Choose a case to compare the same request before and after a fix. Open Detection to compare logs. The reports and guidance are public. The practice messages use fictional data.')}
 ${publishedCollection()}
 <div class="signalControls"><label class="field">${icon('search',18)}<input id="signalQuery" type="search" placeholder="Search cases, paths, sources or logs" aria-label="Search detection notes" value="${esc(signalQuery)}"></label><label><input type="checkbox" id="signalTodo" ${signalUnread?'checked':''}> Unfinished only</label></div>
 <div class="chips" id="signalChips"></div>
 <div id="signalResults"></div></section>`
 $('#publishedChoice').onchange=e=>$('#publishedSample').innerHTML=publishedPair(publishedHTTP[Number(e.target.value)])
 function draw(){
  const matches=investigations.filter(f=>(signalFilter==='All'||signalFilter===f.group)&&(!signalUnread||!completed(f.id)||!completed(f.id+1))&&match([f,topics[f.topic].name,lessons[f.id],lessons[f.id+1],webCaseRows[f.topic]],signalQuery))
  $('#signalChips').innerHTML=filters(['All',...new Set(investigations.map(f=>f.group))],signalFilter,'signal')
  $('#signalResults').innerHTML=`<div class="resultTally" role="status">${matches.length} of ${topics.length} topics</div>`+(matches.map(f=>{
   const t=topics[f.topic]
   return `<article class="signalEntry"><div>${art(t.art,t.color)}<h2>${esc(t.name)}</h2></div>
   <a href="#note/${f.id}"><small>${completed(f.id)?'✓ Completed':'Detection'} · ${esc(f.group)}</small>${esc(f.title)}</a>
   <a href="#note/${f.id+1}"><small>${completed(f.id+1)?'✓ Completed':'HTTP case'} · ${esc(f.org)}</small>${esc(webCaseRows[f.topic].title)}<span class="casePath">${esc(webCaseRows[f.topic].pair[0].method+' '+webCaseRows[f.topic].pair[0].path)}</span></a></article>`
  }).join('')||`<div class="empty"><h3>No matching topics</h3><button class="btn secondary" data-clear-signals>Clear filters</button></div>`)
 }
 draw()
 $('#signalQuery').oninput=e=>{signalQuery=e.target.value;draw()}
 $('#signalTodo').onchange=e=>{signalUnread=e.target.checked;draw()}
 $('#signalChips').onclick=e=>{if(e.target.dataset.signal){signalFilter=e.target.dataset.signal;draw();$('#signalChips [aria-pressed=true]').focus({preventScroll:true})}}
 $('#signalResults').onclick=e=>{if(e.target.closest('[data-clear-signals]')){signalFilter='All';signalQuery='';signalUnread=false;signalPage();$('#signalQuery').focus()}}
}


// The two interpretations depend solely on the displayed synthetic events.
const analystReadings=`
Request A7 reached the catalog and storage replied successfully.|A7 reached the catalog, then storage timed out. The gateway returned 503.
The response owner matches the effective account, A2.|The service used A2 but labelled the response B9, with no delegation recorded.
The catalog read product data within its normal role.|The catalog asked for payment data. Access was denied and zero rows were returned.
The read-only preview left the profile unchanged.|The profile changed despite a denied write. Reconcile the durable record with the policy event.
The approved asset loaded under the active policy.|The browser blocked an unlisted script on the article view. Execution is unconfirmed.
The visible object has a clear scan result for version F8.|Version F8 is visible while its scan is pending. Check the release decision and event ordering.
The public view returned no private fields.|One private field was sent despite a zero-field allowance. Confirm the classification and audience.
All three expected names have a completed check.|All three checks covered A. The required results for B and C are missing.
The browser enforced the expected S4 policy.|S4 reported a violation without enforcing the planned block.
The cancelled operation left no reply pending at handoff.|The pool marked L6 reusable with a reply outstanding. There is no evidence here of a subsequent read.
The collector received one record per job for this window.|The worker processed 42 jobs but the collector has no matching records for H3.
The four-minute gap fits the 15-minute recovery objective.|Service is online, but the recovery gap exceeds the agreed limit by 35 minutes.
The edge respected the private response and skipped shared storage.|The edge stored E2 despite its private classification. Check separately for later reads.
The summary component rendered with Trusted Types enabled.|The component reported a type error. An incompatible rendering change is one possible cause.
The case owner read the file under its own assignment.|Team B read a file assigned to Team A with no recorded delegation.
The rule ran in 18 ms at the 99th percentile and the backlog was small.|Traffic stayed at 800 requests, but processing time and the queue grew after the rule revision.
The private store remains unavailable for public reading.|Effective public read access contradicts the private classification. Actual access is unconfirmed.
Two attempts resulted in one purchase for the approved intent.|Two purchases were recorded for the same unchanged order intent.
The portal is offline, but an alternative communication route is ready.|The portal, contact directory and alternate support route are all unavailable.
The cross-origin navigation disclosed only the origin.|Path and query detail exceeded the intended origin-only disclosure.
The collector discarded a sensitive event before storage.|One sensitive field was stored unmasked. Check downstream retention and access.
The stable label points to the approved 4.2 build.|The stable label points to 4.3 while the approval names 4.2.
Thirty rows fit the consumer limit and match the distinct feature count.|Sixty rows for thirty distinct features exceeded the limit of fifty. The consumer rejected the batch.
Both synthetic profiles received the same public acknowledgement.|The public response distinguishes the unregistered profile from the registered one.
The effective grant matches the read-only approval.|Write access exceeds the job’s approval. No writes appear in this sample.
The ledger correctly recorded ₹80 as 8,000 paise.|The ledger recorded 80 paise for an ₹80 order. The stored amount is one hundredth of the expected value.
Two deliveries produced a single shipment for the order.|Two shipments were recorded where the order authorized one.
The identity check completed before the factor was replaced.|The factor changed while verification was still pending. Check for an approved alternate record.
An aligned DKIM pass satisfies the domain check.|The signature passed for an unaligned domain. No aligned SPF pass was recorded.
The service accepted a message under the current contract.|The message arrived, but the service returned a version fault for the retired contract.
`.trim().split('\n').map(s=>s.split('|'))
function verdict(f,alert){
 return `<div class="signalVerdict"><strong>${alert?'Review':'Routine'}</strong><span>${esc(analystReadings[f.topic][alert?1:0])}</span></div>`
}


function sampleTime(f,i){
 const spans=[[0,25,900],[0,35,67],[0,11,13],[0,56,82],[0,117,150],[0,3000,18000],[0,4,12],[0,1800,2400],[0,5600,5700],[0,7,9],[0,46000,78000],[0,12500,33000],[0,15,22],[0,11,19],[0,60000,81000],[0,60000,90000],[0,8000,9700],[0,4010,7000],[0,4000,6500],[0,75,102],[0,15,32],[0,42000,145000],[0,330,777],[0,300,850],[0,45000,85000],[0,12,30],[0,3110,7000],[0,30000,49600],[0,810,1010],[0,27,130]]
 return new Date(Date.UTC(2025,0,1,9,40,0,spans[f.topic][i])).toISOString().slice(11,23)
}

