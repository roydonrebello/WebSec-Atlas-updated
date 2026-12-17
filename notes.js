const topics=[
 ['Web Application Basics','HTTP requests and responses, status codes, methods, and encoding.','Fundamentals','globe','#ad90ff'],
 ['Authentication & Sessions','Passwords, cookies, session management, JWTs, and OAuth 2.0.','Fundamentals','lock','#54dfbe'],
 ['Injection Vulnerabilities','SQL and NoSQL injection, command injection, XML, and XXE.','Vulnerabilities','bug','#ff8087'],
 ['Access Control','Authorization models, IDOR, privilege boundaries, and business logic.','Vulnerabilities','key','#ffc15f'],
 ['Client-Side Security','XSS, same-origin policy, CORS, CSRF, and clickjacking.','Vulnerabilities','monitor','#65c5ff'],
 ['Server-Side Security','SSRF, file uploads, path handling, and deserialization.','Vulnerabilities','server','#f293df'],
 ['API Security','REST, GraphQL, WebSockets, and third-party integrations.','Vulnerabilities','braces','#73dcff'],
 ['TLS & Cryptography','HTTPS, digital certificates, PKI, hashing, and key management.','Fundamentals','shield','#92a6ff'],
 ['Security Headers','Browser policies for content, transport, privacy, and isolation.','Defenses','window','#5de5bd'],
 ['Secure Design','Threat modeling, dependency integrity, exceptions, and logging.','Defenses','cube','#f4a474'],
 ['Assessment Planning','Scope, application mapping, evidence, and OWASP coverage.','Methodology','map','#c299ff'],
 ['Reporting & Remediation','Finding reports, severity, remediation, and retest decisions.','Methodology','file','#ef95bf']
].map(([name,desc,category,art,color],id)=>({id,name,desc,category,art,color}))
const lessons=[]
function note(title,lead,partA,partB,example,explain,question,answers,why,refs,lab){
 const id=lessons.length
 lessons.push({id,topic:Math.floor(id/4),title,lead,partA,partB,example,explain,question,answers,why,refs,lab})
}
note("Anatomy of an HTTP exchange",
"A browser asks for a resource and a server returns a representation or a status. The page you see may combine dozens of exchanges for HTML, scripts, images and API data. Each exchange has its own security context.",
["Read the request","In HTTP/1.1 the start line contains a method, a target and a version. Host selects the destination authority. Accept lists formats the client can use. A blank line separates headers from an optional body. The URL fragment stays in the browser."],
["Follow the response","The status line describes the outcome. Content-Type describes the body that follows. Cache-Control guides storage. HTTP/2 and HTTP/3 encode messages in frames, while the underlying method, status and header semantics stay familiar."],
"GET /books?topic=web HTTP/1.1\nHost: library.example\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\nCache-Control: no-store\n\n{\"books\":[\"HTTP Basics\"]}",
"The browser asked for JSON and received one book. The query selects a topic. The response tells caches to avoid storing the representation. A successful exchange alone says nothing about who should see the book.",
"Which field describes the format the server actually returned?",["Content-Type","Accept","Host"],"Accept describes a preference. Content-Type describes the supplied representation.",[4,43,40],0)
note("Safe and idempotent methods",
"Safety asks whether the client intends to change server state. Idempotency asks whether repeating an identical request has the same intended effect as sending it once. The two properties answer different questions.",
["Read-only intent","GET, HEAD, OPTIONS and TRACE have safe semantics. Recording a request in an access log is an incidental effect. A destructive action placed behind a GET link can be triggered by ordinary previews or prefetching."],
["Reason about retries","PUT replaces a representation and DELETE removes an association. Both are idempotent by definition. Responses and audit logs may differ across repetitions. POST and PATCH offer no general idempotency guarantee, although individual operations can provide one."],
"PUT /preferences/theme  →  dark\nPUT /preferences/theme  →  dark\n\nDELETE /drafts/7        →  204\nDELETE /drafts/7        →  404",
"Both deletes leave the draft absent. For a payment creation request, a client can use a server-supported idempotency key so a network retry resolves to the original operation.",
"Which method is idempotent and changes the target resource?",["PUT","GET","POST"],"PUT has replacement semantics. Repeating the same replacement preserves the intended final state.",[5,43],0)
note("HTTP status codes and caching",
"The first digit groups responses into informational, success, redirection, client error and server error classes. Read the exact status alongside the headers, returned data and resulting application state.",
["Separate authentication from permission","A 401 response asks for valid authentication credentials and includes a challenge. A 403 means the server refuses the operation. A service may deliberately return 404 to avoid revealing a private resource. Status alone cannot establish whether a permission check worked."],
["Understand revalidation","A cache can present an ETag in If-None-Match. A 304 allows reuse of a stored representation. Private limits storage to private caches, no-cache requires validation before reuse, and no-store instructs caches to avoid storage."],
"First response     200 OK\nETag: \"edition-4\"\nCache-Control: private, no-cache\n\nLater request      If-None-Match: \"edition-4\"\nLater response     304 Not Modified",
"The browser can use its saved edition after revalidation. A private cache can still live on a shared device, so pages with particularly sensitive content may need no-store.",
"Which directive requires revalidation before reuse?",["no-cache","private","public"],"A response can be stored with no-cache, but reuse requires successful validation.",[6,14,43],0)
note("URLs, percent encoding and Base64",
"A URL has a scheme, authority, path, optional query and fragment. Percent encoding represents bytes inside URL components. Base64 represents arbitrary bytes using a limited text alphabet. Both operations are reversible without a secret.",
["Keep component boundaries clear","A literal ampersand inside a query value must stay distinct from the separator between values. Encode each component with a URL library. Form encoding can represent a space as a plus sign. A literal plus sign in a form value needs its own encoding."],
["Read Base64 in groups","Three bytes supply 24 bits, split into four 6-bit indexes. Each index selects one alphabet character. A short final group may require equals signs for padding. Base64url replaces plus and slash with hyphen and underscore, and some profiles omit padding."],
"Text             Tea & coffee\nQuery value      Tea%20%26%20coffee\nUTF-8 bytes      54 65 61 20 26 20 63 6f 66 66 65 65\nBase64           VGVhICYgY29mZmVl",
"Here %26 belongs inside one value. Parsing a full URL and then decoding its components avoids turning that encoded value into a structural separator. Base64 provides no confidentiality.",
"Which encoding protects a secret from a reader?",["Neither of these","Base64url","Percent encoding"],"Both formats describe bytes. Confidentiality requires suitable encryption and key management.",[12,13],1)
note("Sign-in, MFA and account recovery",
"Authentication establishes who is using an account. A secure design applies that assurance to enrollment, normal sign-in, device changes, recovery and help-desk support. A weak recovery route can undermine a strong login.",
["Choose independent factors","A password and a PIN both rely on knowledge. A passkey uses public-key cryptography and binds a credential to the relying party. Require fresh verification for sensitive changes and protect enrollment of additional authenticators."],
["Store and recover safely","Use a modern adaptive password hash such as Argon2id with a unique salt and a measured work factor. Recovery links need high entropy, a short lifetime and single use. Notify the original contact when an important factor changes."],
"Account recovery timeline\n09:00   Link issued for account A\n09:04   Verification complete, link consumed\n09:05   Prior sessions revoked by policy\n09:06   Security notification delivered",
"An account activity page can show time, coarse location, device and sign-in outcome. Give the owner a way to report unfamiliar activity and end sessions. Never include reset links or full credentials in history.",
"Which combination uses two distinct factor categories?",["Password and hardware security key","Password and PIN","Two security questions"],"The key proves possession and the password proves knowledge.",[18,19,37])
note("Cookies and the session lifecycle",
"After sign-in a server can associate an opaque, unpredictable identifier with a session record. The browser returns that identifier according to cookie scope and policy. The server remains responsible for timeouts, revocation and current permissions.",
["Separate cookie protections","Secure confines transmission to secure connections in normal deployment. HttpOnly prevents scripts from reading the cookie using document.cookie. SameSite governs cross-site attachment. Scripts can still initiate authenticated requests even with HttpOnly enabled."],
["Review every state transition","Rotate the session identifier at login and after privilege changes. Enforce an idle limit and an absolute lifetime on the server. Logout invalidates the server record and expires the browser cookie with matching scope."],
"Set-Cookie: __Host-session=opaque-demo-id; Path=/; Secure; HttpOnly; SameSite=Lax\n\nAnonymous  →  Authenticated  →  Expired\n  ID A             ID B          denied",
"The __Host- prefix requires Secure, a root path and no Domain attribute in supporting browsers. Lax can still attach a cookie on a cross-site top-level navigation using a safe method.",
"Which attribute prevents direct cookie reads by page scripts?",["HttpOnly","Secure","SameSite"],"HttpOnly restricts script access to the cookie value. Request integrity is a separate concern.",[8,17],2)
note("JWT structure and validation",
"A signed JSON Web Token in compact JWS form has three parts. Its protected header names algorithm metadata, its payload carries claims and its signature or MAC protects integrity. Anyone who holds an ordinary signed token can read the first two parts.",
["Establish a validation policy","The service fixes its accepted algorithms and trusted keys in advance. Use a maintained library. Verify authenticity and token type before trusting claims. Keep the validation rules for access tokens distinct from those for ID tokens."],
["Constrain use and lifetime","Check issuer, intended audience, expiration and any not-before time against the application profile. A subject identifies the principal. Permissions still depend on current policy and resource ownership. Short lifetimes limit the exposure of copied bearer tokens."],
"Signed token schematic\nheader.payload.signature\n\nIssuer      Campus identity\nAudience    Library service\nSubject     Reader 7\nExpiry      10:30 UTC\nClock       10:35 UTC",
"With zero clock tolerance the illustrated token is expired, even if its signature verifies. Removing a token from one client cannot by itself revoke every copy.",
"A valid signature is present, but the audience names another service. What should happen?",["Reject the token","Grant read access","Trust the signature alone"],"The receiving service must be an intended recipient under its token profile.",[10,32],3)
note("OAuth 2.0 and OpenID Connect",
"OAuth lets a client obtain delegated access to a resource. OpenID Connect adds a standard identity layer. The client, authorization server and resource server have different duties, even when one organization operates all three.",
["Follow authorization code flow","The client starts a transaction and keeps a PKCE verifier. The authorization server receives a challenge. After consent it sends a short-lived code to a registered redirect URI. Exchanging the code requires the matching verifier and applicable client authentication."],
["Keep token purposes separate","Use exact registered redirect matching as required by the client profile. Bind the response to the initiating browser transaction and validate state where used. In OpenID Connect, validate the ID token and check any expected nonce. APIs enforce access token audience and scope."],
"User consent      Read my calendar\nClient            Study planner\nAccess scope      calendar.read\nResource server   Calendar API\nDecision          List events only",
"A planner can read events within its delegated scope. Editing a meeting requires a different permission. The ID token tells the client about authentication and belongs to a separate validation path.",
"What ties the authorization code exchange to the initiating PKCE client instance?",["The matching code verifier","The API hostname","A display name"],"The authorization server checks the verifier against the recorded challenge.",[11,10])

note("SQL injection and parameter binding",
"SQL injection occurs when data changes the structure of a database statement. A parameterized query gives the database a statement template and separately bound values. The driver handles the distinction between language and data.",
["Bind the variable values","Use the placeholder style supported by your database library. A value containing punctuation such as a surname should travel through exactly the same query structure as any other name. Check raw queries inside an ORM as carefully as handwritten SQL."],
["Constrain structural choices","An ordinary value placeholder cannot represent a table name or sort keyword. Map supported choices to fixed, developer-controlled expressions. Give the application account only the permissions required for its job."],
"Python · SQLite\nstatement = \"SELECT title FROM books WHERE author = ?\"\nrows = db.execute(statement, (\"O’Neil\",)).fetchall()",
"Here the one-element tuple carries the author separately. In a repository unit test, assert that the statement remains constant across author names and that the bound value is preserved.",
"How should a report select among allowed sort columns?",["Map choices to fixed column names","Bind a column name as a value","Accept arbitrary query text"],"Identifiers are structural parts of a statement. A fixed mapping keeps them under developer control.",[25,28])
note("NoSQL queries and type safety",
"Document databases often take structured objects as queries. An API that forwards an entire client object into a query gives the caller control over structure, even if the application never creates a SQL string.",
["Define a narrow input shape","Specify the type and maximum size of each field. Reject unexpected nested values, arrays and extra fields where a simple scalar is required. Check types after decoding the body and before building the database filter."],
["Construct the filter on the server","Select operators in application code and derive tenant scope from the authenticated context. Project just the fields the reader needs. Bound the result size and use a database role restricted to the relevant collections."],
"Directory search contract\nname      string, 1–60 characters\nlimit     integer, 1–20\ntenant    supplied by session\nreturns   displayName and avatar",
"An object in the name field violates the schema. A contract test should expect validation to end the request before the repository receives a query.",
"Where should the tenant constraint come from?",["The verified session context","A user-supplied search filter","A display label"],"The application owns the data boundary, even when the search term comes from the user.",[26,28])
note("Command and template injection",
"Command injection and server-side template injection share a design mistake. Input intended as data becomes part of a language an interpreter evaluates. The prevention strategy depends on which interpreter receives the value.",
["Prefer purpose-built APIs","For resizing an image, choose an image library. When a separate process is necessary, fix the executable, use a structured argument interface, constrain allowed options, limit resources and run with minimal privileges."],
["Keep templates under developer control","Load a fixed template and supply validated values through its data model. Avoid compiling user text as template source. Enable output escaping for the destination context, since even a fixed template can emit unsafe HTML."],
"Receipt renderer\nTemplate      receipt.html, version 4\nData          { customer: 'Alex', total: 320 }\nOutput        HTML with text fields escaped",
"A customer name belongs in the data model. A useful unit assertion checks that every receipt loads the same approved template and treats punctuation in names literally.",
"What most directly removes the need for shell parsing?",["A dedicated library API","More verbose logs","An extra process timeout"],"A library can do the work without handing command text to a shell.",[27,28,22])
note("XML injection and external entities",
"XML injection changes a document’s intended structure when code concatenates text into markup. XML External Entity processing, or XXE, is a separate parser risk. An XML processor may resolve external references while loading a document.",
["Protect document construction","Use an XML writer that inserts text nodes and handles reserved characters. Validate the resulting structure against a trusted schema where appropriate. Define which elements, sizes and nesting depths the service accepts."],
["Limit parser capabilities","Disable DTDs where unnecessary. Disable external entity resolution, external DTD fetching and unneeded inclusion features. Apply limits before expensive processing. Check each conversion library because a downstream parser may have different defaults."],
"Text value         Pepper & Salt\nSerialized XML     <name>Pepper &amp; Salt</name>\nParsed text        Pepper & Salt\nExternal lookups   disabled",
"The writer represents an ampersand as XML data. The parser’s network policy addresses a different boundary. Both controls belong in the import design.",
"Which setting directly addresses an XML parser fetching outside resources?",["Disable external resolution","Add HTML output encoding","Rename the input file"],"External resolution is a parser capability. Escaping document text addresses construction.",[29,28])
note("Roles, permissions and policy",
"Authentication identifies a principal. Authorization decides whether that principal may perform an action on a resource in the current context. An effective policy names all four elements and denies unspecified combinations.",
["Choose a policy model","Role-based access control groups privileges by job. Attribute-based rules consider facts such as team, classification or time. Relationship-based rules describe connections such as owns or reviews. A service can combine these models."],
["Enforce the decision centrally","Check each read, write, export and background task on the trusted side of the application. Keep UI visibility aligned for usability. When the decision service is unavailable, protect the resource and return a controlled failure."],
"Draft / workspace A\nOwner      view, edit\nReviewer   view, comment\nGuest      no access\nPublished  edit requires a new revision",
"A user can own one draft and review another. A permission matrix becomes actionable when it names resource relationships and state in addition to a role.",
"What should happen when no policy grants an action?",["Deny it","Let the UI decide","Use the broadest role"],"Default denial protects newly added actions until the owner defines a rule.",[20,1],4)
note("Object ownership, IDOR and BOLA",
"An insecure direct object reference (IDOR) describes missing access enforcement around a resource reference. Broken object level authorization (BOLA) is the related API risk. Even valid account holders may be entitled to only some records.",
["Scope every lookup","Derive the caller and tenant from trusted identity data. Select from the caller’s allowed set or apply an equivalent object policy. Include file downloads, exports and queued tasks in the same design."],
["Write permission fixtures","Use fictional records in automated policy tests. Include an owner, an unrelated member and an explicitly invited collaborator. Assert both the decision and the absence of returned private fields when access is denied."],
"Fixture            Decision for draft Blue\nMira, owner        allow read\nSam, teammate      deny read\nAva, invited       allow read until Friday",
"An opaque identifier can reduce accidental exposure, but only the relationship check explains why Ava has temporary access. Evaluate the grant at the time of use.",
"Which property grants access to a private draft?",["A current policy grant","Knowledge of a UUID","Membership of any workspace"],"An identifier selects the record. A policy grants permission to use it.",[21,3],4)
note("Function and property permissions",
"Horizontal boundaries separate peers. Vertical boundaries separate privilege levels. An application may check access to a record while overlooking a powerful operation or a protected field within that record.",
["Guard the operation","A support role may view an order without being able to issue a refund. Enforce the action at the service layer so alternate clients and scheduled jobs follow the same rules. Log administrative changes with a stable actor identifier."],
["Separate read and write schemas","Mass assignment occurs when incoming properties are bound too broadly to a model. Use explicit editable fields and separate response projections. Mark system-owned fields as server managed and reject unexpected write properties."],
"Member profile\nReadable    display name, plan, photo\nEditable    display name, photo\nInternal    billing flags, moderation notes",
"The member can view a plan while only a billing workflow may change it. A read model reused for updates would erase that distinction.",
"Which control limits mass assignment?",["An explicit write schema","An opaque record ID","Hiding labels in HTML"],"A write schema accepts only properties the operation is allowed to change.",[20,3],4)
note("Business logic and race conditions",
"A business rule describes an outcome the system must always preserve. A race condition can violate the rule if separate operations observe the same old state before either commits a change.",
["Model valid transitions","Name the allowed states, actors and prerequisites. Bind approval to the actual amount and recipient. If the details change, require a fresh decision. Calculate trusted totals on the server."],
["Make the invariant atomic","Use a suitable database constraint, conditional update or transaction isolation level to keep a decision and its write together. Idempotency keys deduplicate the same request. Independent requests may still need shared database constraints."],
"Rule       One seat per registration\nInitial    One seat available\nResult     One confirmed reservation\n           One waitlist entry\nRemaining  Zero seats",
"A reliable test uses a controlled in-memory fixture and checks the final count. Two success messages would be insufficient evidence without checking confirmed reservations.",
"Which safeguard enforces one booking per seat in storage?",["A suitable uniqueness constraint","Disabling the submit button","A longer request timeout"],"A database constraint applies across independent clients and workers.",[35,1])

note("Cross-site scripting and the DOM",
"Cross-site scripting (XSS) occurs when untrusted data becomes executable content in a page’s origin. Reflected data comes back in an immediate response. Stored data persists for later views. DOM-based issues arise in client-side processing and can overlap either path.",
["Trace the output context","Think of the source as where data enters and the sink as where the browser interprets it. HTML text, attributes, URLs and JavaScript have different parsing rules. Rely on framework escaping for supported contexts and avoid raw markup escape hatches."],
["Use a safe rendering operation","Use textContent for plain text. If rich HTML is essential, use a maintained sanitizer with an explicit policy. Validate URL schemes separately. A carefully designed Content Security Policy adds another layer of protection."],
"const label = document.createElement('span')\nlabel.textContent = 'Tea <small> & coffee'\n\nVisible text   Tea <small> & coffee",
"The browser creates a text node, so the angle brackets stay visible. A DOM unit test can assert the exact text and the absence of extra child elements.",
"What is a suitable sink for a plain-text nickname?",["textContent","An HTML parser","A script compiler"],"A text node preserves the value as text without invoking the HTML parser.",[22,24])
note("Same-origin policy and CORS",
"A web origin consists of scheme, host and effective port. The same-origin policy limits cross-origin reads by scripts. Cross-Origin Resource Sharing (CORS) lets a server tell the browser which other origins may read a response.",
["Distinguish origin from site","Two HTTPS subdomains can be same-site yet cross-origin. A path change leaves the origin intact. An effective port change creates a different origin. Cookie SameSite decisions and CORS decisions therefore use different boundaries."],
["Interpret the response policy","Some requests require an OPTIONS preflight that checks the method and headers. Credentialed reads require a specific allowed origin and permission for credentials. If the response varies by requesting origin, include Origin in Vary."],
"Page      https://app.example.com\nAPI       https://data.example.com\n\nAccess-Control-Allow-Origin: https://app.example.com\nVary: Origin",
"The hosts differ. This response grants the named page origin read access under the CORS rules for a non-credentialed request. The API still needs its own authorization policy.",
"Which change keeps an HTTPS URL on the same origin?",["Changing just the path","Changing the host","Changing the effective port"],"Only scheme, host and effective port determine the ordinary HTTP origin.",[42,7])
note("Cross-site request forgery",
"Cross-site request forgery (CSRF) concerns a browser sending an authenticated action that the user did not intend. Browsers can attach ambient credentials such as cookies even when the initiating page cannot read the response.",
["Bind actions to user intent","Keep safe methods free of business changes. Use the framework’s anti-CSRF mechanism on state changes. A synchronizer token ties the submitted form to the session. Validate it on the server before committing changes."],
["Use complementary signals","Choose a suitable SameSite cookie policy. Check Origin against trusted origins where appropriate and define behavior for missing headers. Consider a fresh user confirmation for actions such as replacing a recovery address."],
"Profile change policy\nSession active         yes\nRequest token valid    no\nDecision               refuse change\nAccount state          unchanged",
"The decisive evidence is the unchanged account state. CORS read restrictions alone cannot prevent every cross-site form submission.",
"Why is a CORS policy alone insufficient for CSRF protection?",["A browser may still send a request","CORS encrypts cookies","CORS applies only to images"],"A cross-origin read can be blocked after a request has already reached the service.",[23,7,8],2)
note("Clickjacking and trusted frames",
"Clickjacking is a user interface redressing problem. A sensitive control can be embedded into a misleading visual context. Framing policy determines which parent pages may embed a protected document.",
["Specify allowed parents","Send a Content-Security-Policy response header with frame-ancestors. Use 'none' for documents that never need framing, or explicitly allow trusted parents. Every ancestor in a nested chain must qualify."],
["Check policy direction","frame-src controls what the document embeds. frame-ancestors controls who can embed it and has no default-src fallback. X-Frame-Options DENY or SAMEORIGIN can cover older clients for compatible policies."],
"Account settings response\nContent-Security-Policy: frame-ancestors 'none'\nX-Frame-Options: DENY",
"Settings have no embedded use case. A separate widget that needs to be framed by a partner should have its own narrowly scoped policy.",
"Which directive controls the parents of the current document?",["frame-ancestors","frame-src","img-src"],"The ancestor chain is checked against frame-ancestors on the embedded response.",[16,24],5)
note("Server-side request forgery",
"Server-side request forgery (SSRF) is a risk when a service fetches a destination influenced by untrusted data. The fetch uses the server’s network position and may carry permissions unavailable to an ordinary client.",
["Reduce destination choice","Prefer a short provider identifier that maps to an approved service. Where URL input is essential, use a standard parser and enforce permitted schemes, hosts, ports and resolved destinations. Restrict redirects or revalidate each destination."],
["Contain the fetcher","Separate the worker, restrict outbound traffic and avoid attaching unrelated credentials. Enforce connection deadlines, response size limits and expected media types. Align address checks with the actual connection decision."],
"Avatar import\nProvider     campus-directory\nHost         directory.example\nScheme       HTTPS\nRedirects    disabled\nResult       size-limited image",
"A mock client can assert that an unknown provider causes no connection attempt. A separate network policy limits the worker even if an application check fails.",
"What most reduces unnecessary destination flexibility?",["A fixed provider registry","A longer timeout","A larger response buffer"],"The registry gives the server control over where the request can go.",[30,28])
note("File uploads and extension handling",
"A file name, declared media type and actual content can disagree. Extensions help label files but provide limited assurance about their contents. The risk depends on how the application stores, processes and serves the upload.",
["Validate in layers","Use a small allowlist for the business purpose. Normalize the name, check the type and signature, and decode using a maintained, isolated parser. Set byte, pixel and decompression limits. Quarantine documents pending inspection when appropriate."],
["Separate storage from execution","Generate an internal name and store objects outside executable web paths. Recheck download permission. Serve with the right Content-Type and nosniff. Use attachment disposition or a separate origin for untrusted active content."],
"Avatar policy\nDisplay name   holiday.png\nDeclared type  image/png\nDecoder        valid PNG, 256 × 256\nStored key     media/asset-194\nOutput         freshly encoded thumbnail",
"The image decoder and controlled re-encoding provide stronger evidence than the label alone. An archive importer needs additional limits on entries, paths and expanded size.",
"Which evidence is strongest for an image upload?",["Successful bounded decoding in the expected format","A familiar file icon","A user-provided MIME type"],"A decoder checks the structure of the actual bytes. Isolation and resource limits are still needed.",[31,16])
note("Paths and download boundaries",
"Path traversal occurs when a file operation escapes its intended directory. A display name is a label chosen for people. A storage key should be a controlled reference resolved inside a defined boundary.",
["Use indirect references","Map a document ID to a server-owned storage key after checking access. Avoid joining raw names into file paths. Where a directory is necessary, resolve paths with filesystem-aware routines, including symlink handling and atomic opening where supported."],
["Consider the entire lifecycle","Apply the same boundary to archive extraction, previews, temporary files and deletion. Give each worker a narrow storage role. Logs should identify the document and operation without revealing private server paths."],
"Document ID    syllabus-2026\nOwner          faculty\nVisible name   Course outline.pdf\nStorage key    docs/9a4c\nRead policy    enrolled students",
"Renaming the document changes the display label while the storage key stays fixed. A storage adapter test can assert that every read uses a key issued by the catalog.",
"Which value should the storage adapter resolve?",["An authorized server-owned key","A raw display name","The browser’s local filename"],"The key is issued and scoped by the service after authorization.",[31,21])
note("Deserialization and data integrity",
"Deserialization reconstructs a value from bytes. Native object formats can recreate complex types and trigger unexpected behavior during loading. A simple data format plus a narrow schema reduces what the sender can ask the receiver to construct.",
["Limit the accepted model","Prefer explicit data transfer objects. Validate size, depth, types, required fields and allowed versions before converting to domain objects. Avoid dynamic type selection from client-controlled metadata."],
["Separate trust decisions","Verify origin and integrity where required before interpreting a protected message. Still enforce business rules after decoding. A correctly signed message from a trusted producer can be obsolete or inappropriate for this consumer."],
"Event schema   book.returned / v1\nRequired       bookId string, returnedAt timestamp\nUnknown type   rejected\nSide effects   only after validation",
"A schema rejects a malformed event without creating arbitrary objects. A consumer also checks whether the book is currently on loan and handles duplicate delivery safely.",
"Which property does a verified message signature establish with a trusted key?",["Integrity and signer authenticity","Current user permission","Freshness in every context"],"The signature binds the signed data to a key. Freshness and authorization need separate checks.",[46,36])

note("REST contracts and API inventory",
"An API contract defines the operation, permitted callers, request schema, responses and errors. A maintained inventory connects each version to an owner and lifecycle. Retired clients can keep depending on an older policy long after a newer version ships.",
["Document authorization at three levels","Define who may call the function, which objects they may use and which fields can be read or changed. Include pagination, bulk updates and exports in the contract. Treat a gateway identity as one input to service decisions."],
["Control resource consumption","Set realistic limits on request sizes, result pages and costly operations. Apply per-tenant budgets and global safeguards. Return meaningful errors such as 429 for rate limits, with useful retry guidance where appropriate."],
"GET /courses\nScope       courses.read\nAudience    student portal\nPage size   20 by default, 50 maximum\nResponse    title, credits, public course ID",
"A contract test can compare the returned field set with the declared projection. The inventory records when an old version stops accepting requests and which client owners have migrated.",
"Which field makes a retirement decision actionable?",["An owner and retirement date","A route description alone","A successful response code"],"An accountable owner can coordinate migration and confirm the old service has been removed.",[32,3])
note("GraphQL resolvers and query cost",
"GraphQL lets a client request a selection of fields from a typed schema. A single operation may traverse several relationships and invoke many data sources. Counting HTTP requests gives an incomplete picture of authorization and cost.",
["Authorize the data layer","A resolver returns a value for a field. Share policy checks in a domain service so different paths to the same record enforce the same restrictions. Scope data loaders and cached results to the correct caller or tenant."],
["Bound work per operation","Combine pagination, depth and breadth limits with weighted cost estimates. Account for repeated fields, nested collections and batching. Enforce timeouts at dependent services as well as the entry point."],
"Course list     10 courses\nEach course     up to 5 public lessons\nMaximum rows    10 courses + 50 lessons\nPrivate fields  excluded by policy",
"A depth limit alone says little about the number of child records. If a lesson requires another service, a cost model can assign it a higher weight.",
"Why can one GraphQL request exceed a resource budget?",["One operation may trigger many resolver calls","A schema always disables caching","Every request opens a new port"],"Nested lists can multiply the work under one HTTP request.",[33,3])
note("WebSockets and live sessions",
"A WebSocket supports a long-lived two-way conversation. A successful handshake creates a channel. Each later message may represent a different action, and a user’s permissions can change while the channel stays open.",
["Check connection and message context","Use secure transport and validate the browser Origin against approved sites for cookie-authenticated connections. Authenticate the session. Check membership for each subscription and permission for each published event."],
["Plan for changing state","Expire or revalidate connections when a user signs out, loses a role or reaches a session limit. Bound message size, frequency and queue growth. Log connection decisions without storing personal message contents."],
"10:00  Mira joins the design room\n10:03  Moderator revokes membership\n10:03  Service ends the room subscription\n10:04  New room updates stay private",
"An event-driven revocation path can end a subscription promptly. The important outcome is that the former member receives no further protected events.",
"When should authorization be reconsidered?",["On each action and relevant role change","Only at initial deployment","Only when the tab closes"],"A persistent transport can outlive the permissions that originally allowed it.",[34,17])
note("Third-party APIs and webhooks",
"A webhook is an inbound event notification. Integrations cross organizational boundaries, so a delivery should prove its origin, stay inside a freshness window and produce a predictable result if it arrives twice.",
["Authenticate the event","Follow the provider’s signature specification, including its exact byte representation and timestamp rules. Verify with a trusted library and a dedicated secret or public key. Validate payload shape, destination account and event type."],
["Design for retries","Store a stable event identifier with the business update in an atomic operation. Duplicate deliveries can then return an acknowledgement without repeating the update. Bound outbound client timeouts and handle stale responses explicitly."],
"Delivery A    event-72, invoice paid    recorded\nDelivery B    event-72, invoice paid    acknowledged\nLedger        one payment applied",
"Both messages can have valid signatures. The durable event record addresses repeated delivery. An invoice still needs its own state and amount checks.",
"What prevents a valid retried event from applying a credit twice?",["Atomic event deduplication","A signature alone","Longer signature keys"],"Authenticity and uniqueness are different requirements. Record the event consistently with the update.",[3,32,35])
note("HTTPS and the TLS handshake",
"HTTPS carries HTTP over an authenticated, encrypted channel. In a typical full TLS 1.3 web handshake the client and server negotiate parameters, establish shared key material and authenticate the server before exchanging protected application data.",
["Follow the connection","The client offers supported parameters and key material. The server selects compatible parameters, presents its certificate chain and proves possession of the matching private key. Finished messages authenticate the handshake transcript."],
["Identify termination points","A reverse proxy may terminate the browser connection and open a second connection to the application. Document the protection and identity checks on every hop. TLS cannot control what a recipient does with decrypted data."],
"Browser    →  TLS connection A  →  Gateway\nGateway    →  TLS connection B  →  Orders service\nIdentity A    shop.example\nIdentity B    internal service identity",
"The public certificate covers the first connection. The design also needs a policy for authenticating the backend and handling forwarded identity metadata.",
"What does a browser’s successful HTTPS connection establish?",["A protected connection to the authenticated endpoint","That all business rules are correct","That every downstream hop uses TLS"],"The browser evaluates its own connection. Internal transport and application behavior need separate evidence.",[9,43])
note("Digital certificates and PKI",
"A certificate binds a public key to an identity under an issuer’s signature. Public key infrastructure (PKI) includes the authorities, trust stores, procedures and people responsible for issuing, renewing and revoking those certificates.",
["Read the chain","A leaf certificate names the service in its Subject Alternative Name entries. Intermediate certificate authorities link the leaf to a trust anchor held by the client. The client checks the chain, dates, intended use and hostname under its validation policy."],
["Manage certificate lifecycle","Track the responsible team, private key location, renewal process and expiration alerts. Keep private keys protected. Plan replacement and revocation when a key is suspected of exposure. Revocation checks vary by client and deployment."],
"Trust store       University root CA\nIssuer            Campus issuing CA\nLeaf SAN          portal.example\nRequested host    library.example\nResult            hostname mismatch",
"The chain may be trusted and the dates current. The requested name still has to match an authorized identity in the leaf.",
"Where is the typical DNS identity of a modern web certificate listed?",["Subject Alternative Name","The HTTP response body","The cookie path"],"The client matches the requested host against the DNS names in the SAN extension.",[9,40])
note("Hashing, encryption and signatures",
"Hashing produces a digest. Encryption protects confidentiality with a key. A digital signature lets holders of a public key verify a message created with the corresponding private key. Choose the property that matches the business need.",
["Understand integrity","A plain digest can detect a change against a trusted reference. If the reference can change with the file, it offers little assurance about origin. A message authentication code uses a shared secret, while a digital signature separates signing from verification."],
["Protect stored data","Use a maintained library and an authenticated encryption mode for sensitive values that must be recovered. Follow nonce requirements. For passwords, store a salted adaptive verifier so the original password never needs to be retrieved."],
"Password            adaptive salted hash\nPrivate document    authenticated encryption\nRelease manifest    digital signature\nTransport text      Base64",
"A release verifier needs a trusted public key. A user downloading a private document also needs a confidentiality control and a permission decision.",
"Which mechanism lets many readers verify a release without sharing the signing secret?",["A digital signature","Base64","A public checksum stored beside the file"],"Verification uses a public key while the signing key stays private.",[36,19,12],1)
note("Keys, secrets and rotation",
"Credentials and keys need owners, purposes, access controls, expiry policies and recovery plans. A secret in client-side code is available to everyone who receives that code. Keep privileged operations and their secrets on a trusted service.",
["Limit exposure","Give each workload a distinct identity and only the keys it needs. Use a managed secrets service where suitable. Keep raw values out of source control, logs, analytics, screenshots and build artifacts."],
["Rotate without losing data","Version encrypted records with a key identifier. Move new writes to the new key and migrate old ciphertext or rewrap its data keys. Confirm restoration from protected backups before retiring old decryption capability."],
"Key v2   active for encryption and decryption\nKey v1   controlled decryption during migration\nRetire   only after migration and recovery checks",
"Scheduled rotation can use a transition window. A suspected compromise requires an incident-specific response, including revocation, investigation and a decision about previously exposed data.",
"What should be confirmed before destroying an old storage key?",["Required data and backups remain recoverable","The new key has a longer identifier","A new key exists somewhere"],"A new key cannot automatically decrypt ciphertext created with its predecessor.",[36,37])

note("Content Security Policy",
"Content Security Policy (CSP) tells a browser which resources a document may use and constrains behaviors such as framing and form submissions. A policy reflects the actual dependencies of a particular document.",
["Choose precise directives","default-src provides a fallback for many fetch directives. script-src governs JavaScript sources. object-src restricts plugins. base-uri, form-action and frame-ancestors require separate consideration. For scripts, consider a strict nonce- or hash-based policy."],
["Roll out with evidence","Inventory necessary resources. Use report-only mode to observe violations without enforcing restrictions, configure a reporting destination as appropriate and protect any collected data. Resolve legitimate breaks before enabling enforcement."],
"Content-Security-Policy:\n  default-src 'self';\n  object-src 'none';\n  base-uri 'none';\n  frame-ancestors 'none'",
"This illustrative static page uses only same-origin resources and no inline scripts. The example is wrapped for readability. A real deployment sends one header value and must account for its own dependencies.",
"Which mode observes violations without blocking loads?",["Content-Security-Policy-Report-Only","An enforced default-src policy","X-Content-Type-Options"],"Report-only mode helps teams measure impact before an enforced rollout.",[24,41],5)
note("HSTS, MIME types and legacy headers",
"Strict-Transport-Security (HSTS) lets a site declare a period during which supporting browsers should use HTTPS. X-Content-Type-Options controls MIME sniffing. These policies address different steps in loading a resource.",
["Plan HTTPS coverage","A browser learns an HSTS policy from a secure response. A first visit may precede that policy unless the host is preloaded. Stage the duration and confirm every subdomain supports HTTPS before enabling includeSubDomains."],
["Send accurate media types","Serve resources with correct Content-Type values. nosniff can block scripts and stylesheets with incompatible types. The old X-XSS-Protection browser filter is deprecated. Modern applications rely on safe rendering and CSP."],
"Strict-Transport-Security: max-age=86400\nContent-Type: text/css\nX-Content-Type-Options: nosniff",
"This one-day policy illustrates a staged rollout on an HTTPS host. The stylesheet is explicitly identified as CSS. A longer HSTS commitment requires reliable certificate renewal.",
"Which condition matters before enabling includeSubDomains?",["All affected hosts can sustain HTTPS","Every page is cacheable","Every endpoint serves JSON"],"The policy can make an HTTP-only subdomain inaccessible to browsers that honor it.",[16,41],5)
note("Referrer and Permissions policies",
"Referrer-Policy limits how much of a source URL a browser includes with subsequent requests. Permissions-Policy restricts access to supported browser capabilities such as geolocation, the microphone or the camera.",
["Minimize information leaving the page","strict-origin-when-cross-origin generally sends a full referrer on same-origin requests, just the origin across secure origins, and none on a security downgrade. no-referrer omits it entirely. Keep sensitive values out of URLs in the first place."],
["Delegate capabilities deliberately","Start with the features a route actually uses. An empty allowlist disables a supported feature. A parent page can constrain embedded content further. A browser policy that permits a feature still leaves user permission requirements in place."],
"Referrer-Policy: no-referrer\nPermissions-Policy: camera=(), microphone=(), geolocation=()",
"A text-only reading page has no reason to request these devices. A separate recording page would require its own feature policy and user consent.",
"Does allowing the camera in Permissions-Policy automatically grant camera access?",["No, browser permission may still be needed","Yes, for every iframe","Yes, if HTTPS is enabled"],"Policy establishes an upper bound on access. It cannot supply the user’s permission.",[16,41],5)
note("COOP, COEP and CORP",
"Three similarly named policies govern distinct cross-origin relationships. COOP concerns windows and browsing context groups. COEP governs what a document can embed. CORP expresses which origins can load a particular resource in no-cors mode.",
["Read policies from each side","Cross-Origin-Opener-Policy same-origin can separate a page from cross-origin openers. Cross-Origin-Embedder-Policy require-corp requires suitable permission for cross-origin resources. The resource owner can send Cross-Origin-Resource-Policy."],
["Anticipate integration effects","Check popup-based login or payment flows and the fonts, media and scripts a page depends on. In a suitable secure context, compatible COOP and COEP settings help establish cross-origin isolation. Check the browser’s actual isolation state."],
"Document\nCross-Origin-Opener-Policy: same-origin\nCross-Origin-Embedder-Policy: require-corp\n\nPrivate image\nCross-Origin-Resource-Policy: same-origin",
"The document and image have separate policies. The image owner restricts cross-origin no-cors loading. A third-party asset may need explicit cooperation from its provider.",
"Which policy is set by the resource owner to restrict no-cors embedding?",["CORP","COOP","Referrer-Policy"],"CORP travels with the resource. COOP governs the relationship between browsing contexts.",[16,41])
note("Threat modeling and trust boundaries",
"A threat model describes what the application protects, how information moves, what can go wrong and which controls should prevent or contain harm. It anchors a pentest in user outcomes and design decisions.",
["Draw the relevant flow","Name users, services, data stores and external dependencies. Mark a trust boundary whenever control or assurance changes. Record what identity, permissions and integrity guarantees the receiver can actually rely on."],
["Turn concerns into requirements","For each valuable outcome, capture a plausible failure, business impact, control owner and observable acceptance criterion. Include degraded operation and recovery paths. Review the model again when the architecture changes."],
"Flow          Student uploads an assignment\nBoundary      Browser to submission service\nProtected     Integrity of the submitted version\nRequirement   Only the author can replace a draft\nEvidence      Permission tests and version history",
"An assignment can cross a second boundary when a grading service reads it. That service needs a separate read policy and a decision about how long copies are kept.",
"Which event creates a trust boundary?",["Data moves to a separately controlled service","A page refreshes its styles","A component changes its font"],"A shift in who controls the data or which guarantees apply creates a boundary.",[44,45,1])
note("Dependencies and release integrity",
"Application security depends on libraries, build systems and deployment artifacts. A software bill of materials (SBOM) inventories components. Provenance records how an artifact was produced. Integrity checks connect the approved build to what is deployed.",
["Review the dependency lifecycle","Track direct and transitive dependencies, maintain lockfiles where appropriate and name an owner for upgrades. Evaluate advisories against the deployed version, affected functionality and environment. Record uncertainty when reachability is unknown."],
["Protect build and delivery","Limit build identities, isolate untrusted jobs from release secrets and review pipeline changes. Verify signed provenance against approved builders and sources. Promote an identified artifact and preserve a rollback path."],
"Release     portal 4.2\nInventory   dependency list attached\nProvenance  approved build workflow\nPromotion   verified artifact digest\nRollback    previous approved digest",
"A component inventory helps locate affected releases. A digest binds the deployment to specific bytes, while trusted provenance helps explain where those bytes came from.",
"What does an SBOM primarily describe?",["The software components in a release","Which users consented to tracking","The severity of every possible issue"],"An inventory supports risk analysis, but version context and advisories are still needed.",[39,0,36])
note("Errors and exceptional conditions",
"An exceptional condition is a state outside the ordinary path, such as a timeout, partial database write or unavailable identity service. Security requirements must still hold during these failures.",
["Fail predictably","When authorization cannot be established, withhold the protected action. Bound waiting and retries. Roll back incomplete writes or use a durable recovery process with explicit states. Consider duplicate effects before automatically repeating an operation."],
["Separate audiences","Return a clear user-facing message and a non-sensitive correlation identifier. Send redacted technical details to access-controlled logs. Keep stack traces, database internals, credentials and personal data out of public responses."],
"Payment state     pending confirmation\nUpstream reply    timeout\nUI                Checking your payment\nRecovery          reconcile using original operation ID",
"A timeout may mean the payment succeeded and its acknowledgement was lost. Reconciliation prevents the application from presenting an unverified failure or creating another charge.",
"How should an uncertain payment outcome be represented?",["Pending reconciliation","Definitely failed","Definitely complete"],"When the outcome is unknown, preserve uncertainty until the authoritative record is available.",[38,0,35])
note("Security logging and alerting",
"An audit trail should let an authorized reviewer reconstruct important actions. Alerting adds timely attention to events that need a response. A log entry is useful only if the right team can find, understand and act on it.",
["Define the event contract","Record event time, action, outcome, a pseudonymous actor reference, affected resource category and correlation ID. Use consistent time zones and a structured format. Exclude credentials, raw tokens and unnecessary personal data."],
["Connect detection to response","Document which signals matter, who receives an alert, the expected acknowledgement time and the response procedure. Use synthetic events to exercise delivery and record the result. Restrict retention, access and alteration of records."],
"event      recovery_method_changed\nactor      member-42\nresult     success\ntrace      demo-781\nfollow-up  notify account owner",
"The internal event supports investigation. A separate user-facing sign-in history can provide device, approximate location and time while keeping internal identifiers private.",
"Which field is appropriate for linking related events?",["A non-secret correlation ID","The entire session cookie","The password reset link"],"A correlation identifier connects events without granting access to an account.",[37,18])

note("Scope and rules of engagement",
"A penetration test starts with written authorization from the appropriate owner. Define the service, permitted environments, dates, identities and activities explicitly. A domain name by itself rarely describes the full boundary.",
["Record exclusions and dependencies","List vendor-managed services, shared infrastructure, real customer records and sensitive workflows separately. Identify which are excluded. Document any approved test data, rate limits, backup requirements and evidence retention period."],
["Agree on escalation","Name a primary contact and an alternate. Distinguish an urgent incident from an ordinary finding. Set stop conditions for unexpected impact or sensitive data, with a clear decision maker for resumption."],
"Training scope\nIncluded     disposable classroom app\nAccounts     seeded learners and instructor\nExcluded     external identity provider\nStop         any non-synthetic record appears",
"An application can redirect to an identity provider run by a different organization. The authorization record should resolve that boundary before any assessment activity.",
"What is the appropriate response to an unexpected real customer record?",["Pause and notify the agreed contact","Collect additional records","Continue under the original assumption"],"Stop conditions protect real users and give the owner control over incident handling.",[2,1])
note("Application maps and technology evidence",
"Footprinting describes the broader context of an application. Fingerprinting concerns identifying particular technologies. An assessment inventory should distinguish verified deployment facts from clues and attach confidence to each claim.",
["Start from owner-provided material","Use the architecture diagram, service catalog, dependency inventory, API description and data-flow records. Capture ownership, environment, user roles, information classes and connections to external services."],
["Weigh the quality of evidence","A response banner can come from an intermediary. A client asset can be stale. Prefer the release manifest or deployment record when naming a version. Public metadata and robots directives describe intended use and do not provide access control."],
"Component   Student portal\nClue        Framework label in documentation\nEvidence    Approved release inventory\nConfidence  Confirmed for the named build only",
"A framework label alone cannot prove that a particular defect exists. Record uncertainty and tie any conclusion to the release and component actually documented.",
"What best supports an exact component version claim?",["A verified deployment manifest","The login page design","An old page footer"],"A deployment record establishes the connection between component and build more directly.",[39,44,2])
note("Reading HTTP evidence in context",
"A useful evidence record connects an action to the request, the response and the resulting business state. A browser’s Network panel, an approved proxy history such as Burp Suite, or a sanitized HTTP archive can represent the same exchange differently.",
["Annotate the exchange","For a synthetic classroom transaction, label the method, resource, actor role, time and operation identifier. Separate what the client asked for from what the server confirmed. A redirect or queued job may require a later event to explain the result."],
["Protect the artifact","HTTP archives can contain cookies, authorization fields, private query values and entire response bodies. Use synthetic data, strip sensitive fields and inspect the sanitized copy before sharing. Record time zone and build with the evidence."],
"Event       Save reading preference\nResponse    202 Accepted\nWorker      preference_saved, trace demo-12\nState       language now English\nSecrets     removed from evidence",
"The 202 establishes acceptance for processing. The worker record and the final setting support the stronger claim that processing finished.",
"Which observation confirms that an asynchronous change completed?",["A matching final state and completion record","A 202 response alone","A button click"],"Acceptance and completion can occur at different times.",[47,4,37],0)
note("OWASP coverage and review checklists",
"The OWASP Top 10 is an awareness list of major risk categories. ASVS expresses verifiable requirements. The Web Security Testing Guide (WSTG) organizes assessment work. API Security Top 10 adds a service-specific perspective.",
["Build a coverage register","For each applicable requirement, record the version, component, expected behavior, evidence and result. Distinguish pass, fail, blocked, unreviewed and not applicable. Give a reason for exclusions and retain the denominator when reporting coverage."],
["Communicate assurance honestly","One risk category can span many controls. A single passing example cannot establish coverage for every workflow. Record user roles, environments and limitations so a later reader can understand the scope of the conclusion."],
"Topic       Access control / A01:2025\nRequirement Only authors may delete drafts\nEvidence    Policy fixture and sanitized audit event\nResult      Pass for the classroom draft service\nGap         Scheduled exports unreviewed",
"The result applies only to the reviewed service and role combinations. The table below links each 2025 risk to the most relevant starting note.",
"Which OWASP project is designed around verifiable application requirements?",["ASVS","Top 10","Threat Dragon"],"ASVS helps define acceptance criteria. The Top 10 organizes awareness and Threat Dragon supports modeling.",[0,1,2,3])
note("Writing a useful finding",
"A finding should make it easy for an owner to understand the gap, the supporting evidence and the decision required. State the affected component and boundary, then describe the specific expected and observed outcomes.",
["Separate observation from inference","Include the environment, release, preconditions, synthetic role and minimal evidence. State what the records show. Explain plausible consequences separately and make uncertainty explicit. Avoid claims about unrelated services."],
["Make the fix verifiable","Name the failed control and the team that owns it. Define the outcome of a successful change and at least one legitimate action that must continue to work. Keep sensitive evidence in restricted storage."],
"Title      Sign-out event missing from activity history\nExpected   Account owner sees session end time\nObserved   Demo account shows sign-in only\nEvidence   Redacted history, fixture A, build 7\nImpact     Owner cannot confirm the session end time",
"The history gap limits visibility. It does not establish that the session remained usable. That claim would need independent evidence from the session service.",
"What belongs in the observation section?",["A specific result linked to evidence","An unverified worst case","An assumed root cause"],"Report observed behavior first and label deductions as analysis.",[2,37,1])
note("Severity, CVSS and business risk",
"Severity describes potential technical impact under stated conditions. Business risk also depends on the environment, affected workflow, exposure, compensating controls and cost of disruption. Keep the reasoning visible even when using a score.",
["Document the scoring basis","CVSS v4.0 groups metrics into Base, Threat, Environmental and Supplemental. Record the version, vector, assumptions and reasons for metric values. Supplemental metrics provide context without changing the numerical score."],
["Prioritize with the owner","Identify the affected data, user population, important dependencies, existing controls and operational consequences. Record confidence separately. Missing evidence is a reason to qualify the assessment rather than assign false precision."],
"Observation   Audit timeline incomplete\nExposure      Account owners in one product\nControl       Central security log retained\nConsequence   Slower self-service investigation\nDecision      Product owner schedules correction",
"The central log reduces the investigation impact for security staff. It leaves a visibility gap for users. A prioritization note can preserve both facts without inventing a numerical CVSS value.",
"What makes a published CVSS score easier to review?",["Its version, vector and rationale","Just the priority label","Only its rounded number"],"The vector records metric choices. The rationale explains why those choices fit the evidence.",[15,1])
note("Remediation and regression tests",
"A useful remediation addresses the failed control at a shared enforcement point. It specifies who owns the work, how to verify it and what user behavior must remain available.",
["Separate containment from repair","A temporary restriction can reduce exposure during development. Give it an owner, an expiry and a review date. The durable correction should enforce the intended rule wherever the same decision is made."],
["Write balanced acceptance criteria","Pair a denied case with a permitted case. Check the resulting state, relevant audit record and neighboring workflows. Use a deterministic fixture so the test can run automatically during future releases."],
"Rule       Only authors can edit a draft\nAllowed    Author saves a change\nDenied     Reviewer cannot change the draft\nPreserved  Reviewer can still comment\nEvidence   Saved version and policy decision",
"A fix that disables all editing would satisfy only the denied case. The paired checks protect intended functionality and the permission boundary together.",
"Why include a permitted case in a security regression test?",["To detect a fix that breaks valid use","To replace the denied case","To estimate traffic volume"],"A reliable control blocks prohibited behavior while preserving the authorized workflow.",[20,1])
note("Retesting and closure",
"A retest is a scoped decision about a specific fix on a named release. It compares current evidence to the original acceptance criteria and records anything that remains unknown.",
["Preserve comparability","Use the same approved role relationships, synthetic data and relevant configuration. Record the new build identifier. Compare the business result and audit evidence with the earlier record. Document changed assumptions and additional coverage separately."],
["Choose an honest status","Use resolved when all required outcomes are confirmed. Keep partial fixes open with the remaining gap. Mark blocked when validation could not run. Accepted risk needs an accountable decision, rationale and review date."],
"Finding     ACT-04\nBuild       7.1\nVerified    History shows manual sign-out\nPending     Idle expiry event unverified\nStatus      Partial, follow-up assigned",
"The acceptance criteria required both manual sign-out and idle expiry. A passing result on the first path supports partial progress. Closure still depends on the second path.",
"How should a required check be recorded when its environment is unavailable?",["Blocked, with the reason","Resolved","Passed by assumption"],"A blocked check communicates a limit on assurance and preserves the need for follow-up.",[2,1])

for(const [id,ref] of Object.entries({2:52,6:54,7:50,19:56,27:55,28:48,29:49,31:51,33:57,35:53})) lessons[id].refs.push(ref)
lessons[29].refs.push(58)
const tables={
0:[['Part','Example','Purpose'],['Scheme','https','Select the protocol'],['Authority','library.example','Identify the service'],['Path','/books','Name the resource'],['Query','?topic=web','Supply a filter'],['Fragment','#chapter-2','Select a location client-side']],
1:[['Method','Safe','Idempotent'],['GET','Yes','Yes'],['HEAD','Yes','Yes'],['OPTIONS','Yes','Yes'],['TRACE','Yes','Yes'],['PUT','No','Yes'],['DELETE','No','Yes'],['POST','No','No guarantee'],['PATCH','No','No guarantee'],['CONNECT','No','No']],
2:[['Class','Codes and meanings'],['1xx','100 Continue · 101 Switching Protocols · 103 Early Hints'],['2xx','200 OK · 201 Created · 202 Accepted · 204 No Content · 206 Partial Content'],['3xx','301 Moved Permanently · 302 Found · 303 See Other · 304 Not Modified · 307 Temporary Redirect · 308 Permanent Redirect'],['4xx','400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 405 Method Not Allowed · 409 Conflict · 413 Content Too Large · 415 Unsupported Media Type · 422 Unprocessable Content · 429 Too Many Requests'],['5xx','500 Internal Server Error · 502 Bad Gateway · 503 Service Unavailable · 504 Gateway Timeout']],
3:[['Value','Percent encoded','Base64'],['Space','%20','IA=='],['+','%2B','Kw=='],['/','%2F','Lw=='],['&','%26','Jg=='],['é (UTF-8)','%C3%A9','w6k=']],
6:[['Claim','Interpretation'],['iss','Issuer responsible for the token'],['sub','Subject identifier in the issuer’s namespace'],['aud','Intended recipient or recipients'],['exp','Time at or after which the token expires'],['nbf','Earliest time at which the token can be accepted'],['iat','Time the token was issued'],['jti','An identifier for this token']],
24:[['API risk · 2023','Design question'],['API1 · Object access','Does the caller have a grant for this particular record?'],['API2 · Authentication','Which identity and token checks gate this operation?'],['API3 · Object properties','Which fields may the caller see or change?'],['API4 · Consumption','How are time, size and cost bounded?'],['API5 · Function access','Who may perform administrative actions?'],['API6 · Sensitive flows','Which business actions require quotas or confirmation?'],['API7 · SSRF','Which external destinations may the service contact?'],['API8 · Configuration','How are deployed settings verified?'],['API9 · Inventory','Who owns each active version?'],['API10 · Integration trust','How are third-party responses validated?']],
32:[['Header','Review focus'],['Content-Security-Policy','Script and content sources, frames and form destinations'],['Strict-Transport-Security','Duration and HTTPS readiness'],['X-Content-Type-Options','nosniff and correct MIME types'],['X-Frame-Options','Legacy embedding restrictions'],['X-XSS-Protection','Deprecated filter, avoid relying on it'],['Referrer-Policy','URL information shared by browsers'],['Permissions-Policy','Access to browser features'],['Cross-Origin-Opener-Policy','Top-level browsing contexts'],['Cross-Origin-Embedder-Policy','Permissions required for embedding'],['Cross-Origin-Resource-Policy','Cross-origin use of no-cors resources']],
43:[['OWASP Top 10 · 2025','Start with'],...['Broken Access Control','Security Misconfiguration','Software Supply Chain Failures','Cryptographic Failures','Injection','Insecure Design','Authentication Failures','Software or Data Integrity Failures','Security Logging and Alerting Failures','Mishandling of Exceptional Conditions'].map((s,i)=>['A'+String(i+1).padStart(2,'0')+' · '+s,[12,32,37,30,8,36,4,23,39,38][i]])]
}
const extraTopics=[
 ['HTTP & Proxy Risks','Request smuggling, host validation, cache poisoning, and response splitting.','Vulnerabilities','server','#7ec9ff'],
 ['Browser Attack Surfaces','DOM-based XSS, prototype pollution, web messaging, and redirects.','Vulnerabilities','window','#fe9998'],
 ['Identity Threats','SAML, account abuse, recovery, session fixation, and replay.','Vulnerabilities','lock','#d69aff'],
 ['Interpreters & Exports','LDAP, XPath, formula injection, template safety, and regex complexity.','Vulnerabilities','braces','#e9bc66'],
 ['Deployment Security','File inclusion, information disclosure, cloud access, and DNS ownership.','Defenses','cube','#72d5ff'],
 ['API Abuse & Web Integrity','Resource limits, sensitive workflows, client dependencies, and cross-site leaks.','Defenses','shield','#6ee4c0']
]
for(const [name,desc,category,art,color] of extraTopics)topics.push({name,desc,category,art,color,id:topics.length})
note("HTTP request smuggling",
"Request smuggling is a message-boundary disagreement. A gateway and a downstream server can interpret a stream of HTTP messages differently. On a reused connection, that disagreement can associate a processing decision or response with the wrong request.",
["Understand the boundary","HTTP/1.1 needs a consistent rule for where a message body ends. A proxy that changes protocol versions must translate framing without introducing ambiguity. Security checks at the edge depend on the application receiving the same logical message."],
["Enforce a shared interpretation","Use maintained protocol implementations, reject ambiguous framing at the boundary and close connections when synchronization is uncertain. Align gateway and origin policies. Review conformance results whenever a proxy or protocol changes."],
"Gateway record     One accepted logical request\nOrigin record      One corresponding operation\nInvalid framing    Rejected before forwarding\nConnection         Closed on parsing failure",
"A component conformance record can document the expected behavior without placing other users on a shared test connection. A disagreement is a reason to inspect the architecture before assigning impact.",
"What property must the gateway and origin agree on?",["Where each message ends","The order of UI components","The user's screen resolution"],"The request boundary determines which bytes belong to the operation each component handles.",[59,43])
note("Host header and forwarded identity",
"Virtual hosting uses the requested authority to select a service. Host header injection becomes a concern when untrusted request metadata controls a security-sensitive URL or routing decision. Forwarding headers also carry information whose reliability depends on the proxy chain.",
["Give each value a trust source","Validate the authority against configured service names. Use the configured public origin for account links and external callbacks. Support custom domains through a verified tenant registry."],
["Define the proxy contract","Only trusted ingress components should supply authenticated forwarding metadata. The ingress strips or overwrites untrusted copies. Each downstream service must know which proxy is authoritative and how the chain is interpreted."],
"Public origin     https://portal.example\nBackend identity  portal service\nEmail link base   configured public origin\nTenant alias      verified domain registry",
"A notification worker can construct a recovery link even when it runs long after the original HTTP request. This design leaves no dependence on a caller-provided hostname.",
"Which source should determine an account recovery link’s origin?",["The registered application origin","An arbitrary request hostname","A free-text profile field"],"An origin held in trusted configuration binds the link to a known service.",[80,67,43])
note("Cache poisoning and cache deception",
"A shared cache stores responses for reuse across requests. Cache poisoning concerns an unintended response being reused for others. Cache deception concerns a private response being treated as publicly cacheable. Both require examining the actual caching policy.",
["Define response equivalence","A cache key identifies requests that may share a representation. Include the response-changing dimensions the cache supports, for example language through Vary. Keep personalized material outside shared storage when the separation is uncertain."],
["Review delivery rules","Align content classification between the application and edge. Path appearance alone is insufficient evidence of public content. Confirm that custom cache rules respect private and no-store responses. Include invalidation procedures in incident planning."],
"Public catalog   varies by language\nAccount page     private, no-store\nCache decision   public catalog only\nInvalidation     owned by delivery team",
"The translated catalog can be cached if the language variants remain separate. A personalized account page requires a different reuse policy regardless of its visual similarity.",
"What should two responses sharing a cache entry have in common?",["They are interchangeable for the relevant callers","They use the same CSS","They have the same byte count"],"A cache entry should only be shared where the representation is appropriate for each caller.",[52,60])
note("Header injection and response splitting",
"An HTTP response contains structured control fields followed by content. If a value can change the structure of those fields, the response may acquire unintended metadata. Response splitting is a more severe case involving message boundaries.",
["Use typed response APIs","Set cookies, redirects and download names with supported framework methods. Apply a strict format constraint to field values and reject disallowed control characters. Keep display text in an appropriate body context."],
["Check serialization ownership","Document which component writes each field. Retain library validation when adapting between protocols. Integration assertions can compare the final approved field names and ensure invalid values produce a controlled error."],
"Export name      Study notes.pdf\nField writer     Framework attachment helper\nMedia type       application/pdf\nInvalid label    Reject before serialization",
"Setting the download name through a typed helper centralizes quoting and validation. This is a different control from HTML output encoding in the page body.",
"Which component should own HTTP field serialization?",["A validated HTTP response API","An HTML template","A CSV serializer"],"Each format has its own grammar. An HTTP-aware library can enforce the correct field boundaries.",[75,59])
note("DOM-based XSS and Trusted Types",
"A page can introduce cross-site scripting entirely during client-side processing. Data read from a URL fragment, storage or an incoming message can reach a DOM operation that interprets markup or code. A server-side template review alone misses that transition.",
["Classify the destination","Text nodes, navigation URLs and HTML fragments require different rules. For a plain heading, set textContent. For a URL, parse it and authorize the destination. Use a maintained sanitizer for deliberately supported rich text."],
["Constrain high-risk sinks","Trusted Types can require supported injection sinks to receive typed values created by a policy. Review the policy itself, since a permissive converter weakens the guarantee. Browser support and migration requirements need separate consideration."],
"Input         Saved reading-list title\nDestination   Heading text node\nOperation     heading.textContent = title\nInvariant     The title adds no HTML elements",
"An automated view test can compare textContent with the original title and assert that no extra child elements exist. The assertion represents a rendering requirement.",
"Where can a DOM-based XSS problem originate?",["In browser processing of local data","Only in a database","Only in a server redirect"],"The browser can transform data into active content without the value appearing in an HTTP response.",[61,73,22])
note("Prototype pollution",
"JavaScript objects can inherit properties from a prototype. Prototype pollution occurs when an unintended change to a shared prototype alters property lookup elsewhere. The consequence depends on what code later reads the inherited value.",
["Keep configuration explicit","Accept only known configuration fields. Avoid broad recursive merges of untrusted data. Prefer Map or null-prototype dictionaries for arbitrary keys. Keep object-handling dependencies maintained."],
["Separate inherited and owned properties","Use own-property checks when a field must come from the current record. Define explicit defaults. Authorization rules should derive from verified server policy, independently of a client’s preference object."],
"Preferences schema\nAllowed      theme, language\nDefault      theme = dark\nPermission   calculated separately on server",
"The parser constructs a new preference record containing two recognized fields. A UI preference cannot become a policy attribute through inheritance.",
"Which structure avoids inherited object keys in a string-keyed dictionary?",["A null-prototype object","An ordinary object with implicit defaults","An HTML string"],"A null-prototype dictionary has no Object.prototype chain. Input validation still matters.",[62,28])
note("Web messaging and browser storage",
"postMessage permits windows to communicate across origins. Web storage keeps text accessible to scripts in its origin. Both can cross a trust boundary when code treats the sender or stored value as automatically reliable.",
["Check endpoints and message shape","Send to the exact intended origin. At the receiver, check the sender origin, expected window reference and a schema for each supported message. Treat data as data and recheck authority for sensitive actions."],
["Limit persistent exposure","localStorage normally persists across visits. sessionStorage is scoped by origin and top-level browsing context. Neither protects a secret from script running in the same origin. Avoid storing long-lived authentication credentials there."],
"Widget message\nOrigin       https://viewer.example\nWindow       registered preview frame\nType         pageChanged\nPayload      page number from 1 through 100",
"The handler can update a page indicator after validating the source and range. It has no reason to accept arbitrary instructions or account data.",
"What should a receiving window validate?",["Expected origin, source window and schema","The payload length alone","The sender's window title"],"A trusted origin identifies an allowed site. The window and schema narrow what is expected from that site.",[63,42])
note("Open redirects and window relationships",
"An open redirect lets an untrusted destination determine where a service sends a visitor. A user who recognizes the first domain may assume the final destination is also trusted. Redirects are especially sensitive around sign-in and account changes.",
["Constrain navigation","Prefer destination identifiers that resolve to known local routes. Where external redirects are necessary, parse the URL with a standards-based library and allow only approved scheme, host, port and path combinations."],
["Isolate newly opened windows","Reverse tabnabbing concerns a newly opened page influencing the opener’s navigation. Explicit noopener documents the desired separation for links. Consider opener policy for the whole document, accounting for legitimate popup workflows."],
"Destination ID    library\nResolved route    /my-library\nUnknown ID        local home page\nExternal help     approved link with noopener",
"The destination identifier can be checked without accepting a complete user-defined URL. OAuth redirect URIs have their own registration and exact matching requirements.",
"How can a service keep post-login navigation inside approved pages?",["Map route identifiers to fixed destinations","Trust any URL with a familiar label","Rely solely on link color"],"A server-controlled mapping keeps navigation decisions within a reviewed set.",[64,11,63])
note("SAML federation and assertion trust",
"Security Assertion Markup Language (SAML) uses XML assertions to communicate identity information between an identity provider and a service provider. The receiving service must establish which exact assertion it trusts and whether the assertion belongs to this transaction.",
["Bind verification to consumption","Use a maintained SAML implementation and trusted federation metadata. Validate the required signature coverage and consume the exact verified element. Consistent element selection helps prevent XML signature wrapping problems."],
["Check context and lifetime","Apply issuer, audience, recipient, destination and time checks required by the profile. Correlate a service-initiated response with the original request. Prevent repeated assertion use and map external attributes to local privileges explicitly."],
"Identity provider   Campus SSO\nAudience            Student portal\nRequest binding     matched\nAssertion lifetime  valid\nLocal role          student",
"A valid assertion for a different campus application belongs to a separate trust relationship. The service should refuse it even if the identity provider is familiar.",
"Which assertion should supply identity attributes?",["The exact assertion covered by validated trust checks","The first XML element encountered","The most recent looking element"],"The data consumed must be the same data that verification authenticated.",[65,29])
note("Credential abuse and MFA fatigue",
"Credential stuffing involves reuse of exposed credential pairs. Password spraying and brute-force guessing involve different patterns of password guesses. MFA fatigue describes pressure on a user to approve sign-in prompts they did not initiate.",
["Reduce dependence on reusable secrets","Offer phishing-resistant authenticators, screen newly chosen passwords against known compromised values and apply proportionate throttling. Balance abuse controls against the risk of locking legitimate users out."],
["Protect the approval experience","Show clear transaction context where prompts remain necessary. Limit repeated requests, provide an easy denial and report option, and record unfamiliar activity. Treat changes to enrolled factors as sensitive events."],
"User did not initiate sign-in\nRecommended response   Deny and report\nAccount dashboard      Recent device activity\nSupport workflow       Review and revoke affected sessions",
"A trusted support channel should help the user confirm what happened without asking them to disclose a one-time code. Review aggregate signals alongside user reports.",
"What is an appropriate action for an unexpected MFA prompt?",["Deny it and report it through a trusted channel","Approve to clear it","Forward a one-time code"],"An unsolicited request is a reason to protect the account and investigate.",[79,66,18])
note("Account enumeration and recovery integrity",
"Account enumeration is an information leak about who has an account. Recovery flows also need to ensure that only a verified owner can replace credentials. Public responses and the private recovery channel serve different audiences.",
["Use consistent public behavior","Provide a generic acknowledgement for recovery requests. Account-dependent processing should avoid distinguishable public outcomes, including large timing differences. Bound notification volume to protect inboxes and support capacity."],
["Protect the recovery path","Issue an unpredictable, short-lived, single-use proof for one purpose and account. Build links from trusted configuration. Require appropriate verification for high-value accounts and notify the owner of important changes."],
"Public reply     If an account matches, instructions will follow.\nPrivate delivery Verified contact only\nAfter reset      Consume proof and apply session policy",
"The public interface communicates next steps without confirming account membership. An internal audit event can still record a precise outcome with minimal personal data.",
"What should the public reset confirmation disclose?",["The same generic next step for all requests","Whether the email is registered","The stored recovery destination"],"A consistent message reduces unnecessary disclosure while still helping the owner.",[67,18])
note("Session fixation, hijacking and replay",
"Session fixation concerns a session identifier persisting across a change in authentication state. Session hijacking concerns unauthorized use of an active session. Replay is the repeated use of a previously valid message or credential outside its intended context.",
["Rotate on trust changes","Create a new identifier when authentication succeeds or privilege increases. Invalidate the old server record and transfer only approved anonymous state. Maintain a server-side inventory for account-wide session revocation."],
["Limit the value of a copied credential","Combine secure transport, appropriate cookie protections, short lifetimes and revocation. For sensitive operations, consider fresh authentication or transaction-specific confirmation. Avoid logging bearer credentials."],
"Before login    Anonymous cart, handle A\nAfter login     New handle B, cart retained\nPrior handle    Invalidated\nLogout          Handle B revoked",
"The cart is useful state. The old authorization context should end. A session unit test can check retirement of A and eventual revocation of B without exposing either raw identifier.",
"What prevents an anonymous identifier persisting into an authenticated session?",["Rotation plus invalidation at login","A longer expiration","Renaming the login button"],"The trust transition must change which server-side session is accepted.",[17,8,10],2)

note("LDAP and XPath injection",
"LDAP filters select directory entries. XPath expressions navigate XML documents. If a program builds a query language directly from untrusted text, a value may change how a selection is interpreted. These languages require different safeguards.",
["Choose context-specific controls","For LDAP, distinguish search filter values from distinguished names. Each has its own escaping rules. For XPath, bind variables through a supported query API or select from fixed expressions and compare values in application code."],
["Restrict the search boundary","Use a restricted directory identity, approved attributes and a known search root. Filter results to the fields the caller needs. Avoid constructing access-control policy around a broad search result."],
"Directory lookup\nInput      Display name as a text value\nScope      Enrolled student entries\nResult     Public display name only",
"A name with punctuation should remain a name in both the directory and a downstream XML report. Encoding once for one language gives no guarantee in the other.",
"What determines the correct escaping or binding strategy?",["The destination language and expression context","The input field label","The file size"],"LDAP filters, directory names and XPath expressions have separate grammars.",[68,74,28])
note("CSV and spreadsheet formula injection",
"A CSV file is text, but spreadsheet software may interpret some cell values as formulas when it opens the file. A value stored as a customer label in a database may enter a different execution context during export.",
["Know the receiving application","Identify the spreadsheet clients and import modes the business supports. Correct CSV quoting protects field boundaries. The spreadsheet’s decision to treat a field as a formula is an additional concern."],
["Preserve text intentionally","Where possible, use a spreadsheet format and writer that explicitly store untrusted fields as text. For required CSV delivery, define and verify a compatible neutralization policy. Account for delimiters, line breaks and round trips through supported clients."],
"Export column   Customer label\nSource type     Text\nWorkbook type   Explicit string\nAcceptance      Displayed literally on opening and reopening",
"A regression review should include punctuation, leading symbols and multiline values. Check that the exported value stays a single literal cell and that legitimate content remains readable.",
"Why can correct CSV quoting be insufficient?",["A spreadsheet may still interpret the cell as a formula","CSV quoting encrypts every value","CSV has no field boundaries"],"A valid CSV field and a spreadsheet text cell have different interpretation rules.",[69,28])
note("Server-side template injection",
"A server-side template engine merges a template with data to generate a document. Template injection becomes possible when text intended as a value becomes part of the template language. Its impact depends on the engine and the capabilities exposed to it.",
["Keep source and values separate","Select templates from a controlled registry and pass data in a limited view model. A message editor can offer approved placeholders without granting access to a general-purpose expression language."],
["Reduce engine capabilities","Keep application services, filesystem handles and secrets out of the rendering context. If user-authored templates are essential, choose a restricted engine, isolate rendering and bound computation. Escape the rendered output for its destination."],
"Template ID    reminder-basic\nAllowed data   firstName, dueDate\nOutput         HTML email\nUnavailable    Application service objects",
"A template registry limits who controls the instructions. Autoescaping helps protect the email body from unsafe markup but cannot make arbitrary server-side template source trustworthy.",
"What controls which instructions a template engine evaluates?",["A fixed reviewed template with a limited data model","HTML escaping of the final email alone","TLS on the mail server"],"The template source defines the program the renderer evaluates.",[28,22,27])
note("Regular expression denial of service",
"Regular expression denial of service, often shortened to ReDoS, is a processing-cost problem. Some backtracking engines may explore many competing interpretations before deciding whether text matches. Slow validation can occupy a shared worker.",
["Set a cost boundary","Apply a reasonable size limit before matching. Prefer a straightforward parser or a linear-time matching engine for untrusted data where appropriate. Avoid ambiguous patterns and use engine-supported time limits where available."],
["Treat performance as a requirement","Specify the maximum accepted input and a processing budget. Review bounded performance results in isolated automated tests. Decide how a timeout returns a controlled validation error and releases resources."],
"Form field         Short course code\nAllowed length     3–12 characters\nAllowed alphabet   Uppercase letters and digits\nParser             Simple character checks",
"The simple grammar needs no complex regular expression. A clear parser makes both runtime cost and user-facing feedback easier to reason about.",
"What should happen before an expensive validation step?",["Check a meaningful input size limit","Increase the global request timeout","Duplicate the workload"],"A cheap size check bounds the work admitted to the next stage.",[70,71,28])
note("Local and remote file inclusion",
"File inclusion occurs when a program selects content for interpretation as part of its own output or code. Local file inclusion (LFI) concerns local sources. Remote file inclusion (RFI) concerns external sources. The consequences depend on how the runtime treats the selected content.",
["Separate content from executable templates","A document download should use a data-only storage interface. Application templates should come from a trusted deployment bundle. Keep uploaded files outside all locations used for loading executable components."],
["Control resource selection","Map user preferences such as language to a short registry of allowed resources. Disable unnecessary remote include features and restrict filesystem permissions. Keep dependency and plugin loading inside the release process."],
"Language choice   Kannada\nTemplate registry kn → approved local template\nUnknown language  default template\nUploaded files    separate object store",
"The selected language changes a registry key. It never determines a raw filesystem path or network location. This is distinct from a path traversal issue in a download handler.",
"Which design protects language template selection?",["Map supported languages to packaged templates","Use the requested filename directly","Trust a filename extension alone"],"An approved registry separates user choices from code and resource locations.",[76,31])
note("Information disclosure and misconfiguration",
"Information disclosure includes the unintended release of business data, secrets or internal implementation details. Security misconfiguration describes settings that deviate from the deployment’s intended security baseline. The impact depends on the information and audience.",
["Classify the exposure","Separate public metadata from sensitive data. A technology label is a clue, while an exposed secret can grant access and requires a different response. Minimize evidence and avoid duplicating private values in tickets."],
["Manage production defaults","Use a reviewed deployment baseline for diagnostic features, generated documentation, error pages and static assets. Keep environment-specific credentials outside distributable artifacts. Compare released settings to that baseline and record exceptions."],
"Client sees      Request could not be completed\nReference        demo-857\nOperations sees  Redacted diagnostic event\nAccess           Restricted support role",
"The correlation reference supports troubleshooting without exposing stack traces. A legacy banner alone needs context before it is rated as a material security finding.",
"Which design supports diagnosis while limiting public details?",["A correlation ID linked to restricted logs","Public stack traces","A complete environment dump"],"Support staff can locate the event without sending internal details to every reader.",[38,72,37])
note("Cloud storage and signed links",
"An application may enforce access correctly while an independent storage policy grants a broader audience. A pre-signed download URL is a temporary bearer capability. Anyone holding it may be able to exercise the signed permission during its lifetime.",
["Evaluate effective access","Review the intersection of identity policy, resource policy, public access controls and tenant boundaries using the provider’s policy model. Keep private assets separate from deliberately public content and minimize each workload’s grant."],
["Limit delegated access","Authorize the caller before issuing a link. Bind the grant to a specific object and operation, keep it short-lived and avoid recording the full URL in analytics. Plan for early revocation according to the storage provider’s capabilities."],
"Private transcript\nIssuer       Student records service\nScope        Read one approved object\nLifetime     Five minutes in this example\nAudit        Record ID and issuance time only",
"A short lifetime reduces the exposure window. It does not establish the identity of whoever later presents the link. Sensitive workflows may require an authenticated download service.",
"Why avoid logging the entire signed URL?",["It may grant temporary access to the object","It is always larger than the object","It permanently revokes access"],"A still-valid signed link can function as a credential.",[20,72,37])
note("Dangling DNS and subdomain takeover",
"A custom hostname can outlive the service it points to. A dangling DNS reference creates a takeover risk if the external platform permits another party to claim the referenced resource or binding. A stale record alone does not prove takeover is possible.",
["Track domain ownership","Record the DNS owner, service owner, custom-domain verification and planned retirement date. Prefer providers that enforce ownership verification. Include third-party campaign sites and retired integrations in lifecycle records."],
["Coordinate retirement","Remove or repoint obsolete DNS references while the underlying resource is still controlled. Account for DNS caching and provider-specific retention. Confirm the binding, traffic and certificate arrangements are retired as intended."],
"Change record     Retire campaign page\nDNS owner         Web platform team\nService owner     Marketing operations\nClosure evidence  Approved DNS and provider records",
"A retirement checklist makes the dependency visible to both teams. A finding should distinguish a stale reference from a confirmed loss of domain control.",
"Which lifecycle decision reduces dangling-record risk?",["Coordinate DNS retirement with resource deletion","Delete the resource and leave DNS indefinitely","Track only the certificate date"],"The hostname and the external service have separate lifecycles and need coordinated ownership.",[78,72])
note("Resource exhaustion and cost controls",
"An API can spend processor time, memory, bandwidth or money on each request. Unrestricted resource consumption includes expensive downstream operations and paid integrations. Availability depends on bounding the total work a caller can trigger.",
["Budget dimensions separately","Limit result sizes, uploaded bytes, concurrent jobs and expensive operations. Use per-tenant controls alongside system-wide capacity limits. A flat request counter may understate the cost of a report or nested query."],
["Handle overload gracefully","Use bounded queues, deadlines, backpressure and cancellation. Restrict automatic retries. Monitor downstream spending and define what the user sees when capacity is exhausted."],
"PDF export policy\nPer workspace   Two concurrent jobs\nPer job         Fifty pages in this example\nQueue full      Defer with retry guidance",
"Concurrency controls keep a single workspace from occupying every worker. A separate page cap bounds the cost of one admitted job. The numbers are illustrative.",
"Why might a simple request count be misleading?",["Different operations consume different resources","All requests have the same cost","Rate limits always imply authorization"],"One large export can consume far more time and memory than a small read.",[83,71,33])
note("Abuse of sensitive business flows",
"A service can authorize each request correctly and still permit harmful use of a legitimate business process. Examples include inventory hoarding, promotion misuse and excessive verification notifications. The relevant limit comes from the intended business outcome.",
["Express the fairness rule","Define who is eligible, how much they may reserve and when unused capacity returns to the pool. Consider linked actions across channels. Avoid treating one IP address as a reliable identity for a household or campus."],
["Monitor the business result","Measure completed transactions, expired reservations, abandonment and legitimate user friction. Combine quotas with expiration and review processes. Include an accessible exception path for genuine high-volume customers."],
"Course booking\nUser entitlement    One active hold per course\nHold duration       Ten minutes in this model\nExpiry action       Return seat to availability",
"The reservation service can enforce one active hold atomically and release it at expiry. A network-level request limit alone cannot express this business constraint.",
"What best defines a fair limit for a booking workflow?",["A business rule about active reservations","The number of CSS files","The display resolution"],"A booking entitlement controls the scarce resource directly.",[81,35,3])
note("Third-party scripts and subresource integrity",
"A script included in a page can run with that page’s privileges. Third-party script compromise can therefore affect many consumers. Subresource Integrity (SRI) lets a browser compare a fetched resource with one or more expected cryptographic digests.",
["Choose an integrity boundary","Pin stable versions and review updates. For static cross-origin scripts or stylesheets, use a trusted digest and the required CORS support. If a resource changes unexpectedly, the browser can refuse to use the mismatched bytes."],
["Limit third-party authority","Remove unused scripts and consider sandboxed frames for components that need limited access. Review tag managers and dynamically loaded dependencies separately. Plan a safe fallback for unavailable resources."],
"Widget version   Approved release 2.4\nExpected digest  Stored in reviewed page markup\nFetched digest   Does not match\nBrowser          Refuses the changed subresource",
"Integrity verification detects unexpected byte changes. It does not prove that an originally approved version was safe or protect a page whose own markup is compromised.",
"Which change can an SRI check directly detect?",["Fetched bytes differ from the pinned digest","An approved library has a logic bug","A user has the wrong role"],"SRI compares resource content against the integrity value supplied by the trusted page.",[82,39,24])
note("Cross-site leaks and browser side channels",
"A cross-site leak can reveal a fact about another origin through observable differences in browser behavior, even when the page cannot read the protected response body. Private membership or login state can itself be sensitive.",
["Define what must stay private","Consider whether a user’s account status, document existence or group membership is meant to be public. Map which pages need to be embedded or opened by other sites and minimize unnecessary cross-origin visibility."],
["Use layered isolation","Constrain embedding and opener relationships, use suitable cookie policies and keep outward behavior consistent when a fact should stay private. Browser support and integration dependencies determine which restrictions are appropriate."],
"Private group directory\nPublic observers    Uniform unavailable state\nApproved members    Authenticated view\nEmbedding policy    Only approved first-party pages",
"The privacy requirement covers the existence of a membership as well as its contents. A response-body access restriction addresses only part of that requirement.",
"What can a cross-site leak reveal without sharing a response body?",["A sensitive fact such as membership","Every encrypted byte by definition","The server private key by default"],"A small observable difference can disclose a fact even when the underlying data remains inaccessible.",[84,42,41])
lessons[24].refs.push(85)
lessons[33].refs.push(77)

const attacks = [["SQL injection (SQLi)",8],["NoSQL injection",9],["OS command injection",10],["Server-side template injection (SSTI)",62],["XML injection",11],["XML external entities (XXE)",11],["LDAP injection",60],["XPath injection",60],["CSV / formula injection",61],["Regular expression denial of service (ReDoS)",63],["Broken access control",12],["Insecure direct object references (IDOR)",13],["Broken object level authorization (BOLA)",13],["Horizontal privilege escalation",13],["Vertical privilege escalation",14],["Broken function level authorization (BFLA)",14],["Broken object property level authorization (BOPLA)",14],["Mass assignment",14],["Excessive data exposure",14],["Business logic flaws",15],["Race conditions",15],["Broken authentication",4],["Session fixation",59],["Session hijacking",59],["Token replay",59],["JWT validation failures",6],["OAuth redirect and token misuse",7],["SAML signature wrapping",56],["Account enumeration",58],["Password reset flaws",58],["Credential stuffing",57],["Password spraying",57],["Brute-force guessing",57],["MFA fatigue",57],["Cookie misconfiguration",5],["CSRF / cross-site request forgery",18],["CORS misconfiguration",17],["Clickjacking",19],["Cross-site scripting (XSS)",16],["Reflected XSS",16],["Stored XSS",16],["DOM-based XSS",52],["Prototype pollution",53],["postMessage trust failures",54],["Browser storage exposure",54],["Open redirects",55],["Reverse tabnabbing",55],["XS-Leaks / cross-site leaks",71],["Server-side request forgery (SSRF)",20],["Unsafe file upload",21],["Path traversal / directory traversal",22],["Insecure deserialization",23],["Local file inclusion (LFI)",64],["Remote file inclusion (RFI)",64],["HTTP request smuggling / desynchronization",48],["Host header injection",49],["Web cache poisoning",50],["Web cache deception",50],["HTTP response splitting / CRLF injection",51],["API inventory gaps / shadow APIs",24],["GraphQL query complexity",25],["Cross-site WebSocket hijacking (CSWSH)",26],["Unsafe consumption of APIs",27],["Webhook replay",27],["Resource exhaustion / denial of service",68],["Unrestricted access to sensitive business flows",69],["TLS certificate validation failures",29],["Cryptographic failures",30],["Secret exposure",31],["Security misconfiguration",65],["Information disclosure",65],["Cloud storage exposure",66],["Subdomain takeover",67],["Software supply chain compromise",37],["Third-party script compromise",70],["Unsafe error handling / fail-open behavior",38],["Security logging and alerting gaps",39]].map(([name,id])=>({name,id})).sort((a,b)=>a.name.localeCompare(b.name))
tables[24][0].push("Related note")
;[13,4,14,68,14,69,20,65,24,27].forEach((id,i)=>tables[24][i+1].push(id))
lessons[26].lead+=" Cross-site WebSocket hijacking is a risk when an untrusted page can open a channel with the user’s ambient credentials."
lessons[6].partA[1]+=" Reject unsigned tokens when signatures are required, reject invalid signatures and keep signing keys strong and protected."
lessons[57].lead=lessons[57].lead.replace('Password spraying and brute-force guessing involve different patterns of password guesses.', 'Password spraying spreads a limited set of guesses across many accounts. Brute-force guessing concerns repeated candidate passwords.')
lessons[24].partB[1]+=" Shadow APIs are undocumented services outside the maintained inventory. Legacy versions that outlive their retirement dates need explicit ownership."
lessons[15].answers[1]="A check in a single browser tab"
lessons[48].answers[1]="The style of their error messages"
lessons[48].answers[2]="The order of unrelated response fields"
lessons[55].answers[2]="Allow any HTTPS destination"
lessons[59].answers[2]="Rely on the HttpOnly flag alone"
lessons[69].answers[1]="A fixed count of page loads"
lessons[69].answers[2]="A single quota for every campus IP"

