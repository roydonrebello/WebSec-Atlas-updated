// Each chapter has an introduction and a set of concept, explanation, example and response fields.
const guideSource = `
0|What travels in an HTTP exchange?|Think of a library receipt. The request identifies the job, the response describes the result and an identifier helps match the two.
Request metadata|The method and target express intent. Headers describe preferences or the representation being sent.|A library kiosk asks for an English translation of a book summary. The language preference travels separately from the title.|Keep preferences separate from decisions about who may read the book.
Response content|The status describes the HTTP outcome. The body carries the representation selected by the server.|The kiosk receives a successful response containing a notice that the translation is pending.|Display the business state separately from the transport status.
Correlation|One user action can involve multiple services. A shared identifier connects their records.|A checkout receipt never appears. The same trace shows the loan succeeded and the printer failed.|Use opaque correlation IDs and keep personal details out of traces.

1|Which operations can safely repeat?|Safety concerns an intended state change. Idempotence concerns the effect of repeating the same operation.
Safe read|A read requests information. Incidental bookkeeping can still occur.|Opening a timetable twice adds two log entries but reserves no seats.|Keep bookings behind an explicit, authorized action.
Idempotent change|Repeating an identical operation has the same intended effect as doing it once.|Setting delivery to Tuesday twice leaves one delivery scheduled. The second response may have different metadata.|Express the desired final state and deduplicate associated notifications.
Non-idempotent action|Each accepted action can create an additional business effect.|A network retry produces two identical ticket orders.|Associate retries with one durable order identity and return its recorded outcome.

2|What can a cache reuse?|A response can be fresh, require a freshness check or be completely unsuitable for storage.
Fresh response|A cache can reuse a stored response while its freshness policy permits it.|A station changes a timetable. The old public copy remains visible for another minute.|Choose a lifetime that fits the cost of stale information.
Revalidation|A validator lets the origin confirm that a saved representation is still current.|The browser gets 304 and displays a saved logo. The empty response body is expected.|Keep validators specific to the selected representation and honor variation rules.
Sensitive response|An otherwise successful response can contain information that should never enter a cache.|A clinic displays a personal lab result on a shared device.|Set no-store for sensitive responses and clear application-managed copies on sign-out.

3|Three ways text changes in transit|A character may change representation several times without gaining confidentiality or trust.
Percent encoding|URL components represent some bytes with a percent sign and hexadecimal digits.|A museum link contains %20 between two words. The page shows a normal space.|Use a URL parser and encode each component in its own context.
Base64 encoding|This reversible alphabet represents bytes as text. Anyone with the text can recover the bytes.|A receipt service embeds a small image in a message. The longer text offers no privacy.|Apply access controls and encryption wherever the original bytes need protection.
Unicode normalization|Visually identical names can use different sequences of characters.|Two spellings of Café appear identical but receive separate inventory entries.|Define comparison rules per field and preserve display text where appropriate.

4|Three stages of account trust|Signing in, proving a second factor and restoring access each establish a different fact.
Initial authentication|The service checks whether a person controls an enrolled authenticator.|A customer signs in correctly but still needs permission to view a company invoice.|Keep identity and resource authorization as separate server decisions.
Multi-factor authentication|Distinct factors provide independent evidence of identity.|A banking app requires possession of a registered device and local user verification before a sensitive change.|Prefer phishing-resistant authenticators and record which assurance level was actually met.
Account recovery|A recovery process replaces lost proof with other approved evidence.|A traveler replaces a lost sign-in device. The old device remains registered by mistake.|Verify the recovery request, notify the owner and retire superseded authenticators.

5|What makes a session valid?|A browser can retain a cookie after the server has retired the session it refers to.
Creation and renewal|A session connects a sequence of requests to an authenticated state.|A guest cart becomes a member order. The old guest context should never inherit checkout privileges.|Renew the session identifier at authentication and privilege changes.
Idle and absolute expiry|Idle expiry limits inactivity. An absolute deadline limits total lifetime even during activity.|A dashboard refreshes in the background all afternoon while its owner is away.|Define meaningful activity and enforce both deadlines on the server.
Revocation|An explicit security event can end access before either timer expires.|After a lost-device report, an account page still shows the old laptop as active.|Retire affected server grants and propagate the change to dependent services.

6|What a JWT can establish|A readable claim, a valid signature and permission to act answer three different questions.
Representation|An ordinary signed token packages a header and claims in readable form.|A team includes medical details in a signed ticket, assuming signing has hidden them.|Minimize claims and use appropriate confidentiality protections for sensitive data.
Signature verification|A valid signature binds the protected content to a trusted key under an accepted algorithm.|A payroll service cannot verify yesterday’s tickets after an unplanned key change.|Use an issuer-specific verification policy with a coordinated key lifecycle.
Claim validation|The receiver must still decide whether the token was meant for this service and remains current.|A signed token issued for scheduling reaches payroll. Both services use the same identity provider.|Require the expected issuer, audience, time constraints and appropriate permissions.

7|OAuth and OpenID Connect roles|A sign-in screen may participate in several protocols. Identify who receives each result and why.
Delegated API access|OAuth lets a client obtain limited authority to call a resource service.|A calendar widget may read free times. It has no reason to edit invitations.|Grant the smallest necessary scope and check it at the resource service.
Identity assertion|OpenID Connect adds a statement about the authenticated user for a particular client.|A portal welcomes a returning user based on a verified ID token.|Use a maintained OIDC library and validate the issuer, audience, expiry and transaction binding.
Consent lifecycle|A grant may persist longer than the original sign-in screen.|An employee disconnects the calendar widget but its background sync keeps running.|Revoke the grant and retire stored authorization material when the connection ends.

8|How the types of SQL injection differ|These labels answer three questions. Where did information appear? When did the value become part of a statement? What part of the statement changed? One incident can have several labels. In-band results appear in the application, blind or inferential results leave indirect clues, and out-of-band results travel through another channel.
Error-based SQL injection|Database diagnostics reveal information about a statement whose structure was changed by data. This is an in-band issue when the detail returns in the application response.|A bookstore’s broken author report displays an internal table name in a database exception. That proves a disclosure. The engineering review separately confirms unsafe query construction.|Bind author names as values. Show a short reference number to readers and retain sanitized diagnostics in protected logs.
UNION-based SQL injection|An unintended combination of result sets adds unrelated records to ordinary output. It is another in-band form because the application itself presents the result.|A public course list includes staff-only rows. The incident report finds that a report builder combined two result sets outside the intended catalog query.|Use fixed statement templates with bound values and give the public catalog read access only to its own view.
Boolean-based blind SQL injection|The application reveals a true or false result through its behavior even though it never prints the underlying database value. Blind describes the missing direct result.|A booking page shows only “available” or “unavailable.” A review finds that an unrelated private condition influenced that answer. A normal change in seat availability alone would explain the same screen.|Keep the availability condition in application-owned SQL, bind all search values and apply the correct booking scope.
Time-based blind SQL injection|A hidden condition affects database work and therefore response time. Ordinary congestion, slow indexes and lock contention can produce similar delays.|An invoice service always returns the same receipt page. A postmortem traces a delay to unintended conditional work inside the statement. The delay by itself was inconclusive.|Use parameter binding for every value. Limit statement runtime to contain disruption and retain performance diagnostics.
Out-of-band SQL injection|An unintended database operation communicates through a separate service while the original page reveals little. This classification concerns the communication channel.|A report page looks normal, yet a database audit records an unapproved external interaction tied to the report. The investigation rules out the scheduled export service.|Use fixed queries, remove unnecessary database capabilities and restrict outbound communication to approved dependencies.
First-order SQL injection|A value becomes part of the SQL language during the same operation that receives it. The timing says nothing about how the outcome is displayed.|A surname such as O'Neil breaks a lookup because the application assembles a statement from text. Punctuation is legitimate customer data. The failure prompts a review of the query builder.|Bind the original name unchanged. Avoid rules that reject valid names or silently alter spelling.
Second-order SQL injection|A value is saved as ordinary data and later treated as statement text by a different operation. Correct storage alone cannot protect a later query.|The customer profile saves O'Neil correctly. A monthly reporting job later builds SQL from saved profile names and fails during statement parsing.|Bind values again in exports, background jobs and migrations, even when they come from a trusted database.
Stacked statements (batched queries)|An execution path accepts more than the single statement the application intended. Support for multiple statements varies by driver and configuration.|A reporting incident includes an unplanned write alongside the expected read. The audit confirms the reporting connection had excessive privileges.|Keep each operation in a fixed statement, disable unnecessary multi-statement execution and use a read-only reporting role.
Structural SQL injection|A value influences SQL grammar such as the selected column or sort expression. Ordinary value placeholders cannot stand in for identifiers.|A storefront accepts a friendly sort choice, but its old report builder treats that label as a database expression. The report no longer follows the approved ordering rules.|Map each public choice to a fixed expression maintained in code. Bind search terms and other data separately.

9|How a document query changes meaning|Document stores distinguish scalar data, structured conditions and executable expressions. A schema makes those roles explicit.
Operator injection|A client-controlled structure is treated as an instruction to the database filter.|A saved customer search expects one status label. The imported filter instead carries a comparison rule and the report covers extra statuses.|Accept a scalar status from an approved list and construct the filter on the server.
Expression injection|Some query engines support expressions. Risk appears when ordinary text becomes part of those expressions.|A dashboard treats a sales region as calculation logic and produces totals outside the chosen region.|Keep expressions developer-owned and disable unnecessary server-side scripting.
Type confusion|A collection, missing value or null can carry a different meaning from a string. This can also be a validation bug independent of injection.|An absent department causes a directory view to include every department.|Require explicit types and fail closed when a required scope is missing.

10|Where does text become an instruction?|The interpreter determines which rules apply. A filename, an option and a template variable each have a different job.
Operating system command injection|A shell treats part of a data value as command language.|A thumbnail service builds a shell command from a photo title. A routine title changes the intended operation.|Prefer an image library with typed arguments and avoid constructing shell commands.
Argument injection|Even without a shell, a utility can interpret data as a control option.|A document converter reads a customer label as a formatting choice and changes output behavior.|Fix program options in code and pass only validated values through a suitable API.
Template injection|A rendering engine evaluates user text as part of the template itself.|A greeting printed on gift cards is evaluated as a template instruction instead of appearing literally.|Keep the template fixed and pass the greeting as a variable with context-appropriate escaping.

11|Three XML processing risks|Separate the document’s structure, the resources the parser can access and the work needed to expand the document.
XML markup injection|Data becomes part of the document structure during construction.|A publisher’s title containing an ampersand breaks an export because the exporter joins raw text.|Use an XML serializer to create text nodes and validate the final document against its contract.
XML external entities (XXE)|An XML processor can resolve references outside the submitted document. This may expose data or cause unintended network activity.|A payroll import unexpectedly depends on a file outside the approved exchange directory.|Disable external entities and unnecessary DTD processing, and isolate the parser from unrelated resources.
Entity expansion|A small document can require substantially more memory when references are expanded.|A catalog import fits under the file-size limit yet exhausts a worker during parsing.|Bound expanded size, nesting and processing time as well as incoming bytes.

12|How access policies make decisions|A permission may depend on a job, a property of the request or a relationship to a record.
Role-based access (RBAC)|A role groups related permissions for a job function.|A support representative can review returns while only a manager approves large refunds.|Define a permission matrix and remove obsolete roles when responsibilities change.
Attribute-based access (ABAC)|Policy evaluates properties of the actor, resource and environment together.|An on-duty clinician can view protected records only at an assigned facility.|Use verified attributes, reject missing values and record the policy decision.
Relationship-based access (ReBAC)|Authority follows an explicit link between a person and an object.|A project editor loses access when removed from the team that owns a document.|Check the current relationship at each operation, including downloads.

13|Whose object is this?|IDOR describes unsafe direct references. BOLA describes missing object-level authorization in an API. The same disclosure can fit both descriptions.
Horizontal access failure|A person receives another person’s record despite both having the same role.|One student sees a classmate’s transcript inside the correct student portal.|Limit record selection to objects the signed-in student may access.
Cross-tenant access failure|A shared service loses the organization boundary separating customers.|Two companies use invoice number 17. The billing service returns the other company’s invoice.|Include the verified tenant in database selection, cache keys and authorization.
Indirect object access|A derivative such as an export carries the original object’s sensitivity even when served elsewhere.|A revoked project member can still receive an automatically mailed project report.|Recheck current permissions when generating and delivering derivatives.

14|Action, field or whole object?|Permission to see one record does not imply permission to change it, approve it or read every field.
Broken function-level authorization (BFLA)|A restricted operation is available to the wrong role.|A clerk’s account can approve a refund reserved for supervisors.|Enforce the operation permission at the service performing the change.
Excessive data exposure|A response contains properties outside the reader’s entitlement.|A staff directory sends salary details even though its screen shows only job titles.|Build a role-specific response containing only authorized fields.
Mass assignment|Automatic binding writes client-provided fields that the service should control.|A routine contact update also changes a membership tier because the full account object was saved.|Accept a narrow update model and authorize sensitive changes independently.

15|Three ways a workflow loses integrity|Write down what must always be true. Then distinguish a missing transition, a stale decision and a duplicate effect.
Workflow bypass|The service accepts a later state without establishing its prerequisite.|A warehouse releases an order while payment is still pending.|Allow shipment only after a verified transition into the paid state.
Time-of-check to time-of-use race|A decision is made using state that changes before the action commits.|Two shoppers are each promised the last seat because both reservations use the earlier seat count.|Reserve and decrement atomically with a constraint on remaining inventory.
Duplicate processing|A repeated delivery of the same event creates multiple effects. It can happen minutes apart.|A delayed refund notification is delivered twice and the customer receives two credits.|Store a unique business operation ID with the change and return its previous result on repeats.

16|Where cross-site scripting happens|Reflected and stored describe how content reached a page. DOM-based describes where it became executable. A saved project title can be both stored and DOM-based.
Reflected XSS|The application includes request data in its immediate response in a context where the browser can treat it as code.|A search page builds a results heading from the current search text. An incident review finds the browser interpreted part of the heading as active content. Nothing was saved.|Use the framework’s escaping for the exact output context. Render search text as ordinary text.
Stored XSS|The application retains content and later renders it unsafely. The reader may be a different person with different privileges.|A project title is saved on Monday. The shared dashboard displays the title on Tuesday, and a browser security report flags active content in the title area.|Apply safe rendering at every destination including administrative views. Sanitize deliberately supported rich text.
DOM-based XSS|Browser-side code sends an untrusted value to an API that interprets it as active markup or script.|The server returns a plain project title in JSON. A dashboard component then interprets the saved title as HTML. This also qualifies as stored XSS.|Use textContent for plain titles. For rich HTML, use a reviewed sanitizer and restrict risky DOM APIs with Trusted Types where supported.

17|What the browser can share|An origin combines scheme, host and port. CORS tells a browser which other origins may read a response.
Public cross-origin reads|A service deliberately exposes a public representation to many origins.|Any school website can display a public weather feed. The feed contains no account-specific data.|Separate public and personalized responses and document their sharing policy.
Credentialed cross-origin reads|A trusted web client may need to read responses associated with the current user.|A university dashboard displays a student’s timetable from a separate service.|Allow only approved exact origins, handle credentials deliberately and authorize the student on the server.
Preflight and cache variation|The browser may ask about methods and headers before the actual request. A cache must preserve origin-specific response differences.|A shared cache returns a partner’s CORS header to the university dashboard and the browser blocks the read.|Return appropriate variation headers and enforce authorization on the actual operation.

18|Which action did the user intend?|Cross-site request forgery concerns a browser sending an authenticated action without adequate proof that the user intended it. Reading the answer is a separate issue.
State-changing CSRF|A service treats automatically included identity information as proof of approval.|A preferences system records an address change with a valid account cookie but no evidence of an approved form submission.|Use framework CSRF protections, validate origins where applicable and avoid state changes on safe methods.
Login CSRF|The sign-in flow connects the browser to an unintended identity.|A household shopping laptop displays another account after sign-in, and a new shopping list is saved to the wrong profile.|Bind the login transaction to the initiating browser and show the active account clearly.
Client-side CSRF|Trusted front-end code derives a sensitive operation from untrusted navigation data.|A dashboard’s navigation helper issues a settings change when the customer expects to open a read-only view.|Use a fixed set of navigation actions and require explicit confirmation for changes.

19|How framing affects user intent|Clickjacking is a form of interface redressing. The key issue is whether the user understands which control will receive a click.
Embedded action|A sensitive control appears inside a surrounding interface that gives it a misleading meaning.|A person believes they are closing a help panel, yet a consent action receives the click.|Restrict framing with CSP frame-ancestors and require clear confirmation for sensitive actions.
Overbroad partner trust|A legitimate integration can expose more framed surfaces than intended.|A reseller needs an embedded public quote, but the same embedding policy includes account administration.|Limit embedding by page and approved ancestor. Keep account changes in a trusted top-level view.

20|How server-side request forgery shows up|SSRF occurs when untrusted input steers a server’s request beyond its intended destination. Visibility of the result and timing are separate dimensions.
Direct or visible SSRF|The calling application displays part of the unintended response.|A news preview shows an internal service notice in place of an article summary.|Use an approved destination policy, restrict service network access and expose only validated preview fields.
Blind SSRF|The server makes the unintended request but returns no remote content to the person who initiated the task.|A notification page reports only “queued.” A later network audit attributes an unapproved outbound connection to the notifier.|Limit outbound access at the service boundary and retain destination categories with job identifiers.
Deferred SSRF|A saved destination is used later by a scheduled worker whose permissions may differ from the original service.|An overnight importer contacts a retired partner destination after ownership of the address has changed.|Reapply destination policy at execution time and run import workers with minimal network privileges.

21|Three decisions about an uploaded file|A filename, a parser’s interpretation and the way content is served may each tell a different story.
Type mismatch|The declared file type differs from the representation a decoder finds.|A file labeled as a profile photo is actually a document.|Accept only required formats and decode them using a maintained, isolated media service.
Unsafe processing|Complex formats can trigger expensive or unintended behavior while being converted.|A small compressed floor plan expands beyond the preview worker’s memory budget.|Limit decoded dimensions, memory and processing time before publication.
Unsafe delivery|A file accepted as data is later interpreted as active content in a trusted origin.|An attachment opens inside the customer portal as an interactive document with the portal’s origin.|Serve untrusted files from an isolated origin with explicit media types and suitable disposition.

22|Path traversal or an access failure?|Two people can receive the wrong invoice for entirely different reasons. First distinguish where the file lives from who is entitled to read it.
Path traversal|The final filesystem location falls outside the intended storage area.|An archive extractor writes a document outside the assigned import directory.|Constrain extraction to an isolated root, enforce safe path resolution and reject escaping entries.
Link resolution failure|A name inside an approved directory points somewhere outside it.|A migration leaves a link from the catalog to a private archive. A name-only check approves the link.|Use filesystem operations that enforce directory boundaries during access and restrict links.
Object authorization failure|The correct file is inside the approved directory, but the requester lacks permission.|A billing service finds the intended invoice and delivers it to a different customer.|Resolve a server-owned file ID through a permission check for the current account.

23|What happens when data becomes an object?|Decoding reconstructs values. Trust also depends on the permitted object types, business meaning and freshness.
Unsafe object reconstruction|A deserializer can instantiate types whose behavior goes beyond simple data.|A preferences import activates application behavior during loading, before ordinary field validation.|Prefer a data-only format with explicit schemas and fixed permitted types.
Business data tampering|A structurally valid object contains decisions the service should have made itself.|A restored shopping cart carries a discount that the customer no longer qualifies for.|Recalculate sensitive values from authoritative records at checkout.
Stale signed state|Authenticity alone cannot establish that a previously valid object remains current.|A signed expense approval still refers to an older amount after a revision.|Bind approval to a specific version, amount and validity period.

24|Where API contracts drift|A service contract describes what clients may send and receive. An inventory records which deployments still promise that behavior.
Request schema drift|Different versions disagree about required fields or permitted values.|An older checkout accepts a blank currency and a downstream service assumes dollars.|Specify units, required values and rejection behavior in a versioned schema.
Response schema drift|An internal record acquires fields that an automatically generated public response also exposes.|A new reviewer comment becomes visible on public product pages.|Maintain explicit response models with separate public and internal fields.
Retired version drift|A legacy deployment outlives the policy or owner that maintained it.|A partner migration ends while the old export service continues sending daily files.|Track owners, consumers and retirement evidence for each deployed version.

25|Three responsibilities of GraphQL resolvers|A single operation can read many records through different relationships. Each decision needs both a permission rule and a cost boundary.
Object access|A resolver must limit records to the viewer’s authorized scope.|A shared project displays a private task belonging to a separate workspace.|Apply tenant and object policies at every data access layer.
Field access|Permission to see an object can cover only some of its fields.|A public speaker profile includes an internal contact number in its response.|Return only fields authorized for the viewer and purpose.
Query cost|The cost depends on related records, list sizes and resolver work.|A summary dashboard loads thousands of historical events for a single number.|Set cost and pagination limits, batch bounded reads and use dedicated aggregates.

26|What changes during a live connection?|A WebSocket stays open while the person’s rights, subscriptions and session can change.
Connection trust|A browser connection needs both an expected origin and an authenticated identity.|A help widget connects from an unapproved embedding site.|Validate browser origins and establish authenticated connection state.
Message authorization|A connection alone gives no entitlement to every channel or action.|A customer chat receives internal staff notes from a shared channel.|Authorize each subscription and action against the current participant list.
Stale authorization|Access may end while the transport remains connected.|A removed team member continues receiving project updates until refresh.|Propagate revocations and end unauthorized subscriptions promptly.

27|What can a webhook prove?|Source authenticity, business validity and delivery count require separate checks.
Unverified sender|A message may resemble the provider’s format without evidence of origin.|A shipment update matches the schema but lacks a valid provider signature.|Follow the provider’s verification process before changing shipment state.
Untrusted upstream data|An authentic provider can return unsuitable or inconsistent values.|A payment notification is genuine but lists a different currency from the order.|Validate transaction identity, amount and currency against local records.
Duplicate or late delivery|Providers often retry events and delivery order can vary.|An older pending event arrives after a successful payment.|Record event IDs and enforce valid business state transitions.

28|What HTTPS protects|A secure channel requires a suitable protocol, an authenticated peer and protection of later traffic.
Protocol negotiation|Peers agree on compatible cryptographic settings.|A retired kiosk cannot agree on a supported TLS version after a platform upgrade.|Upgrade the client and maintain a documented minimum protocol policy.
Peer authentication|A client verifies that the certificate belongs to the requested service.|An invoice app receives a valid certificate for a different service and stops.|Use platform hostname and chain validation and correct the service identity.
Transport scope|Protection ends at each TLS termination point.|The public connection is encrypted, but the link from the gateway to billing carries sensitive data in clear text.|Protect internal hops and limit access to termination infrastructure.

29|Why certificate checks fail|A certificate needs an appropriate identity, a valid chain and a valid time window.
Name mismatch|The requested hostname falls outside the certificate’s covered identities.|A new booking domain shares a server with the main portal but has no matching certificate.|Provision a certificate for the intended service names before traffic moves.
Incomplete trust chain|The client cannot build a path to an accepted trust anchor.|After renewal, some browsers reject the service because an intermediate certificate is missing.|Deploy the appropriate intermediate chain and use maintained trust stores.
Validity window|The client’s time is outside the certificate’s valid period.|A certificate goes live a day early and kiosks report it as not yet valid.|Coordinate renewal overlap, clock synchronization and expiry alerts.

30|Which property does the system need?|Choose a tool by whether recipients need to compare data, recover it privately or verify who authorized it.
Cryptographic hash|A digest summarizes bytes. Comparing it with an independently trusted digest detects change.|An archive download has a different SHA-256 digest from its signed release record.|Keep the comparison value in a trusted channel and investigate mismatches.
Authenticated encryption|An authorized recipient can recover the content and detect modification.|A clinic must retrieve private referrals and reject corrupted copies.|Use a maintained authenticated encryption library with managed keys and proper nonce handling.
Digital signature|A verifier can check whether a trusted signing key authorized particular bytes.|A web hosting service checks the publisher’s signature before deploying an update.|Protect the signing key and bind the signature to release identity and version.

31|Key lifecycle problems|A key needs an owner, a narrow purpose and a planned retirement.
Exposure|A secret travels into a system with a wider audience.|An operations report accidentally includes a service credential.|Revoke exposed credentials, remove unnecessary copies and prevent future logging.
Excessive scope|One compromise can affect many unrelated services when they share a key.|An image resizer and a payroll exporter use the same service identity.|Separate identities and grant each only the required operations.
Rotation gap|A new version exists while consumers still depend on the previous one.|An archive job cannot read older reports after premature key retirement.|Track key versions and migrate protected data before removing necessary decryption capability.

32|How CSP policies differ|Content Security Policy lets a site declare what a browser may load or execute. The policy’s mode matters when reading a report.
Report-only policy|Violations produce reports while the browser permits the action under this policy.|An analytics change produces warnings and the dashboard keeps working.|Review reports with release owners and address legitimate dependencies before enforcement.
Enforced policy|The browser blocks activity prohibited by the active policy.|A new chart widget stops rendering because its script lacks approval.|Authorize required code narrowly and maintain safe rendering practices.
Nonce or hash authorization|The page explicitly identifies approved scripts by per-response authorization or exact content.|A static help page changes a bundled script but its approved digest still describes the previous release.|Update hashes during release or generate fresh unpredictable nonces per response.

33|What each browser header controls|Connection upgrades, media interpretation and compatibility are different browser decisions.
HSTS|A remembered HTTPS policy upgrades later insecure navigations to the covered host.|A bookmark uses an older insecure address and the browser upgrades it before sending a request.|Deploy HTTPS consistently and confirm subdomain readiness before extending coverage.
MIME type enforcement|The nosniff directive limits browser guessing and blocks certain script and style type mismatches.|A stylesheet is delivered as plain text after a storage migration and no longer loads.|Set the correct Content-Type and keep nosniff enabled.
Legacy XSS filtering|Older browser heuristics behaved inconsistently and modern browsers have largely retired them.|An old compliance report awards credit solely for a legacy XSS filter header.|Base current controls on safe rendering and a maintained CSP.

34|Two kinds of browser privacy policy|One controls what navigation context leaves a page. The other limits which features a document may use.
Referrer Policy|The policy limits how much of the referring URL accompanies a request.|A medical portal links to a public help center. The referral should omit the private appointment path.|Choose an appropriate referrer policy and keep private data out of URLs.
Permissions Policy|The top-level document can restrict powerful browser capabilities available to embedded pages.|A map needs location access while a neighboring help widget needs none.|Delegate capabilities narrowly and retain user permission prompts where required.

35|Which browser boundary is involved?|These policies work together but apply to different participants in a browsing relationship.
COOP · opener isolation|A document can separate itself from incompatible windows in other browsing context groups.|A finance dashboard opens in a separate group and its old popup callback stops working.|Choose an opener policy compatible with approved sign-in flows.
COEP · embedding rules|A document can require eligible cross-origin resources to opt into embedding.|A dashboard enables require-corp and an unapproved chart image disappears.|Coordinate resource permissions with each provider before enforcement.
CORP · resource policy|A resource declares where other origins may load it in no-cors contexts.|A private chart restricted to the same origin disappears from an external dashboard.|Choose the narrowest appropriate resource policy and retain server-side access checks.

36|Where trust changes hands|A trust boundary appears whenever data, authority or responsibility changes between participants.
Client to service|A user interface expresses intent while the service owns the business decision.|A store displays an old discount after the promotion ends.|Calculate final prices and eligibility from current server records.
Service to worker|Background jobs can run later under a different identity.|A scheduled export executes after its requester leaves the company.|Retain job ownership and recheck entitlement when sensitive work begins.
Organization to provider|A third party operates under different controls and retention rules.|A support integration receives an entire customer profile to route one message.|Transfer only the required fields and document deletion and incident duties.

37|Where software integrity can fail|Trust needs to survive component selection, the build and delivery to users.
Component risk|A legitimate dependency may be outdated or no longer maintained.|A document viewer relies on a library that stopped receiving fixes.|Maintain a component inventory and an upgrade owner.
Build integrity|A release may contain inputs outside the reviewed source revision.|Two builds of the same change include different dependencies.|Lock resolved inputs and produce provenance in a controlled build environment.
Distribution integrity|The delivered artifact can differ from the approved release.|A regional mirror serves a package whose digest differs from the signed release manifest.|Verify trusted signatures and version information before installation.

38|What failure should leave behind|Failures affect confidentiality, permission decisions and the consistency of completed work.
Verbose exception|An internal diagnostic is returned to a person who needs only a recovery message.|A payment error displays service names and database details.|Show a safe explanation and store a redacted diagnostic under a reference ID.
Fail-open decision|A missing policy decision becomes permission.|A document view stays available during a policy service outage.|Default sensitive access to denial and provide a clear retry path.
Partial completion|A multi-step operation stops after only some effects are committed.|A refund updates the balance while the ledger entry remains missing.|Use transactions or durable recovery steps with reconciliation.

39|Which records help an analyst?|An alert needs enough context to distinguish intent, an enforcement decision and the resulting effect.
Missing outcome|A request record shows that someone asked for a change but omits what happened.|Support sees a role-change request and cannot tell whether privileges changed.|Record the actor, target, decision and committed result with a correlation ID.
Sensitive logging|Diagnostic detail exposes data beyond its intended audience.|A customer-service log stores a full medical form alongside a validation error.|Allow only necessary fields and restrict retention and readership.
Noisy alert|A rule triggers on routine behavior without enough context to prioritize it.|A scheduled archive generates the same volume warning each night.|Compare with an approved schedule, owner and expected volume while retaining unexplained deviations.

40|What an authorization record covers|A service owner, a data owner and an external supplier may have different responsibilities.
Ownership boundary|An organization may control a storefront while another company controls payments.|A retailer asks for an internal review. The hosted payment provider has a separate assurance process.|Record named owners and the exact systems covered by their approval.
Data handling boundary|Permission to review a service does not automatically authorize copying personal information.|A support case includes an unredacted customer invoice in its evidence folder.|Use synthetic examples and document access, retention and deletion duties.

41|How reliable is an architecture map?|A map is most useful when each connection has an owner and evidence of its current purpose.
Declared dependency|The approved design describes how a component should be used.|The architecture diagram lists a single identity provider for all business units.|Attach the design date and the accountable owner to the map.
Operational dependency|Current service records describe what production actually relies on.|An outage review reveals a payroll sync still depends on a retired integration team.|Reconcile approved operational records with the diagram and assign ownership.

42|What an HTTP record can establish|Separate network delivery, application decisions and lasting effects before describing an incident.
Transport result|A successful exchange establishes that a component responded.|A gateway returns 202 when it queues a transfer. No money has moved yet.|Keep acceptance and completion as distinct states.
Committed effect|A durable business record establishes which action took effect.|A client times out while the ledger shows a completed debit.|Correlate the transaction ID with the ledger and reconcile uncertain outcomes before retrying.

43|How to interpret coverage|A framework category describes a family of risks. Evidence applies to a specific requirement, system and date.
Category coverage|Broad categories help group related responsibilities.|A report marks access control complete because the user interface has role labels.|Attach concrete requirements and accountable services to each category.
Evidence coverage|A conclusion has the scope of the evidence behind it.|Only the payroll application has a current access approval record. The companion reporting service remains unassessed.|Separate verified, unknown and inapplicable items with scope and dates.

44|What makes a finding useful?|An owner needs to know what happened, who could be affected and which outcome would demonstrate a fix.
Observed condition|A factual statement names the component and the recorded outcome.|A support export contained employee phone numbers outside the approved field list.|Describe the field category and policy without including actual numbers.
Impact and uncertainty|Potential consequences need to be distinguished from confirmed harm.|The export reached an internal mailbox. The team has no evidence of external disclosure.|State known recipients, possible exposure and unresolved questions separately.
Acceptance criterion|A concrete end state gives the remediation owner a clear target.|Support still needs ticket identifiers but personal phone numbers should be absent from exports.|Agree on an explicit output schema and a responsible service owner.

45|Which kind of severity is being discussed?|A technical score, business impact and response priority can differ even for the same issue.
Technical severity|CVSS uses defined metrics to describe characteristics and consequences of a vulnerability.|A vendor advisory includes a base score for its standard deployment.|Retain the scoring version, vector and assumptions with the rating.
Business risk|Data sensitivity, business dependence and exposure affect the local consequence.|The same software supports a public brochure and an employee benefits service.|Prioritize using the actual deployment, affected population and existing safeguards.
Response urgency|Time-sensitive events can change the order of work.|A benefits enrollment deadline increases the cost of an outage this week.|Name the decision owner and record the immediate protections and permanent repair date.

46|What counts as a lasting repair?|Separate immediate containment from correcting the cause and protecting the behavior over time.
Containment|A temporary change limits impact while engineering work continues.|A team pauses an incorrect customer export.|Document the owner, operational trade-off and expiry of temporary controls.
Root cause correction|The service changes the rule responsible for the unsafe outcome.|A shared export builder now selects only columns authorized for the reader’s role.|Place the policy in the common service that generates each export.
Regression protection|An automated expectation guards the repaired behavior over future releases.|A new private profile field does not appear in the approved support export fixture.|Maintain synthetic fixtures for each role and track expected field sets in version control.

47|When is a remediation complete?|A code change, a release record and evidence of restored behavior answer different questions.
Implemented|The team has changed a component but its deployment may be pending.|A corrected billing build exists while two regions still run the previous release.|Track rollout status per affected environment.
Verified|Current evidence supports the agreed acceptance criteria.|An approved release report shows the expected billing policy and successful reconciliation in both regions.|Attach dated evidence and identify any remaining limitations.
Risk accepted|An accountable owner agrees to carry a documented residual risk for a period.|A legacy service stays on a temporary restriction until its replacement launches.|Record the decision, safeguards, review deadline and owner separately from repaired issues.

48|Why HTTP components lose alignment|Request smuggling involves components disagreeing about where a request ends. A parsing error alone cannot establish that another user was affected.
Message framing disagreement|Two components assign different boundaries to the same incoming data.|An edge service records one completed transaction while the application records a different message boundary on the same connection.|Use consistent maintained parsers and reject ambiguous framing at the first boundary.
Protocol translation disagreement|A gateway converts between HTTP versions and the receiving service interprets the resulting boundaries differently.|After a gateway migration, connection errors cluster around converted requests.|Use supported conversion paths with strictly validated framing and consistent connection handling.
Response misassociation|A loss of alignment can cause the wrong response to be associated with a request. This is a possible consequence.|A shared gateway returns an order confirmation belonging to a different transaction. A separate cache defect could also explain the symptom.|Retire uncertain connections, preserve correlation records and investigate affected data promptly.

49|Which source establishes identity?|A destination host, an externally visible URL and a client address may each come from different trusted configuration.
Host header trust|A request’s host identifies a destination. It is unsafe as the sole authority for public application links.|Account notifications contain the staging hostname because links inherit request metadata.|Use an approved canonical origin per tenant and reject unknown hosts.
Forwarded identity trust|A proxy may provide original connection details that an application cannot observe directly.|A compliance log records every visitor as the same gateway after a proxy change.|Accept normalized forwarding metadata only from configured trusted proxies.
Tenant routing confusion|A name can select a tenant without proving that the current person belongs to it.|A rebranded customer portal resolves to the wrong workspace.|Validate host mappings and enforce the authenticated tenant independently.

50|Cache poisoning and cache deception|Ask whether the wrong content entered a shared cache or private content entered a cache that should never have stored it.
Web cache poisoning|A cache stores an unintended representation and serves it to other requests treated as equivalent.|A region-specific maintenance message becomes the public homepage worldwide because the cached representation ignores region.|Ensure every response-changing input participates in cache selection or remove it from shared responses.
Web cache deception|The cache treats personalized content as reusable while the application considers it private.|A private account page is stored under a public asset policy and reused for another reader.|Limit shared caching to known public content and honor private or no-store rules.
Stale authorization|A previously appropriate cached copy outlives the permission that justified it.|An internal report remains in an application cache after an employee changes teams.|Tie access decisions to current permissions and retire sensitive cached copies on changes.

51|How a response loses its structure|Headers are structured metadata. Problems arise when a value changes a field boundary or the boundary of the whole message.
HTTP header injection|Data intended for one header is interpreted as additional metadata.|A multiline attachment label unexpectedly changes the response’s header set.|Use framework header APIs that reject control characters and validate each field by its grammar.
HTTP response splitting|A more extensive framing error causes a recipient to interpret one intended response as multiple messages.|A legacy intermediary records more responses than the origin intended to produce and loses transaction alignment.|Use maintained HTTP libraries, forbid raw message construction and close connections on framing errors.

52|Where the DOM accepts active content|A component’s final rendering operation determines whether a browser treats a value as text or as active instructions.
HTML interpretation|A DOM operation parses markup in a value that was meant for display.|A chat preview interprets a message as page elements while the conversation itself displays ordinary text.|Use text nodes for plain content and a maintained sanitizer for approved rich text.
Script-capable destinations|Some browser APIs treat values as code or addresses of executable resources.|A widget loader turns a saved theme preference into a script location.|Map supported themes to fixed local modules and keep executable sources developer-controlled.
Trusted Types policy gap|A typed value is trustworthy only if the policy producing it enforces meaningful rules.|A migration wraps all legacy markup in one permissive policy and the original risk remains.|Restrict policy creation, review conversions and enforce supported destinations with CSP.

53|How prototype pollution affects objects|JavaScript objects may inherit values. The origin of the change and the later use of an inherited value are separate concerns.
Client-side prototype pollution|A browser component accidentally changes defaults inherited by unrelated objects.|Importing a dashboard layout changes the display preferences of newly created widgets.|Use schema-defined fields, safe merge libraries and maps for arbitrary keys.
Server-side prototype pollution|An unsafe object operation alters shared inherited values inside a running service.|One document import changes formatting defaults for later customers on the same worker.|Avoid uncontrolled recursive merges, isolate request state and use own-property checks for important decisions.

54|Which browser data deserves trust?|Messages cross windows. Stored values cross time. Neither provides a fresh permission decision.
Cross-window messaging|A message event includes an origin and a source window that the receiver can validate.|Two partner widgets send similar events and a checkout panel accepts the wrong sender’s status.|Require an exact expected origin, a known window and a valid message schema.
Persistent local storage|Origin-scoped values can outlive a login and are accessible to scripts in that origin.|A shared computer shows the previous customer’s saved draft after account switching.|Avoid sensitive persistent data and clear user-specific drafts on account transitions.
Session storage|Tab-scoped data usually survives reloads and remains accessible to scripts on that origin.|A checkout tab restores an outdated shipping choice after a refresh.|Treat browser state as a convenience and revalidate important choices on the server.

55|Where a navigation can go wrong|The destination of a redirect and the relationship between two windows are independent design decisions.
Open redirect|A trusted application sends someone to an unapproved destination based on an untrusted choice.|The help center’s return link leaves the organization’s approved support sites.|Use named destinations mapped to known routes and validate external destinations explicitly.
Opener relationship|A newly opened page may retain a relationship with the original window.|A third-party guide opens from payroll and can influence the parent window unexpectedly.|Use opener isolation for unrelated sites and tightly scope any necessary communication.

56|What a SAML service must trust|Federation involves a trusted issuer, a protected assertion and a particular sign-in transaction.
Issuer trust|A signed statement is useful only when its issuer is approved for the organization.|An acquired business has a separate identity provider whose roles have different meanings.|Maintain trusted metadata per tenant and approve role mappings explicitly.
Signature coverage|The application must use the exact assertion whose integrity was verified.|A document contains several identity elements and the account mapper reads a different one from the verifier.|Use a maintained SAML library that returns only verified, schema-appropriate claims.
Audience and freshness|An assertion applies to an intended recipient during a limited window.|A finance assertion reaches the travel portal after a federation change.|Validate recipient, audience, time bounds and transaction correlation where applicable.

57|What sign-in incident labels mean|These categories describe different identity risks. A cluster of failed logins alone does not establish its cause.
Credential stuffing|Previously exposed sign-in details from one service create risk for accounts elsewhere.|A customer learns that a password shared between a retailer and a forum appeared in a breach report.|Support unique passwords, compromised-password screening and phishing-resistant authentication.
Password spraying|An incident affects many identities that share a small set of weak password choices.|An internal review links account lockouts across departments to a common weak password policy.|Block commonly used passwords, monitor identity-wide risk and provide strong authenticators.
MFA fatigue|Repeated unexpected approval requests can pressure people into a mistaken approval.|An employee reports repeated sign-in prompts during a meeting with no active login.|Make unexpected requests easy to deny and report, limit prompts and prefer phishing-resistant methods.

58|What recovery screens can reveal|Privacy concerns whether a person’s membership becomes visible. Recovery integrity concerns who may regain control.
Account enumeration|Different outward outcomes disclose whether an account exists.|A patient portal’s response publicly confirms that a person is registered at a clinic.|Provide consistent public wording and comparable handling while communicating privately with verified owners.
Recovery destination error|The service delivers recovery information to a channel the owner no longer controls.|A former work address remains the recovery contact years after a person changes jobs.|Require verification for destination changes and alert the previous verified channel.

59|Where the session lifecycle failed|The labels describe a problem at sign-in, loss of control during use or acceptance of an already consumed proof.
Session fixation|A context established before sign-in gains authenticated privileges without being replaced.|A kiosk’s shared guest context remains the same after a customer signs in.|Issue a fresh session at authentication and discard superseded state.
Session hijacking|An unauthorized party gains effective control of an existing authenticated context.|An account owner reports changes attributed to an active device that is no longer under their control.|Protect session material, support prompt revocation and require fresh verification for sensitive changes.
Replay|A system accepts a previously valid proof again outside its intended use.|A one-time account approval appears as accepted twice in the audit history.|Bind proofs to their purpose and consume single-use approvals atomically.

60|Which language interprets a lookup?|Directory services and XML documents use different grammars to locate records. Correct handling for one does not transfer automatically to the other.
LDAP filter injection|Text changes the logic of a directory search filter.|A department label is treated as part of the directory’s selection rule and unrelated people appear.|Use a filter builder with LDAP filter value escaping and fixed search scope.
LDAP distinguished name injection|A name changes the structure of an LDAP location rather than the search condition.|A department called Sales, East is recorded under the wrong branch because punctuation is treated as structure.|Use a distinguished-name builder with the correct component escaping.
XPath injection|Data changes an expression that selects nodes in an XML document.|A school report generator returns the wrong class after a label becomes part of its selection expression.|Use constant XPath expressions with bound variables or typed document traversal.

61|When a spreadsheet interprets text|CSV specifies field boundaries. The spreadsheet importing it decides whether each field is text, a number or an expression.
Formula injection|A spreadsheet evaluates an exported text field as a formula.|A customer note intended as literal arithmetic becomes a calculated value on an invoice export.|Prefer typed spreadsheet cells set to text and apply a consumer-specific safe CSV export policy.
Field boundary errors|Incorrect quoting changes which text reaches each spreadsheet cell.|A company name containing a comma shifts the following fields into the wrong columns.|Use a CSV serializer for delimiters and quotes, then address formula interpretation separately.

62|Template source or template data?|Server-side template injection occurs when user content becomes instructions for a rendering engine. A template that simply displays too much data has a different problem.
Direct template injection|The renderer compiles input as part of the template during the current operation.|A card preview evaluates a customer’s greeting as a template expression.|Compile trusted templates only and provide greetings as data variables.
Stored template injection|Saved text becomes part of a template during later rendering.|A scheduled newsletter interprets a saved campaign description as template language days after approval.|Keep stored content separate from template source in background renderers too.
Excessive rendering context|A legitimate template can read more information than its purpose requires.|A receipt template receives an entire customer record including internal support history.|Pass a narrow view model containing only receipt fields.

63|Why pattern matching can become expensive|The size of the input is only one factor. The matching engine and the number of candidate interpretations also matter.
Exponential backtracking|A matcher revisits rapidly multiplying combinations before deciding a pattern does not match.|A document classification worker spends most of its time rejecting an almost valid label.|Choose unambiguous patterns or a suitable linear-time engine and bound runtime.
Polynomial backtracking|Several overlapping matching choices can cause work to grow much faster than input length.|An import service slows sharply as the length of ordinary description fields increases.|Use structured parsers for complex formats and cap total validation work per job.

64|What is included and how is it used?|File inclusion involves loading content into an interpreter or rendering engine. Reading a file as bytes has different consequences.
Local file inclusion (LFI)|A renderer includes an unintended file from storage it can already reach.|A regional storefront renders an internal maintenance template in the public footer.|Map template choices to approved local files and isolate sensitive storage.
Remote file inclusion (RFI)|A renderer accepts external content as template or program source where the platform permits it.|A remote branding service supplies content interpreted as part of a server template.|Disable remote source inclusion and deploy reviewed templates through a controlled release.

65|Where information escapes|A disclosure can come from runtime diagnostics, published configuration or a response containing excessive detail.
Diagnostic disclosure|Technical failures become visible outside the operations team.|A customer receives a full database exception in a support email.|Return a safe reference number and keep redacted details in restricted logs.
Configuration exposure|Deployment settings widen access beyond the intended audience.|An internal reporting dashboard inherits a public publishing setting.|Apply private defaults and require an explicit owner for public exposure.
Overly broad response|A response includes sensitive fields unnecessary for the current task.|A public event page receives organizer addresses alongside venue details.|Use purpose-specific projections and minimize fields at the service boundary.

66|How storage grants work|An object can become available through a container policy, a delegated link or a downstream copy.
Public container policy|A rule on a collection can expose every object within it.|A marketing image collection begins receiving confidential campaign drafts.|Separate public and private storage and block unrestricted policies by default.
Overbroad signed link|A link grants access within its signed operation, resource and time limits.|A temporary invoice download remains usable well beyond the support appointment.|Issue narrowly scoped, short-lived grants after checking entitlement and plan revocation.
Downstream copy|Expiration ends future authorized retrieval but cannot recall already downloaded data.|A contractor retains an exported report after the link expires.|Minimize exported data and agree on handling and deletion obligations.

67|How a domain outlives its service|A dangling reference is a lifecycle problem. Actual unauthorized control requires separate evidence.
Dangling DNS record|A domain record remains after the underlying hosting resource is retired.|A campaign subdomain still points at a discontinued publishing service.|Coordinate DNS and hosting retirement under one change record.
Subdomain takeover|An unauthorized party gains effective control of content served through an organization’s subdomain.|Customers report unrelated material on a former events site and the provider confirms a change of control.|Require ownership verification, retire stale bindings and review trust delegated to related domains.

68|Which resource reaches its limit?|Availability problems can involve processor time, occupied capacity or a budget charged by an external provider.
Compute exhaustion|A small unit of work can trigger disproportionate processing.|A large report recalculates several years of statistics for each viewer.|Precompute aggregates and set per-job work budgets.
Capacity exhaustion|Waiting work can occupy a finite pool even when the processor is idle.|A slow supplier ties up all checkout worker connections.|Set deadlines, bound queues and reserve capacity for essential operations.
Cost exhaustion|Legitimate service calls can generate unsustainable variable charges.|A notification retry loop consumes the month’s messaging allowance.|Deduplicate notifications and set provider budgets with escalation thresholds.

69|When valid actions create unfair outcomes|A feature can follow its individual rules and still violate a business limit across time or accounts.
Inventory hoarding|Temporary reservations deny other customers a fair chance to purchase.|Most appointment slots remain held without completed bookings.|Expire holds promptly and use equitable allocation rules.
Incentive abuse|Rewards are credited without the qualifying business outcome.|A loyalty scheme awards credit even after every qualifying purchase is refunded.|Tie rewards to settled transactions and reverse credits when eligibility ends.
Workflow amplification|One permitted action has excessive downstream effects.|Repeated status changes generate hundreds of reminders for one customer.|Group related changes and enforce recipient-level delivery limits.

70|What trust does a script receive?|Third-party code loaded into a page can share its privileges. Its source, exact bytes and isolation each matter.
Dependency change|A supplier can modify what a remote script does independently of the application release.|A marketing update begins collecting additional checkout fields.|Review capabilities, minimize exposed data and isolate optional integrations.
Subresource integrity (SRI)|The browser compares supported resources with an expected cryptographic digest.|A CDN serves a newer library version and the browser rejects it because the hash changed.|Pin reviewed static assets and coordinate digest updates with releases.
Runtime dependencies|A digest protects the specific resource it names. Other content may load separately.|An approved analytics loader brings in another script outside the release inventory.|Limit allowed sources and track secondary dependencies or use an isolated frame.

71|When hidden state becomes observable|Cross-site leaks concern indirect clues about another origin’s state even when its content remains unreadable.
Timing side channel|Processing duration varies with sensitive state. Network noise can produce similar variation.|A partner widget takes noticeably longer for enrolled customers because it prepares a private report.|Separate private processing from cross-origin resources and reduce state-dependent work in public responses.
Browser event side channel|An observable load outcome differs depending on a private condition.|A membership badge behaves differently when a private profile exists, revealing membership to an embedding site.|Restrict cross-site embedding and keep externally visible outcomes consistent.

72|What each assurance stage delivers|A security review has a purpose, an accountable owner and a decision at the end.
Planning and ownership|The organization defines assets, risk questions and responsibilities.|A payroll owner wants assurance that salary exports remain restricted during a migration.|Agree on data handling, accountable teams and success criteria.
Evaluation and reporting|Reviewers explain what existing evidence establishes and where uncertainty remains.|A release report documents role checks but omits background exports.|Record evidence gaps separately from confirmed defects and assign follow-up owners.
Remediation and closure|Owners demonstrate that the agreed outcome is in place.|The payroll service now applies the same approved export policy to scheduled jobs.|Retain release evidence, remaining exceptions and a dated closure decision.

73|Which document answers which question?|Organizations use different references for control requirements, engagement governance and organizational assurance.
OWASP ASVS|A versioned set of application security requirements supports development and assurance.|A product owner wants a precise requirement for protecting sensitive application logs.|Record the version, selected requirements and evidence owner.
PTES governance|Its engagement terminology helps stakeholders describe responsibilities and reporting expectations.|A supplier agreement lacks a named recipient for sensitive reports.|Document authorized recipients, communication arrangements and acceptance criteria.
NIST guidance|Organizations use NIST publications to connect security objectives, responsibilities and evidence.|A governance team wants comparable assurance records from several business units.|Choose the publication appropriate to the decision and document local applicability.

74|Who owns each decision?|A click often passes through several components. Each component can enforce only the decisions it understands.
Client and web server|The client renders options while the web tier routes traffic and serves representations.|A pricing page still shows a retired subscription because a cached front end is old.|Make stale options harmless and align cache lifetimes with releases.
Application service|The service understands the current user and business rules.|A customer selects the old plan but sales for that plan have closed.|Check current eligibility and return an understandable alternative.
Database|Durable constraints protect rules that must survive concurrent changes.|Two orders are committed at once for the last numbered ticket.|Enforce uniqueness and transaction boundaries for the underlying reservation.

75|How browser languages interact|The same characters have different meanings inside a document, a style rule and executable code.
HTML structure|The parser builds elements and text nodes from markup.|A review containing formatting symbols changes the surrounding page layout.|Render plain reviews as text and sanitize permitted markup.
CSS presentation|Style rules affect what appears prominent, obscured or clickable.|A customized theme hides the cancellation fee on a confirmation page.|Limit customization to approved design values and protect critical disclosures.
JavaScript behavior|Scripts update the document and manage interactions.|A component treats a translated label as executable rendering instructions.|Use fixed functions with data arguments and context-safe rendering APIs.

76|Which request headers are trustworthy?|Headers describe the client’s request. Their origin and the decision they inform matter more than their names.
Accept and Content-Type|Accept describes preferred response formats. Content-Type describes the body being sent.|An app requests a JSON reply while uploading a multipart form.|Select a supported decoder independently of the requested response type.
Origin and Referer|Browser context can help establish where a request originated, subject to privacy and protocol rules.|A privacy policy removes referral details from a legitimate visit.|Use documented origin checks where relevant and retain independent authorization.
Authorization|This header carries proof presented to a service. Presence alone establishes nothing.|A gateway sees an authorization header intended for a separate application.|Validate the proof for the intended service and redact it from logs.

77|Reading instructions in a response|Browsers interpret different fields at different stages of a response’s lifecycle.
Content-Type and disposition|The server identifies the representation and suggests whether to show it or download it.|An expense report intended as a PDF arrives as a generic file.|Set the verified media type and an appropriate attachment policy.
Cache-Control and Vary|One field governs reuse and the other identifies request headers that distinguish representations.|A French reader receives an English brochure from a shared cache.|Align cache variation with content negotiation and exclude private results.
Location|A response can identify a new resource or direct a browser to a new destination.|A newly created invoice points to a staging domain in its response.|Construct destinations from approved production origins and resource identifiers.

78|Where a cookie travels|Cookie selection considers the host, path, transport and site context. Authorization remains a server responsibility.
Host and domain scope|A host-only cookie is limited to its host. A domain cookie can include subdomains.|A company shares one domain across payroll and a separate events site.|Prefer host-only authentication cookies unless broader scope is specifically required.
Path scope|Paths influence browser delivery but do not isolate applications sharing an origin.|An organization assumes that two URL folders provide independent browser security boundaries.|Use separate origins for applications requiring isolation.
Secure, HttpOnly and SameSite|These flags address transport, script access and cross-site delivery respectively.|A sign-in integration loses browser state after a cross-site return despite using HTTPS.|Choose SameSite for the intended flow and keep Secure and HttpOnly on sensitive cookies.

79|What does valid input mean?|A value may be correctly formatted yet inconsistent with business rules or outside a user’s authority.
Syntax and type|A field must match its expected representation.|An import sends the word “five” where a numeric quantity is required.|Use typed schemas with predictable validation errors.
Business meaning|Individually valid values may form an impossible combination.|A hotel departure date falls before the arrival date.|Validate relationships and permitted ranges before committing a booking.
Authority|A well-formed choice may still belong to a different person.|A delivery request refers to another customer’s saved address.|Resolve the address within the current account’s authorized records.

80|How a text value becomes markup|Encoding is specific to the destination. A later transformation can change how a previously safe value is interpreted.
HTML text encoding|Special characters are represented so the browser displays them literally.|An author writes “A & B” and the article displays the original phrase correctly.|Use automatic template escaping for text nodes.
Markup injection|Untrusted text changes the page structure even if no script runs.|A biography is rendered as headings that make part of the profile resemble an official notice.|Render plain text by default or sanitize to a narrow rich-text policy.
Repeated decoding|Another decoding step changes which characters reach the renderer.|A preview looks correct while the published version reinterprets escaped formatting as markup.|Document the data representation at every handoff and encode for the final context.

81|Which cryptographic choice fits the data?|A file fingerprint, a password verifier and a retrievable account record have different security needs.
MD5 and legacy checksums|MD5 lacks the collision resistance needed for modern security decisions.|An old archive lists MD5 alone as proof of publisher approval.|Use authenticated release metadata and a modern digest.
SHA-256|A modern digest can establish equality against a trusted reference but is deliberately fast.|A release service checks file bytes against a digest in a signed manifest.|Use a trusted reference and reserve dedicated password hashing for passwords.
Password hashing|A salted, resource-intensive verifier makes guessing costly without storing the original password.|A login service only needs to decide whether the supplied password matches.|Use a maintained password hashing implementation such as Argon2id with appropriate parameters.
Reversible encryption|An authorized service may need to recover original data later.|A shipping service needs the actual delivery address to print a label.|Use authenticated encryption, restricted key access and a deletion schedule.

82|What protects the sign-in page?|A secure login starts before the first credential is entered and continues after authentication.
Transport negotiation|The browser and service must agree on a supported secure protocol.|A corporate kiosk cannot open the sign-in page after retirement of an obsolete TLS version.|Upgrade dependent clients and maintain a modern server baseline.
Certificate identity|An encrypted connection is useful only when the browser can authenticate the intended site.|An identity page displays a certificate name error after a rebrand.|Correct service names and certificate deployment before reopening the affected flow.
Full-page protection|Scripts, forms and subsequent authenticated pages all influence the safety of login.|An outdated login page still depends on an insecure script location.|Use HTTPS throughout the flow, eliminate insecure dependencies and protect session cookies.

83|How delegated access ends|Expiration limits an individual grant’s useful lifetime. Renewal and revocation determine what happens afterward.
Access token expiry|A service rejects an access token once its approved lifetime ends.|A long-running dashboard loses access while a report is still rendering.|Use defined lifetimes and recover through the approved authorization flow.
Refresh rotation|A provider may issue replacement renewal credentials and retire the preceding ones.|Two browser tabs request renewal together and one receives a stale-state error.|Coordinate renewal, store replacements safely and follow provider reuse policy.
Grant revocation|Withdrawal of consent affects future access under the provider’s revocation model.|A disconnected calendar connector still has pending background work.|Cancel jobs and propagate revocation, accounting for any remaining access-token lifetime.

84|What different records can tell you|Client diagnostics, intermediary records and service records describe different parts of an incident.
Browser diagnostics|Browser records describe local rendering, policy decisions and cached resources.|A support screenshot reports a blocked stylesheet even though the server delivered it successfully.|Capture only the necessary redacted error and release information.
Intermediary records|An approved proxy record describes an exchange observed at one network boundary.|A support archive shows a successful gateway response but no proof of a completed order.|Keep sensitive headers and personal details out of shared material and correlate with business events.
Service audit history|The service can record its authorization decision and the resulting change.|An order was accepted into a queue before a later billing failure.|Use a shared reference and preserve the distinction between queued and committed work.

85|What belongs in a service inventory?|An operational inventory connects ownership to data and current deployments.
Business ownership|A named team decides the service’s purpose and who needs it.|A scheduled report still runs after its original department closes.|Reassign accountability or retire the report with recorded approval.
Data ownership|A data steward controls permitted use, retention and sharing.|A public-facing product service stores private supplier contact information.|Classify the fields and document permitted consumers.
Deployment coverage|Several active versions or regions may support the same business capability.|An old customer portal still depends on a legacy account service.|Track version lifetimes and migration responsibilities by consumer.

86|Why public information persists|Information published today may remain in copied documents and archived notices long after the main site changes.
Document metadata|A published file can contain details beyond the visible page.|A public brochure retains internal reviewer names in its document properties.|Publish a reviewed export that removes unnecessary metadata.
Historical disclosure|An earlier public version can keep sensitive information available after correction.|A corrected newsletter replaces the original while subscribers retain the first attachment.|Assess the distribution, notify relevant owners and handle prior copies through the incident process.

87|Which platform layer needs an owner?|Core updates, extensions and deployment settings have different lifecycles.
Core platform|The CMS or framework supplies shared security behavior and receives maintenance releases.|An old publishing platform reaches the end of vendor support.|Assign a migration owner and maintain a supported release schedule.
Extensions and themes|Optional modules have independent code, permissions and maintainers.|A retired survey plugin still has access to subscriber details.|Remove unused extensions and review data permissions for remaining ones.
Deployment settings|An otherwise maintained platform may retain unsuitable environment settings.|A production portal inherits development-level error reporting.|Apply environment-specific baselines and restrict diagnostics to approved operators.

88|How method policies differ|A service must understand which operation a request represents. Historical features can also have unintended privacy effects.
HTTP verb tampering|Authorization becomes inconsistent when equivalent business actions receive different treatment by HTTP method.|An older update handler lacks the editor permission enforced by the newer service.|Define supported methods explicitly and apply a common permission check to every equivalent action.
Cross-site tracing (XST)|This historical risk involved sensitive request information echoed by diagnostic tracing. Modern browser restrictions change its relevance.|An old report labels a diagnostic feature as confirmed data theft without evidence of disclosure.|Retire unnecessary tracing and assess actual information exposure in the relevant client environment.

89|Where unintended publication occurs|Administration tools, archived copies and generated directory views need distinct publishing rules.
Administrative exposure|A privileged interface becomes available beyond its intended administrative audience.|A staff operations console inherits the public storefront’s deployment policy.|Separate administrative access and require strong identity and explicit roles.
Backup exposure|An archive carries sensitive information outside its original access boundary.|A deployment bundles a previous customer export with public static assets.|Keep backups in restricted storage and publish only approved release outputs.
Directory listing|An automatic index reveals filenames and organization even when documents have their own access rules.|A public events folder lists draft conference names before announcement.|Disable unnecessary indexes and authorize each protected file independently.

90|How package identity can go wrong|Name, source and build history are separate parts of dependency trust.
Dependency confusion|An ambiguous dependency name resolves to a different registry than the team intended.|A build resolves a public component where the release owner expected a private one.|Reserve internal namespaces, define registry mappings and lock approved resolutions.
Lookalike package names|A similarly named component can be mistaken for an approved dependency.|A release review identifies a new library with nearly the same name as a trusted utility.|Use an approved component catalog and review ownership changes.
Unverified provenance|A component may have the expected name and version without evidence of its build origin.|The organization cannot connect a published artifact to its reviewed source revision.|Verify trusted attestations and record release digests.

91|Which service should make the decision?|Cloud controls, API gateways and application rules operate at different levels of detail.
Cloud identity|A workload’s permissions determine which infrastructure it may access.|A thumbnail worker shares storage privileges with a confidential payroll job.|Use separate workload identities with narrow resource policies.
Gateway policy|A gateway applies shared controls before forwarding a request.|A partner application has permission to reach the billing service.|Validate the intended audience and route permissions at the gateway.
Application policy|The service knows the relationship between a caller and a business record.|A partner authorized for billing receives a statement belonging to another organization.|Enforce record ownership and tenant boundaries at the data operation.

92|How account ownership is established|A new registration, an invitation and a password change each need different proof.
Registration verification|Ownership of a contact address is a narrower claim than a verified organizational role.|A customer confirms an email address and is mistakenly assigned staff access.|Keep contact verification separate from approval of privileged membership.
Initial access|Onboarding grants need a short lifetime and a clear recipient.|An unused invitation remains active months after a contractor declines an offer.|Use individually issued, expiring enrollment grants and retire unused invitations.
Password change|An existing session may no longer provide enough assurance for a sensitive change.|A shared workstation is still signed in when an account settings page opens.|Require fresh verification and notify the owner through an established channel.

93|What each sign-in control does|Automation resistance, load protection and identity assurance solve different problems.
CAPTCHA|A challenge provides one signal about automated behavior and can create accessibility barriers.|A legitimate customer cannot complete an image challenge with a screen reader.|Provide an accessible alternative and avoid treating challenge completion as proof of identity.
Throttling|Rate controls limit the amount of work accepted over time.|A campus network shares one public address and students encounter unrelated login delays.|Balance account and service limits with fair recovery for shared networks.
Step-up verification|A sensitive operation can require stronger or fresher evidence of identity.|A customer may view a profile but needs an additional check to change payout details.|Bind the verification to the specific change and keep its validity brief.

94|How to interpret device history|Account history contains past events, active grants and revocation actions. Each describes a different moment.
Sign-in history|An entry records an authentication event with approximate context.|An internet provider routes traffic through another city and the account history shows an unfamiliar location.|Treat location as an estimate and let owners review device and time information.
Concurrent sessions|A person may legitimately remain signed in on several devices.|A customer uses a home browser at the same time as a work laptop.|Provide recognizable device labels, activity dates and individual sign-out controls.
Global logout|Ending all access requires coordination across independently maintained grants.|The website signs out while a companion app still receives private notifications.|Describe the scope of sign-out and propagate intended revocations to every affected service.

95|How session state becomes inconsistent|Session puzzling occurs when one workflow interprets shared state established for another purpose.
Purpose confusion|One flag represents two different kinds of verification.|A verified support email is interpreted as proof of a completed password reset.|Keep purpose-specific state with explicit transition rules.
Stale workflow state|A completed or abandoned operation leaves behind approval that another operation inherits.|An address-change approval remains attached to a later payout update.|Bind approval to its intended operation, owner and expiry, then consume it once.
Incomplete state|A service treats a partially initialized session as fully authenticated.|An interrupted enrollment leaves a profile ID without the required verification result.|Require all mandatory state before granting access and clear invalid sessions.

96|What each HTTP authentication scheme conveys|The scheme describes the proof presented to a service. Transport protection and application permissions are still separate requirements.
Basic authentication|The client sends reversibly encoded credentials. The encoding provides no confidentiality.|An old internal reporting client assumes its encoded sign-in value is safe to log.|Require protected transport, redact credentials and plan migration where appropriate.
Digest authentication|A challenge and response depend on shared credential information and negotiated settings.|A legacy device supports a digest scheme outside the organization’s current policy.|Use supported authentication systems and protected transport, with a retirement plan for legacy clients.
Bearer authentication|Possession of a valid token conveys the authority granted to it.|A document service receives an otherwise valid token intended for scheduling.|Restrict audience, scope and lifetime and keep tokens out of diagnostic records.
NTLM|A legacy Windows challenge-response mechanism depends on the surrounding authentication environment.|An older intranet app still requires NTLM after the rest of the organization moves to modern identity services.|Track compatibility needs and migrate to supported stronger authentication under enterprise policy.

97|Why a token verifier needs a fixed policy|A token can describe itself, but the receiving application decides which forms of proof it accepts.
Algorithm confusion|The verifier interprets key material under an unintended algorithm or key family.|Two identity integrations share a verifier even though their key formats and trust models differ.|Bind allowed algorithms and keys to each trusted issuer and token purpose.
Missing signature requirement|A parsing result is accepted where authenticated claims are required.|A reporting component reads a user role before verification has succeeded.|Require successful verification before any claim influences a decision.
Key selection error|A valid key from one trust domain is treated as valid for another.|Two tenants share a local key label and the wrong tenant’s verification configuration is selected.|Scope key caches and identifiers to the configured issuer.

98|Which part of an OAuth return can fail?|The destination, the initiating browser transaction and the privacy of the return each matter.
Redirect URI mismatch|An authorization response is delivered outside the client’s approved return location.|A production login returns to a retired staging application.|Use exact registered redirect URIs subject to platform-specific rules and retire obsolete entries.
State mismatch|The returning response cannot be associated with the initiating browser interaction.|Two sign-in attempts are open and a portal associates a response with the wrong pending account connection.|Use transaction-specific state and reject unmatched returns.
Information leakage|Sensitive return data travels to logs or unrelated page components.|A callback page forwards its full address to a third-party analytics service.|Keep callbacks minimal, suppress sensitive logging and apply a restrictive referrer policy.

99|Three OAuth artifacts with different jobs|A temporary code, a delegated access grant and an application credential should have separate recipients and lifetimes.
Authorization code|A short-lived, single-use result connects an authorization decision to a token request.|A browser login returns successfully but the app cannot associate the result with its pending transaction.|Use PKCE with a maintained client library and bind each code to the correct client and return.
Access token|A resource service evaluates delegated authority for a particular operation.|A calendar app has permission to list meetings but the current action would delete one.|Require the correct audience and action-specific scope.
Client secret|A confidential client can authenticate itself using protected material. A distributed client cannot keep a shared embedded value confidential.|The website delivers identical JavaScript to every visitor, so it cannot keep a shared secret in that file.|Register public clients appropriately and keep confidential credentials in managed server-side storage.

100|Why duplicate parameters are ambiguous|HTTP parameter pollution arises when components interpret repeated fields differently. The intended contract may permit lists but require one value elsewhere.
First versus last value|Different parsers select different occurrences of a supposedly unique field.|An order review shows one shipping method while the warehouse receives another.|Reject duplicate scalar fields consistently before business processing.
Scalar versus list|One layer treats multiple entries as a collection while another expects a single value.|A report’s department selector accepts several labels while its approval refers to one department.|Define cardinality in the schema and authorize every member of an approved list.
Cross-source collision|A framework merges fields from several parts of a request into one structure.|A route identifies one project while the submitted form still refers to an older project.|Use one authoritative location for each identifier and reject conflicting references.

101|Where query and storage assumptions differ|Database helpers, browser key-value stores and legacy client databases offer different guarantees.
ORM query injection|Unsafe raw fragments can reintroduce language interpretation inside an object-relational mapper.|A report’s custom ordering text changes the expression generated by an otherwise safe ORM.|Bind values through the ORM and map structural choices to approved fields.
Web Storage trust|Browser storage holds editable client state outside the service’s authority.|A saved account tier is displayed after membership expires.|Treat local values as display hints and retrieve authoritative entitlements from the service.
Legacy Web SQL|Older browser applications may retain local relational data after the platform moves on.|A discontinued offline client leaves old customer drafts on shared devices.|Plan migration and deletion of legacy data and minimize sensitive offline storage.

102|Which interpreter receives the text?|A web server’s document processor and an application’s code evaluator can both mistake data for instructions.
Server-side include injection|A server interprets part of a document as instructions to assemble content before delivery.|A publishing system processes an author contribution as a server directive and inserts unintended content.|Disable include processing in user content areas and use fixed page components.
Server-side code injection|An application dynamically evaluates text as programming language source.|An expense rule editor allows a description to alter how the server calculates a claim.|Use a constrained rule model with typed operators and avoid dynamic evaluation.

103|Which part of a mail system is affected?|Mailbox selection, message delivery and visible header fields use separate protocols and data models.
IMAP injection|Data changes the structure of an instruction sent to a mailbox service.|A support category is treated as mailbox search grammar and unrelated tickets appear.|Use a structured mail client with fixed operations and validated folder identities.
SMTP injection|Untrusted content changes the mail transport conversation or delivery envelope.|A mail gateway records an additional delivery action outside an approved notification.|Use a maintained transport library and validate envelope recipients separately.
Mail header injection|Text changes how message metadata is divided into fields.|A multiline subject creates unexpected message metadata in an outgoing receipt.|Reject prohibited control characters and use typed subject and address fields.

104|When is an upload ready to release?|A size limit, an isolated staging area and a scanner each answer a different question.
Resource limit failure|A file can exceed limits during decoding even if its transport size looks small.|A photo preview exceeds memory limits after decompression.|Bound incoming bytes, expanded size, dimensions and processing time.
Quarantine failure|Unreviewed objects are available before a release decision.|A file-sharing service emails a public document link while the safety review is pending.|Use separate private staging and release only explicitly approved objects.
Inconclusive scan|An unavailable or incomplete scanning result leaves the file’s condition unknown.|A scanner times out and the workflow accidentally marks the document clean.|Represent unknown and rejected outcomes separately and keep unresolved items isolated.

105|What a photo can disclose|A photo includes the visible scene, hidden metadata and the copies created during processing.
EXIF location exposure|Embedded coordinates and capture details can reveal a place or time.|A public product photo also records the photographer’s home location.|Remove unnecessary metadata from published copies and verify the transformed output.
Derivative exposure|A thumbnail or preview may carry information from an otherwise restricted original.|A private event album has publicly cached thumbnails.|Apply the same audience rules to originals, thumbnails and cached representations.
Visible personal information|Removing metadata leaves details visible in the picture itself.|A delivery photo shows a customer’s full address on a nearby label.|Provide appropriate cropping or redaction and limit distribution and retention.

106|What makes a purchase trustworthy?|The final price, discount entitlement and recipient order must agree across the catalog, checkout and payment provider.
Price manipulation|A displayed amount becomes the authority for a charge without independent pricing.|A cached checkout uses last month’s lower price for a renewed subscription.|Recalculate totals from current server records and reconfirm material changes.
Discount misuse|A promotion is applied outside its eligibility rules.|A first-order reward is granted again after an account migration.|Keep entitlement history and enforce redemption limits atomically.
Order binding failure|A valid payment is associated with a different purchase.|Two equal-value orders are mistakenly matched using amount alone.|Bind payment to the exact merchant, order, currency and expected amount.

107|What makes a payment final?|Confirmation establishes the provider’s decision. Idempotency and concurrency controls determine how often the business applies it.
Premature confirmation|A display state is treated as evidence that money settled.|A browser returns to a success page while the provider still reports pending payment.|Use authenticated provider records and explicit payment states before fulfillment.
Duplicate delivery|A retry repeats an already completed business event.|A provider retries a notification after a timeout and the warehouse prints a second shipping label.|Record completed event and order identities with the fulfillment decision.
Concurrent settlement|Two workers act on the same earlier state before either sees the other’s update.|A reconciliation job and a notification worker both release the same order.|Commit the transition atomically and enforce uniqueness for the fulfillment effect.

108|How identity changes over time|Joining, changing roles and leaving require different access decisions.
Over-provisioning|An account starts with permissions beyond the approved role.|A new analyst receives the previous team lead’s complete access profile.|Start from a minimal role and require separate approval for extra privileges.
Privilege accumulation|New permissions are added while former duties remain active.|A buyer moves to payments and retains the ability to approve purchases.|Review both additions and removals during transfers and enforce separation of duties.
Orphaned access|A dependent service retains local access after the central account closes.|A departing contractor still receives supplier reports from an independent portal.|Include downstream accounts, scheduled jobs and active grants in offboarding.

109|What makes a code valid once?|A short code needs a lifetime, a purpose and an authoritative record of consumption.
Expired challenge|A code remains valid beyond its approved window.|A delayed message arrives after the original authorization should have ended.|Use a server-controlled expiry and provide a clear recovery path.
Purpose mismatch|Proof for one action is treated as approval for another.|An email verification result also authorizes a payout change.|Bind the challenge to the user, purpose and relevant transaction details.
Repeated acceptance|The same proof is recorded as successful more than once.|A reconnect causes two approval records for one confirmation.|Consume the challenge in the same atomic operation as the authorized change.

110|What authority does a reset provide?|A recovery request begins a restricted process. It should grant only the right to restore the intended account.
Wrong recipient|Recovery information goes to a contact that has not been verified for the account.|A recently mistyped contact address becomes eligible for password recovery immediately.|Use established verified channels and protect contact changes.
Excessive reset authority|A recovery grant permits actions outside restoring access.|A recovery page allows changes to financial settings before normal sign-in is restored.|Limit grants to the intended reset operation with short expiry and one-time use.
Incomplete cleanup|Earlier recovery approvals survive a successful reset.|The user completes recovery while older pending links remain active.|Retire outstanding grants, review active sessions and notify the owner.

111|Where MFA assurance can be lost|The required assurance should follow a sensitive action across clients, federation and account changes.
Inconsistent application policy|Equivalent actions require different authentication strength in different applications.|A benefits change requires fresh verification on the website but the companion app treats an older sign-in as sufficient.|Enforce a shared server-side assurance policy for the operation.
Factor replacement|Changing the authenticator can transfer control of future sign-ins.|A support workflow replaces a registered device based on an unverified contact change.|Require strong independent verification and notify the owner using an established channel.
Federated assurance gap|A relying service assumes an identity provider performed a stronger check than it did.|An administrative console treats every federated sign-in as a verified second-factor event.|Accept only agreed assurance evidence and request step-up verification when necessary.

112|What an SPF result says|Sender Policy Framework checks whether a sending host is authorized for an envelope identity. The visible author is a separate identity.
SPF pass|The sender is authorized by the checked domain’s policy.|A newsletter provider passes SPF for its delivery domain while the visible author uses a different domain.|Use aligned SPF or DKIM under DMARC to evaluate visible-domain authentication.
SPF fail|The checked policy explicitly rejects the sending host.|A new payroll mail service went live before its approved sending infrastructure was recorded.|Reconcile authorized senders with the domain owner and maintain a controlled policy.
Forwarding and uncertainty|Forwarding can change the connecting host. Temporary errors can also prevent a conclusion.|A legitimate alumni message arrives through an intermediary and its original SPF result no longer applies.|Consider forwarding context, aligned DKIM and receiver policy before classifying the message.

113|Which transport policy failed?|Protocol compatibility, cryptographic selection and certificate trust need independent lifecycle management.
Legacy protocol support|A system depends on a TLS version outside the approved modern baseline.|An aging reporting appliance delays retirement of an obsolete protocol.|Track the exception, isolate the dependency and schedule an upgrade.
Cryptographic policy drift|Different gateways support inconsistent cryptographic settings.|One region keeps a retired configuration after the others migrate.|Use centrally managed, maintained TLS profiles and consistent rollout records.
Certificate lifecycle failure|A valid service loses trust because certificate renewal or distribution fails.|An automated renewal succeeds but a secondary gateway still serves the expired certificate.|Track deployed certificate versions, expiry and ownership across all endpoints.

114|Where formatting rules belong|A format string is a small language. Literal content and instructions for arranging values have different roles.
Uncontrolled format string|A formatting function interprets user text as formatting instructions.|A support message containing ordinary percentage symbols causes an unintended diagnostic rendering error.|Keep the format constant and pass the message as a data argument.
Argument mismatch|A developer-owned format expects a different type or number of values than supplied.|A translation update adds a numeric field while the application supplies only a title.|Use type-checked formatting and validate translated placeholders against the source format.

115|What happens when a link ages?|An unavailable resource disrupts service. A destination with a new owner can also change who receives a visitor’s information.
Broken destination|A referenced page has moved or disappeared.|A cancellation notice directs customers to a retired help center.|Provide a maintained replacement and assign ownership for critical journeys.
Ownership change|A once-trusted external destination now belongs to a different party.|A discontinued partner domain remains in account emails and now shows unrelated material.|Remove obsolete destinations from templates and keep approved partner records current.

116|What service descriptions reveal|A contract explains how systems communicate. A separate policy determines who may use the service.
WSDL disclosure|A web service description can include operation names, bindings and service locations.|A public partner contract includes an obsolete internal administration address.|Publish an audience-specific contract and enforce access independently.
XSD disclosure|A schema describes permitted fields, types and relationships.|A public shipping schema includes private reviewer fields inherited from an internal data model.|Separate internal and external schemas and include only required fields.
Schema and policy confusion|A document may satisfy every type rule while requesting an unauthorized action.|A correctly structured invoice refers to a different company’s order.|Check ownership and business meaning after document validation.

117|What a signed SOAP message proves|Message integrity covers particular signed elements. The service also needs a trusted signer and a fresh business instruction.
Signature wrapping risk|A verifier authenticates one XML element while business logic uses a different element.|A payment review establishes that the confirmed amount came from a different node than the signed amount.|Use a maintained verifier and pass the verified element directly into business logic.
Signer authorization|A valid signature proves control of a key, while business authority depends on the signer’s role.|A logistics partner signs a valid message requesting a financial adjustment outside its role.|Map approved signing identities to specific service permissions.
Message replay|A correctly signed message remains cryptographically intact when delivered more than once.|A valid warehouse release is processed again after a queue restart.|Enforce freshness and record unique message identities together with their business effects.

118|Where SOAP processing can disagree|The declared action, body content and parser limits govern different parts of message handling.
Action and body mismatch|Routing and business logic disagree about which operation a message represents.|An audit entry describes a balance inquiry while the application processes an adjustment.|Require the declared action and validated body to describe the same authorized operation.
XML complexity|A document can demand excessive parser work despite a modest transfer size.|A supplier’s nested shipment report consumes the entire message worker budget.|Limit depth, expanded size and processing time, and disable unnecessary external resolution.

119|How attachments stay connected to a message|MTOM allows binary data to travel in related MIME parts. A valid envelope does not guarantee correct attachment handling.
Reference mismatch|An XML reference fails to identify exactly the expected binary part.|A claims message contains two files using the same content identifier and reviewers see different receipts.|Require unique identifiers and a complete match between references and approved attachments.
Attachment integrity gap|Message verification may cover metadata while binary content needs its own integrity protection.|A signed medical summary arrives with an image whose authenticity cannot be established.|Require integrity coverage for every medically relevant part under the agreed security profile.
Aggregate size failure|Individual attachment limits overlook the cost of the whole message.|A large batch of small invoices overwhelms storage even though each is within policy.|Limit total parts, decoded bytes and processing time per message.

`.trim()

const guides = guideSource.split(/\n\n+/).map(block=>{
 const [head,...lines]=block.split('\n')
 const [id,title,intro]=head.split('|')
 return {id:Number(id),title,intro,types:lines.map(row=>row.split('|'))}
})
const guideEntries=guides.flatMap(g=>g.types.map(([label,definition,example,action],i)=>({
 id:g.id,i,label,context:[definition,example,action],link:'#note/'+g.id+'/'+(i+1)
})))
function guideMatches(query){
 const keywords=query.toLowerCase().trim().replace(/\bsqli\b/g,'sql injection').replace(/\boob\b/g,'out-of-band').split(/\s+/)
 const normalized=v=>v.toLowerCase().replace(/[-‑–]/g,' ')
 const has=(haystack)=>keywords.every(k=>normalized(haystack).includes(normalized(k)))
 const direct=guideEntries.filter(e=>has(e.label))
 if(direct.length)return direct
 return guideEntries.filter(e=>has(e.label+' '+lessons[e.id].title)&&keywords.some(k=>normalized(e.label).includes(normalized(k))))
}
function guideTarget(id){
 const raw=location.hash.split('/')[2]
 return /^[1-9]\d*$/.test(raw)&&guides[id]?.types[Number(raw)-1]?Number(raw)-1:-1
}
const sqlGroups={0:'How information appears',5:'When data becomes SQL',7:'What changes in the statement'}
function guideView(l){
 const g=guides[l.id],focus=guideTarget(l.id),n=g.types.length
 const story=investigations[l.topic].id
 return `<section class="concepts${beginner?' beginnerGuide':''}" aria-labelledby="guideTitle">
 <div class="conceptTop"><span>${n} examples</span>
 <button type="button" class="allTypes" aria-controls="guideList">Expand all</button></div>
 <h2 id="guideTitle">${beginner?'How it works':esc(g.title)}</h2>
 ${beginner?'':`<p class="guideIntro">${esc(g.intro)}</p>`}
 <label class="wireJump"><span>HTTP examples</span><select aria-label="Jump to request and response">
 <option value="">Choose a concept…</option>${g.types.map(([name],i)=>`<option value="#note/${g.id}/${i+1}/http">${esc(name)}</option>`).join('')}</select></label>
 <div id="guideList">${g.types.map(([name],i)=>`
 ${g.id===8&&sqlGroups[i]?`<h3 class="guideGroup">${sqlGroups[i]}</h3>`:''}
 <details class="concept" id="concept${i}" ${i===(focus<0?0:focus)?'open':''}>
  <summary><span class="idx" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${esc(name)}</span><span class="toggler" aria-hidden="true"></span></summary>
  <div class="conceptContent">
   ${guideExampleBlock(g,i,g.types[i])}
  </div>
 </details>`).join('')}</div>
 ${beginner?quickTakeaway(g.id):''}
 <div class="guideLinks"><a href="#note/${story}">${icon('list',16)} Compare logs</a><a href="#note/${story+1}">${icon('book',16)} Real-world HTTP case</a></div>
 </section>`
}
function bindGuide(id){
 if(!guides[id])return
 $('.wireJump select').onchange=e=>{
  const next=e.target.value
  if(!next)return
  e.target.selectedIndex=0
  if(location.hash===next)focusExchange()
  else location.hash=next
 }
 const rows=$$('.concept'),all=$('.allTypes')
 function update(){all.textContent=rows.every(row=>row.open)?'Collapse all':'Expand all'}
 rows.forEach(row=>row.addEventListener('toggle',update))
 all.onclick=()=>{const expand=rows.some(row=>!row.open);rows.forEach(row=>row.open=expand);update()}
}
function focusGuide(id){
 if(focusExchange())return
 const target=guideTarget(id)
 if(target<0)return
 const row=$('#concept'+target)
 if(!row)return
 row.open=true
 row.querySelector('summary').focus({preventScroll:true})
 row.scrollIntoView({block:'start'})
}
let printRows=[]
if(typeof window!=='undefined'){
window.addEventListener('beforeprint',()=>{
 if(printRows.length)return
 printRows=$$('.concept:not([open])')
 printRows.forEach(row=>row.open=true)
})
window.addEventListener('afterprint',()=>{
 printRows.forEach(row=>row.open=false)
 printRows=[]
})
}
