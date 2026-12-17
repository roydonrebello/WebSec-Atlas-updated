// A pair of inert, editable records for each lesson. No requests, code evaluation or credentials.
const exercises=[]
function scenario(id,goal,original,delta,rule,yes,no,why,retest,inspect){
 const changed=Object.keys(delta)[0]
 exercises[id]={id,goal,original,variant:{...original,...delta},changed,rule,yes,no,why,retest,inspect}
}
const oneOf=(v,...list)=>list.includes(v)
const whole=n=>Number.isSafeInteger(n)&&n>=0
const sameText=(a,b)=>a.length>0&&a===b
const asText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const utf=s=>new TextEncoder().encode(s)
// HTTP essentials
scenario(0,'Check whether a reading-list service understands the format of a new book record.',
 {title:'Web 101',mediaType:'application/json'},{mediaType:'text/plain'},p=>p.mediaType==='application/json',
 '201 · Book created','415 · Unsupported media type',
 'The model checks the declared media type before it reads the title. A body that looks like JSON can still arrive under a format this endpoint does not accept.',
 'Restore application/json and change the title. The decision should depend on the format, while the title stays in the body.',
 p=>'Body · '+JSON.stringify({title:p.title}))
scenario(1,'Compare repeated deliveries of the same theme preference. Count changes to stored state.',
 {theme:'dark',deliveries:1},{deliveries:3},p=>p.deliveries===1,
 'One delivery','Repeated deliveries',
 'The initial theme is light. Each delivery replaces the same field. An audit entry may exist for each request even when only the first changes the theme.',
 'Set the theme to light and run three deliveries. Expect zero state changes because the initial value already matches.',
 p=>'Final theme · '+(p.deliveries?p.theme:'light')+'\nChanges · '+(p.deliveries&&p.theme!=='light'?1:0))
scenario(2,'Decide if a browser can reuse its cached copy after validating a document.',
 {cachedTag:'v7',currentTag:'v7'},{currentTag:'v8'},p=>sameText(p.currentTag,p.cachedTag),
 '304 · Reuse the stored body','200 · Replace the stored body',
 'These labels stand for opaque entity tags on a conditional GET. Equality permits reuse. A changed tag calls for the current representation. A 304 response carries no new representation body.',
 'Set both tags to v8 and compare the decision with the first run. Saving the body twice would waste bandwidth.')
scenario(3,'Encode a search term as one URL component and compare its UTF-8 length with the displayed text.',
 {term:'Tea'},{term:'Tea & café'},p=>encodeURIComponent(new TextDecoder().decode(utf(p.term)))===p.term,
 'Unchanged component','Encoded component',
 'A space, an ampersand and an accented letter have different byte representations. Percent encoding preserves the value when it travels inside a URL component. It provides no confidentiality.',
 'Try a single plus sign, then a space. Compare the output before using either value in a form.',
 p=>'Bytes · '+utf(p.term).length+'\nComponent · '+encodeURIComponent(new TextDecoder().decode(utf(p.term))))
// Identity
scenario(4,'Decide whether a new recovery factor can be enrolled in a fictional account.',
 {signedIn:true,freshVerification:true},{freshVerification:false},p=>p.signedIn&&p.freshVerification,
 'Enrollment permitted','Require verification',
 'A session establishes continuity. This sensitive change requires a recent independent check because the new factor can affect future access.',
 'Set signedIn to false while freshVerification is true. Confirm that neither condition is sufficient alone.')
scenario(5,'Check that an inactive session expires at the configured idle limit.',
 {idleMinutes:14,revoked:false},{idleMinutes:15},p=>!p.revoked&&p.idleMinutes<15,
 'Session active','Sign in again',
 'The server in this model expires a session at 15 minutes of inactivity. Removing a browser cookie alone says nothing about whether the server still accepts the session.',
 'Try idleMinutes 1 with revoked true. An explicit logout must take precedence over the remaining lifetime.')
scenario(6,'Apply a library service’s audience policy to fictional JWT verification results.',
 {verified:true,audience:'library',minutesLeft:5},{audience:'events'},p=>p.verified&&p.audience==='library'&&p.minutesLeft>0,
 'Identity checks passed','Reject claims',
 'A valid signature can accompany a token meant for another service. The flags represent results from a trusted verifier. This exercise neither parses nor signs a token.',
 'Use the library audience with zero minutes left. Check that the expired case also fails, even with verified true.')
scenario(7,'Distinguish a sign-in assertion from the delegated permission needed to read a catalogue.',
 {document:'access token',scope:'books.read'},{document:'ID token'},p=>p.document==='access token'&&p.scope==='books.read',
 'Read scope accepted','No delegated read permission',
 'An ID token describes an authentication event for a client. This simulated API requires a verified access token with the specific read scope. Issuer, expiry and audience checks are assumed.',
 'Keep the access token and change scope to profile. Identify which permission the service is missing.')
// Data and interpreters
scenario(8,'Follow a surname through a parameterized book search. Compare the query text and the bound value.',
 {author:'Patel'},{author:"O'Neil & Sons"},p=>p.author.length>0&&p.author.length<=80,
 'Bound as one value','Rejected by the length rule',
 'A name such as O’Neil contains an apostrophe. The SQL template stays constant while a separate parameter carries the entire value. The length limit is a business rule. Parameter binding provides the separation between data and SQL.',
 'Try an empty author, then restore the second name. Record which case binds one value and which case stops before binding. This is a visual model with no database.',
 p=>'Template · SELECT title FROM books WHERE author = ?\nBindings · '+(p.author.length>0&&p.author.length<=80?JSON.stringify([p.author]):'none'))
scenario(9,'Validate the type of a catalogue category before constructing a document query.',
 {category:'science'},{category:['science']},p=>typeof p.category==='string'&&oneOf(p.category,'science','history'),
 'Use one category','Reject the filter',
 'A list containing a single string is still a list. The service constructs the equality filter itself after checking both the type and the allowed vocabulary.',
 'Try the string history, then a list containing history. Compare the types before considering the value.',
 p=>'Input type · '+(Array.isArray(p.category)?'array':typeof p.category))
scenario(10,'Map an export choice to an approved renderer without constructing a command line.',
 {format:'pdf',template:'summary'},{format:'poster'},p=>oneOf(p.format,'pdf','text')&&p.template==='summary',
 'Use registered renderer','Unsupported export choice',
 'This menu maps public choices to fixed functions. A title or format supplied by a reader cannot select a system command or define template source.',
 'Select text and keep summary. Then use an unknown template with the same format. Both names have separate policies.')
scenario(11,'Review an XML import policy before any document is parsed.',
 {doctypeAllowed:false,externalAccess:false},{externalAccess:true},p=>!p.doctypeAllowed&&!p.externalAccess,
 'Restricted parser profile','Stop the import',
 'A simple book import needs no document type or external lookup. Disabling network access alone may leave other resource resolvers active. The exercise models configuration findings, with no XML parser.',
 'Set externalAccess to false and doctypeAllowed to true. Explain why the approved profile still fails.')
// Authorization and business rules
scenario(12,'Check who may approve a draft within the editorial team.',
 {role:'reviewer',draft:true},{role:'writer'},p=>p.role==='reviewer'&&p.draft,
 'Approval permitted','Approval denied',
 'The action requires a reviewer and a draft. The role comes from the service’s membership record. A button shown in the browser is only a presentation choice.',
 'Try a reviewer on a published record by setting draft to false. The same role has a different decision after publication.')
scenario(13,'Compare two ownership decisions for a private reading list. Both people are workspace members.',
 {reader:'Mira',listOwner:'Mira',member:true},{reader:'Jo'},p=>p.member&&sameText(p.reader,p.listOwner),
 'Show the private list','Withhold the list',
 'Workspace membership grants entry to the shared space. This object has a narrower owner-only rule. The model uses fictional labels for trusted identities and stored ownership.',
 'Restore Mira and turn membership off. Record both reasons a read can fail without disclosing the list contents.')
scenario(14,'Separate permission to edit a profile from permission to change each property.',
 {canEdit:true,field:'nickname'},{field:'membership tier'},p=>p.canEdit&&oneOf(p.field,'nickname','avatar'),
 'Update one public field','Leave the record unchanged',
 'A generic edit grant covers only two public fields in this model. A server-owned tier follows a separate approval path. An explicit field list protects newly added properties by default.',
 'Try avatar before removing canEdit. Verify that the allowed property still needs permission for the operation.')
scenario(15,'Allocate the last workshop seat when multiple confirmed reservations arrive together.',
 {seats:1,reservations:1},{reservations:2},p=>p.seats>=p.reservations,
 'All reservations fit','Some reservations wait',
 'The calculation represents an atomic allocation. Checking availability and saving in separate operations can let two workers rely on the same old count. The simulation computes a final state without sending requests.',
 'Set seats to 0. Confirm that the waiting count equals the number of requests and the remaining capacity never becomes negative.',
 p=>'Confirmed · '+Math.min(p.seats,p.reservations)+'\nWaiting · '+Math.max(0,p.reservations-p.seats)+'\nSeats left · '+Math.max(0,p.seats-p.reservations))

// Browser boundaries
scenario(16,'Render a reader’s comment as plain text. Watch how the same characters appear in the text and in escaped HTML.',
 {comment:'Tea for two'},{comment:'Tea & coffee <small>'},p=>p.comment===asText(p.comment),
 'Plain characters','Special characters preserved',
 'The preview always uses a text node. The angle brackets stay visible instead of creating a new element. The escaped representation below is suitable for HTML text. Other output contexts need their own treatment.',
 'Try the phrase 3 < 5 & 7 > 2. Check that the text stays readable and the escaped representation contains three character references.',
 p=>'Visible text · '+p.comment+'\nHTML text · '+asText(p.comment))
scenario(17,'Decide whether a browser may share a credentialed cross-origin response with a reader app.',
 {requestOrigin:'reader',allowedOrigin:'reader',credentialsAllowed:true},{allowedOrigin:'all'},p=>p.requestOrigin==='reader'&&p.allowedOrigin==='reader'&&p.credentialsAllowed,
 'Browser may share the response','Browser withholds the response',
 'Each label represents a complete origin. Here all represents a wildcard. Credentialed response sharing requires a matching explicit origin and permission for credentials. A browser read decision cannot establish whether the server performed an action.',
 'Restore the explicit reader origin and switch credentialsAllowed off. Compare the browser read result with the service’s separate authorization duty.')
scenario(18,'Review a cookie-authenticated preference change against the application’s CSRF controls.',
 {sessionValid:true,requestProofValid:true,originApproved:true},{requestProofValid:false},p=>p.sessionValid&&p.requestProofValid&&p.originApproved,
 'Save preference','Keep the old preference',
 'A cookie may accompany a browser request automatically. The independent proof ties this change to the expected session. The origin check provides an additional boundary for this particular form.',
 'Use a valid proof with originApproved false. Record whether anything should be saved. The flags are modeled verification results.')
scenario(19,'Apply an embedding policy to a sensitive approval screen.',
 {parent:'same origin',policy:'self'},{parent:'partner'},p=>p.parent==='same origin'&&p.policy==='self',
 'Embedding permitted','Frame refused',
 'The screen permits same-origin ancestors under the self policy. A trusted business partner still has a distinct origin. The browser checks the ancestor chain when enforcing the response policy.',
 'Use policy none with a same-origin parent. Check how a complete ban differs from a same-origin restriction.')
// Services and storage
scenario(20,'Choose whether an image service may use a registered outbound connector.',
 {connector:'cover-art',destinationApproved:true},{destinationApproved:false},p=>p.connector==='cover-art'&&p.destinationApproved,
 'Use the registered connector','Do not start a transfer',
 'The service owns the connector configuration. An approved initial selection alone cannot authorize a new destination. Destination checks and outbound network restrictions limit what the service can reach.',
 'Keep the destination approved but choose an unregistered connector label. Confirm that the model refuses before any transfer. This exercise never resolves names or fetches a URL.')
scenario(21,'Compare an upload’s declared format with the result of inspecting the file contents.',
 {declared:'PNG',detected:'PNG',decoded:true},{detected:'PDF'},p=>p.declared==='PNG'&&p.detected==='PNG'&&p.decoded,
 'Continue to quarantine checks','Reject the image',
 'A name and a browser-supplied type can be inaccurate. This workflow requires a matching image type and a successful decode before a separate release process. No file is uploaded.',
 'Keep both formats at PNG with decoded false. Explain why matching labels cannot replace successful decoding.')
scenario(22,'Check a document download against the approved storage root and the reader’s permission.',
 {storageArea:'publications',permission:true},{storageArea:'archive'},p=>p.storageArea==='publications'&&p.permission,
 'Return the document','No file returned',
 'The model receives a resolved storage area from the service. Resolve a trusted document reference, enforce containment in the intended root and authorize the record before reading bytes.',
 'Return to publications and switch permission off. Compare the storage decision with the authorization decision.')
scenario(23,'Check an imported reading list before constructing application objects.',
 {version:2,schemaValid:true,sourceVerified:true},{version:3},p=>p.version===2&&p.schemaValid&&p.sourceVerified,
 'Map approved fields','Hold the import',
 'The importer knows version 2 only. Even an authentic sender can provide an incompatible shape. An explicit data schema avoids creating arbitrary runtime types from a message.',
 'Restore version 2 with schemaValid false. Document why an authentic source alone cannot make the data safe to process.')
// API contracts
scenario(24,'Compare the release manifest with an approved API inventory.',
 {version:'v2',ownerAssigned:true,retired:false},{retired:true},p=>p.version==='v2'&&p.ownerAssigned&&!p.retired,
 'Include in release','Resolve inventory mismatch',
 'A retired API may still have a deployment entry. Keeping ownership, lifecycle and release information together makes the gap visible before publication.',
 'Return retired to false, then remove ownerAssigned. Decide who would be responsible for reviewing the interface before the next release.')
scenario(25,'Calculate the cost of a small GraphQL reading-list view using a 100-unit allowance.',
 {books:10,fieldsPerBook:10},{books:11},p=>p.books*p.fieldsPerBook<=100,
 'Within budget','Over budget',
 'The teaching model charges one unit per selected field per book. Actual services can weight expensive resolvers differently. A cost check protects capacity while resolver permissions still protect data.',
 'Try 20 books with 5 fields each. Compare the cost to the first payload and explain why depth alone would miss the difference.',
 p=>'Cost · '+p.books+' × '+p.fieldsPerBook+' = '+p.books*p.fieldsPerBook+' units\nLimit · 100 units')
scenario(26,'Review a live discussion message after membership changes.',
 {connected:true,sessionActive:true,memberNow:true},{memberNow:false},p=>p.connected&&p.sessionActive&&p.memberNow,
 'Deliver message','Withhold message',
 'The socket was established earlier. Current authorization can change during the connection. The service has to re-evaluate sensitive operations and stop subscriptions that no longer qualify.',
 'Leave the connection open and set sessionActive to false for a member. Confirm that a live transport alone grants no permission.')
scenario(27,'Handle a verified webhook delivery once and recognize a duplicate event.',
 {signatureValid:true,alreadyProcessed:false},{alreadyProcessed:true},p=>p.signatureValid&&!p.alreadyProcessed,
 'Record event once','No new side effect',
 'Signature verification protects authenticity. A separate durable record identifies an event that already caused a change. Saving that record and the change together prevents duplicate work.',
 'Set both flags to false. Compare the reason for ignoring an unverified event with the reason for acknowledging a duplicate.',
 p=>!p.signatureValid?'Reason · unverifiable source':p.alreadyProcessed?'Reason · event already recorded':'Reason · first authenticated delivery')
// Cryptography
scenario(28,'Read a simplified TLS handshake report before showing the sign-in form.',
 {tls:'1.3',identityValid:true,handshakeComplete:true},{handshakeComplete:false},p=>oneOf(p.tls,'1.2','1.3')&&p.identityValid&&p.handshakeComplete,
 'Ready for application data','Stop before sign-in',
 'Selecting an acceptable protocol version is only part of the handshake. The client must authenticate the expected service and finish establishing protected traffic keys. This model reads reported results only.',
 'Use a completed handshake with identityValid false. Identify the missing assurance even when the reported protocol is modern.')
scenario(29,'Read a certificate report and decide whether it identifies the requested service.',
 {service:'reader',certificateName:'reader',chainTrusted:true,validToday:true},{certificateName:'catalogue'},p=>sameText(p.service,p.certificateName)&&p.chainTrusted&&p.validToday,
 'Certificate checks passed','Certificate checks failed',
 'These names stand for exact DNS identities. A trusted chain can still describe a different service. Time validity, intended identity and a chain to an accepted trust anchor answer separate questions.',
 'Make the names match but set validToday to false. Record which check blocks use of the expired certificate.')
scenario(30,'Distinguish a file equality check from evidence of who supplied the file.',
 {digestMatches:true,signatureVerified:true},{signatureVerified:false},p=>p.digestMatches&&p.signatureVerified,
 'Release evidence complete','Hold for verification',
 'A matching digest can show that the file matches a reference. If the reference could also change, the match alone leaves its origin unresolved. This policy additionally requires a verified signature from a trusted publisher.',
 'Set signatureVerified true while digestMatches is false. Treat conflicting evidence as a reason to investigate the release.')
scenario(31,'Decide when the old key can leave a staged rotation.',
 {activeVersion:4,oldReaders:0,recoveryReady:true},{oldReaders:2},p=>p.activeVersion===4&&p.oldReaders===0&&p.recoveryReady,
 'Ready for retirement review','Keep the migration open',
 'Writers can move to a new key before all readers do. Removing the older version prematurely may strand historical data. These counters refer to a scheduled migration and contain no key material.',
 'Set oldReaders to 0 and recoveryReady to false. Identify which recovery check is still missing before normal retirement.')
// Platform headers
scenario(32,'Determine whether a browser policy actively blocks an unapproved script.',
 {mode:'enforce',sourceApproved:false},{mode:'report only'},p=>p.mode==='enforce'&&!p.sourceApproved,
 'Script blocked','No block by this policy',
 'A report-only policy helps teams collect violations ahead of enforcement. It leaves execution decisions to other controls. This model compares modes without loading scripts.',
 'Set sourceApproved true in enforce mode. Distinguish an allowed dependency from an unapproved dependency that only generated a report.')
scenario(33,'Check a stylesheet response against the browser’s strict MIME policy.',
 {reportedType:'text/css',nosniff:true},{reportedType:'text/plain'},p=>p.reportedType==='text/css'&&p.nosniff,
 'Matches the delivery policy','Policy check failed',
 'The site requires both a CSS media type and nosniff. A browser applying nosniff will refuse a stylesheet with the wrong type. An absent header is a hardening gap, even if a particular browser still accepts the file.',
 'Restore text/css and remove nosniff. Separate compliance with the delivery policy from a prediction of browser behavior.')
scenario(34,'Compare what two referrer policies share on a cross-origin HTTPS navigation.',
 {policy:'strict-origin-when-cross-origin'},{policy:'no-referrer'},p=>p.policy==='strict-origin-when-cross-origin',
 'Share the origin only','Omit the referrer',
 'The example starts on a private reading-list page and ends on another HTTPS origin. Under the first policy the path and query stay behind. The second policy also removes the origin.',
 'Switch back to the first policy. Compare the resulting origin with the complete source address and identify the private part.',
 p=>'Source · https://reader.example/list?edition=7\nReferrer · '+(p.policy==='no-referrer'?'omitted':'https://reader.example/'))
scenario(35,'Check whether a document meets this site’s cross-origin isolation header profile.',
 {opener:'same-origin',embedder:'require-corp',secureContext:true},{embedder:'unsafe-none'},p=>p.opener==='same-origin'&&p.embedder==='require-corp'&&p.secureContext,
 'Profile satisfied','Profile incomplete',
 'The opener policy separates browsing context groups. The embedder policy constrains which resources the page can use. These header checks describe one deployment profile. Ancestor and permissions policies can also affect actual isolation.',
 'Restore require-corp and set secureContext false. Explain why a header pair alone cannot prove runtime isolation.')

// From assurance planning to closure
scenario(36,'Trace a reading-list export across a trust boundary and identify the check the sender owns.',
 {leavesWorkspace:true,fieldsMinimized:true,recipientVerified:true},{recipientVerified:false},p=>!p.leavesWorkspace||(p.fieldsMinimized&&p.recipientVerified),
 'Export checks complete','Pause the export',
 'The export crosses from the workspace into a different trust zone. The sender should minimize the data and verify the destination. A diagram that ends at file creation misses the handoff.',
 'Keep the transfer external and verified but switch fieldsMinimized off. Record the data owner who should approve the field list.')
scenario(37,'Compare a release manifest with the build artifacts approved for publication.',
 {lockfileMatches:true,buildAttested:true,artifactMatches:true},{artifactMatches:false},p=>p.lockfileMatches&&p.buildAttested&&p.artifactMatches,
 'Release checks satisfied','Hold publication',
 'A dependency lockfile describes inputs. A build attestation links the process to its output. The release must also match the artifact named in the evidence.',
 'Restore the artifact match and remove the attestation. Identify the gap between known input versions and a trusted build.')
scenario(38,'Review an access decision when the policy service cannot respond.',
 {policyResult:'allow',requestValid:true},{policyResult:'timeout'},p=>p.requestValid&&p.policyResult==='allow',
 'Complete the operation','Stop without a change',
 'This operation requires an explicit authorization result. A timeout conveys uncertainty. The service should return a controlled error and preserve the original state for a safe retry.',
 'Replace timeout with deny. Compare the unchanged business result with the distinct reason that support staff should see.',
 p=>'Audit reason · '+(!p.requestValid?'invalid input':p.policyResult))
scenario(39,'Build a redacted audit entry for a denied document change.',
 {event:'edit denied',correlationId:'CASE-41',containsSecret:false},{containsSecret:true},p=>!p.containsSecret&&p.correlationId.length>0&&p.event.length>0,
 'Record the event','Require a sanitized record',
 'A useful security log describes the decision and links it to an investigation without copying sensitive data. A redaction failure calls for a minimal fallback event. The flag represents a classification only.',
 'Leave the correlation ID empty and keep containsSecret false. Explain which follow-up investigation becomes harder.')
scenario(40,'Check whether a proposed classroom exercise fits the written rules of engagement.',
 {asset:'training copy',approved:true,insideWindow:true},{insideWindow:false},p=>p.asset==='training copy'&&p.approved&&p.insideWindow,
 'Within the documented scope','Pause and clarify scope',
 'Permission attaches to a specific system, activity and time window. Approval for a classroom copy cannot silently expand to related services. A stop contact belongs in the written plan.',
 'Restore the window and change the asset label to partner copy. Record which missing authorization must be resolved.')
scenario(41,'Decide how confidently a component belongs on the application map.',
 {inventoryRecord:true,ownerConfirmed:true},{ownerConfirmed:false},p=>p.inventoryRecord&&p.ownerConfirmed,
 'Confirmed component','Mark as unverified',
 'An asset record can be stale. The owner can confirm its purpose and current deployment. Document the source and date for each map entry and avoid inferring a version from appearance.',
 'Leave owner confirmation on and remove the inventory record. Describe the reconciliation needed before counting coverage.')
scenario(42,'Match a redacted request and response using the same correlation label.',
 {requestId:'R-24',responseId:'R-24',sameBuild:true},{responseId:'R-25'},p=>sameText(p.requestId,p.responseId)&&p.sameBuild,
 'Pair the evidence','Keep the records separate',
 'Nearby timestamps alone can mix parallel activity. A matching correlation label and build provide stronger support for a finding. The body still needs to demonstrate the claimed outcome.',
 'Use matching IDs on different builds. Explain why those two observations should be compared as separate runs.')
scenario(43,'Calculate verified coverage for an assessment checklist without counting exclusions as passes.',
 {total:12,excluded:2,verified:10},{verified:8},p=>p.total>p.excluded&&p.verified===p.total-p.excluded,
 'All applicable checks verified','Review the remaining coverage',
 'The review denominator excludes only justified exclusions. A verified check here has evidence of an outcome, which can be a pass or a failure. Coverage and security posture are different measures.',
 'Try total 12, excluded 0 and verified 10. Compare the new denominator and percentage.',
 p=>{let n=p.total-p.excluded;return n<=0||p.verified>n?'Check the scope counts':'Applicable · '+n+'\nVerified · '+(100*p.verified/n).toFixed(1)+'%\nOutstanding · '+(n-p.verified)})
scenario(44,'Review a draft finding for the facts needed to understand it.',
 {expected:'List is private',observed:'Shared in the training model',evidence:'CASE-8'},{observed:''},p=>!!(p.expected.trim()&&p.observed.trim()&&p.evidence.trim()&&p.expected!==p.observed),
 'Ready for impact review','Clarify the evidence',
 'A reviewer needs an expected rule, a different observation and a reference to supporting evidence. This completeness check cannot decide whether the claim is true or assign severity.',
 'Use the same text for expected and observed. Distinguish a passing control from a finding that needs investigation.')
scenario(45,'Separate technical severity from organizational priority during triage.',
 {technicalBand:'medium',criticalWorkflow:false,personalData:false},{criticalWorkflow:true},p=>!p.criticalWorkflow&&!p.personalData&&!oneOf(p.technicalBand,'critical','high'),
 'Standard triage queue','Expedited review',
 'This fictional triage rule escalates sensitive business contexts. The technical band is supplied as a classification. Changing business priority does not recalculate CVSS or demonstrate exploitability.',
 'Keep the medium band and set only personalData to true. Record why the priority can differ while the technical rating stays fixed.')
scenario(46,'Decide whether a permission fix protects private data without breaking permitted reads.',
 {privateReadBlocked:true,ownerReadWorks:true},{ownerReadWorks:false},p=>p.privateReadBlocked&&p.ownerReadWorks,
 'Regression pair passed','Keep the fix under review',
 'Blocking every read can make a denial-only test appear successful. A positive control confirms that the intended user can still complete the task. Run both cases against the same build.',
 'Keep owner reads working and switch privateReadBlocked off. Identify which test detects the original risk.')
scenario(47,'Check that a retest refers to the deployed fix and preserves comparable evidence.',
 {fixedBuild:'42',reviewedBuild:'42',originalCasePassed:true,regressionPassed:true},{reviewedBuild:'41'},p=>sameText(p.fixedBuild,p.reviewedBuild)&&p.originalCasePassed&&p.regressionPassed,
 'Ready for closure review','Keep the finding open',
 'A passing result on an older build cannot verify the proposed fix. Retain the version, original condition, outcome and related regression evidence together for independent review.',
 'Match the builds but turn regressionPassed off. Explain why a new functional failure should delay closure.')
// HTTP and client-side policy
scenario(48,'Compare two components’ reported message lengths at an HTTP boundary.',
 {edgeBytes:36,serviceBytes:36},{serviceBytes:37},p=>p.edgeBytes===p.serviceBytes,
 'Length reports agree','Reject ambiguous framing',
 'An intermediary and application must agree on message boundaries. These are abstract counts from a review, with no raw traffic. Agreement on length alone cannot prove that every parsing rule agrees.',
 'Change both counts to 0 and compare the results. Record which component would own a mismatch in the original pair.',
 p=>'Difference · '+Math.abs(p.edgeBytes-p.serviceBytes)+' bytes')
scenario(49,'Choose the canonical origin for an account notification.',
 {originSource:'configuration',approved:true},{originSource:'unverified input'},p=>p.originSource==='configuration'&&p.approved,
 'Use the configured origin','Stop link creation',
 'The origin of a sensitive link should come from a deployment setting or a trusted tenant mapping. A value that merely accompanies a request has no authority to name the destination.',
 'Select configuration with approved false. Explain why even a stored origin needs release review.')
scenario(50,'Determine whether a response is eligible for a shared cache.',
 {audience:'public',personalized:false,cacheable:true},{personalized:true},p=>p.audience==='public'&&!p.personalized&&p.cacheable,
 'Eligible for shared storage','Keep out of shared storage',
 'A personalized body can expose private data if shared. Separate public representations from account-specific content and include every representation-changing input in the cache policy.',
 'Return personalized to false and set audience to private. Compare the policy decision with the earlier body classification.')
scenario(51,'Check a receipt label before placing it in a response header.',
 {label:'Spring event',lineCount:1},{lineCount:2},p=>p.lineCount===1&&p.label.trim().length>0&&!/[\u0000-\u001f\u007f]/.test(p.label),
 'Single-line label accepted','Keep the label out of headers',
 'The count represents a validation report. The model also checks the label for controls. A structured response API should keep the header value separate from the surrounding protocol.',
 'Use a one-line label made only of spaces. Compare the failure of a required field with a line-count violation.')
scenario(52,'Review the destination a browser uses for a comment.',
 {sink:'text node',trustedHTML:false},{sink:'HTML parser'},p=>p.sink==='text node'||(p.sink==='HTML parser'&&p.trustedHTML),
 'Destination policy met','A trusted rendering policy is required',
 'Plain comments need only text. Where rich content is required, a carefully reviewed Trusted Types policy can constrain dangerous DOM assignments. A type by itself cannot guarantee correct sanitization.',
 'Keep the HTML destination and set trustedHTML true. Identify which sanitizer review the flag assumes. The example does not parse markup.')
scenario(53,'Check how a theme setting is selected from an options object.',
 {property:'theme',ownProperty:true},{ownProperty:false},p=>p.ownProperty&&oneOf(p.property,'theme','font'),
 'Read an approved own property','Use the default',
 'An inherited value can be visible during lookup even if the user never saved that preference. Only explicitly allowed own keys are copied into the settings record.',
 'Use an own property named language. Explain why a schema check is still needed after the ownership check.')
scenario(54,'Decide whether an embedded reading widget may process a message.',
 {originMatches:true,windowMatches:true,shapeValid:true},{windowMatches:false},p=>p.originMatches&&p.windowMatches&&p.shapeValid,
 'Process the message','Ignore the message',
 'Two windows can have the same origin. A widget that expects a particular window also checks the sender reference and validates the message type before changing state.',
 'Keep both sender checks true and set shapeValid false. Identify the independent policy that prevents unexpected messages.')
scenario(55,'Resolve a post-sign-in screen from a short destination name.',
 {screen:'shelf'},{screen:'unlisted'},p=>oneOf(p.screen,'shelf','account'),
 'Open a registered screen','Use the home screen',
 'A small server-owned routing table avoids accepting arbitrary destinations. User-provided labels can select only known local outcomes. This simulation displays a label without navigating.',
 'Use account and compare it with a blank screen name. Record the fallback for missing choices.',
 p=>'Selected view · '+(p.screen==='shelf'?'My shelf':p.screen==='account'?'My account':'Home'))

// Identity and data interpretation
scenario(56,'Match a federation assertion to its intended service and sign-in transaction.',
 {signatureValid:true,recipientMatches:true,transactionMatches:true},{transactionMatches:false},p=>p.signatureValid&&p.recipientMatches&&p.transactionMatches,
 'Transaction checks passed','Do not create a session',
 'A verified signature covers particular content. This simplified service-initiated SAML flow also expects the correct recipient and a pending transaction. A full verifier enforces time, issuer, audience and replay rules.',
 'Restore transactionMatches and set recipientMatches false. Identify which party the assertion was intended to reach.')
scenario(57,'Decide how to handle a sign-in approval prompt reported by a user.',
 {initiatedByUser:true,contextMatches:true},{initiatedByUser:false},p=>p.initiatedByUser&&p.contextMatches,
 'Continue the expected sign-in','Deny and report the prompt',
 'An unexpected approval can signal account abuse. Users should decline and report it through an independent channel. A recognizable device label alone provides weak evidence of intent.',
 'Use an initiated request with contextMatches false. Identify why the user should stop even if they recently began a sign-in.')
scenario(58,'Compare the public recovery responses for two fictional account states.',
 {recordPresent:true},{recordPresent:false},p=>p.recordPresent,
 'Private action · queue recovery','Private action · no recovery queued',
 'The public message is identical. The service handles eligibility privately. This example compares only the wording. Timing, status codes and abuse protections need separate review.',
 'Switch between the records again and compare the public line character by character. Keep the private action out of a customer-visible response.',
 ()=>'Public reply · If eligible, you will receive instructions.')
scenario(59,'Confirm that a session record belongs to the current sign-in generation.',
 {presentedGeneration:3,activeGeneration:3,revoked:false},{presentedGeneration:2},p=>p.presentedGeneration===p.activeGeneration&&!p.revoked,
 'Current session accepted','Session no longer valid',
 'Generation numbers represent internal server state. A new authenticated session invalidates the earlier record. Rotation limits the usefulness of an old identifier after a privilege change.',
 'Set both generations to 3 and mark the session revoked. Confirm that an otherwise current record still fails.')
scenario(60,'Review a directory lookup that keeps employee names separate from its fixed search structure.',
 {name:'Rao',valueSeparated:true,field:'surname'},{valueSeparated:false},p=>p.valueSeparated&&p.field==='surname'&&!!p.name.trim(),
 'Lookup design approved','Require a safer lookup design',
 'A directory filter and an XPath expression follow different grammars. Keep structure fixed and use the library’s context-specific value handling. This model reviews a design choice without querying a directory.',
 'Restore value separation and select a different field. Explain why a value encoder cannot authorize a new structural field.')
scenario(61,'Review how a spreadsheet export stores a product code with leading zeroes.',
 {code:'0012',cellType:'explicit text'},{cellType:'automatic'},p=>p.cellType==='explicit text',
 'Preserve the literal code','Importer may reinterpret the value',
 'Spreadsheets may interpret imported text as numbers, dates or formulas. A typed workbook can explicitly store a string. CSV carries no cell-type metadata, so import settings and downstream verification matter.',
 'Try the code 03-04 under both modes. Record which mode gives the receiving application an explicit text type.',
 p=>'Intended cell text · '+p.code)
scenario(62,'Choose whether an invoice heading is inserted as data into a fixed template.',
 {heading:'Summer {edition}',source:'approved template'},{source:'user text'},p=>p.source==='approved template',
 'Insert the heading as data','Refuse a dynamic template source',
 'Template syntax belongs to the trusted file. A heading with punctuation can remain literal data. This example only displays text and never evaluates a template language.',
 'Restore the approved template and change the heading. Check that the template source stays fixed.',
 p=>p.source==='approved template'?'Visible heading · '+p.heading:'No document rendered')
scenario(63,'Apply an input budget before a pattern check on a short catalogue code.',
 {length:64,matcherReviewed:true},{length:65},p=>p.matcherReviewed&&p.length<=64,
 'Within the validation budget','Stop before matching',
 'The fictional field allows up to 64 characters. Some patterns can require disproportionate work even for modest inputs. Review complexity and use a bounded matcher where available.',
 'Use length 10 with matcherReviewed false. Explain why a short sample alone cannot prove safe performance. No expression is executed.')
// Files and availability
scenario(64,'Map a language choice to a prepackaged help article.',
 {language:'English',bundleVerified:true},{language:'unlisted'},p=>oneOf(p.language,'English','Kannada')&&p.bundleVerified,
 'Select packaged content','Leave the article unavailable',
 'Known labels select bundled resources. The model never converts input to a file path or a remote address. Verification of the bundle protects a different part of the publishing process.',
 'Choose Kannada and set bundleVerified false. Describe why an allowed language cannot establish the integrity of its file.')
scenario(65,'Review the public error policy for a failed report export.',
 {publicMessage:'generic',referenceIncluded:true},{publicMessage:'debug details'},p=>p.publicMessage==='generic'&&p.referenceIncluded,
 'Ready for customer display','Replace with a generic response',
 'The public error should help the user get support without revealing internal implementation data. A separate, protected diagnostic record can hold redacted technical context.',
 'Keep the message generic but remove the reference. Distinguish the supportability issue from a disclosure issue.')
scenario(66,'Check the conditions attached to a temporary document permission.',
 {minutesRemaining:2,objectMatches:true,action:'read'},{minutesRemaining:0},p=>p.minutesRemaining>0&&p.objectMatches&&p.action==='read',
 'Within the temporary grant','No access under this grant',
 'The signed grant here covers one object, a read operation and an expiry. A real link may function as a bearer secret. The exercise uses only policy facts and produces no link.',
 'Restore the time and switch objectMatches off. Explain why a remaining lifetime cannot extend the object scope.')
scenario(67,'Reconcile a DNS entry with the service it is supposed to represent.',
 {recordPresent:true,serviceActive:true,ownerConfirmed:true},{serviceActive:false},p=>!p.recordPresent||(p.serviceActive&&p.ownerConfirmed),
 'No unresolved reference in this model','Review the stale reference',
 'A surviving record can point outside the active service inventory after retirement. An owner should coordinate service and DNS cleanup. An inventory mismatch alone cannot establish that a takeover is possible.',
 'Change recordPresent to false while the service remains retired. Document how the lifecycle decision changed.')
scenario(68,'Check whether an image conversion job fits a tenant’s remaining processing budget.',
 {images:4,unitsPerImage:5,remainingUnits:20},{images:5},p=>p.images*p.unitsPerImage<=p.remainingUnits,
 'Reserve the budget','Defer the job',
 'The application should reserve capacity before starting expensive work. A per-tenant allowance helps isolate workloads, while a global bound is still needed to protect shared capacity.',
 'Use 10 images at 2 units each with the original allowance. Compare total cost with the first job.',
 p=>'Required · '+p.images*p.unitsPerImage+' units\nAvailable · '+p.remainingUnits+' units')
scenario(69,'Apply a per-person ticket allowance across completed and pending orders.',
 {confirmed:1,pending:1,requested:2},{pending:2},p=>p.confirmed+p.pending+p.requested<=4&&p.requested>0,
 'Reservation within allowance','Do not reserve tickets',
 'The event permits four tickets per person. Pending reservations count until they expire or are cancelled. Counting only paid orders would underestimate current commitments.',
 'Set pending to 0 and request 3 tickets while keeping one confirmed. Compare the remaining capacity with the first run.',
 p=>'Proposed total · '+(p.confirmed+p.pending+p.requested)+' of 4')
scenario(70,'Compare a static script release with the integrity information approved for the page.',
 {digestMatches:true,deliveryAllowed:true},{digestMatches:false},p=>p.digestMatches&&p.deliveryAllowed,
 'Use the approved asset','Skip the asset',
 'A digest mismatch can signal an ordinary update or an unexpected modification. Review the new artifact before updating the trusted digest. This exercise models verification results without fetching a script.',
 'Restore the digest match but remove delivery permission. Identify why integrity and permission to load are separate checks.')
scenario(71,'Compare externally observable behavior for two private account states.',
 {signedInSignal:'neutral',signedOutSignal:'neutral'},{signedInSignal:'distinct'},p=>p.signedInSignal===p.signedOutSignal,
 'No difference in this signal','Review the observable difference',
 'Another site may infer private state from a difference in behavior even without reading the response body. This classroom pair compares labels for one signal and measures no browser behavior.',
 'Set both labels to distinct. Explain why equality for one signal gives limited evidence about other signals.')
// Basics workbook
scenario(72,'Check the phase gates for a classroom web security assessment.',
 {scopeApproved:true,trainingDataReady:true,stopContact:true},{stopContact:false},p=>p.scopeApproved&&p.trainingDataReady&&p.stopContact,
 'Ready for the planned exercise','Complete the preparation phase',
 'The assessment begins with approved scope and a safe data set. A named stop contact can halt activity if the context changes. Reporting and retesting belong in the same plan.',
 'Restore the contact but remove scope approval. Record the decision that must precede any assessment work.')
scenario(73,'Match a security requirement to a verification activity and its evidence.',
 {requirement:'ASVS',activity:'review',evidence:'recorded'},{evidence:'missing'},p=>p.requirement==='ASVS'&&!!p.activity.trim()&&p.evidence==='recorded',
 'Traceable review entry','Incomplete review entry',
 'ASVS supplies verification requirements. WSTG can help organize coverage and NIST or PTES guidance can inform engagement planning. A reference to a standard alone cannot show the result of a review.',
 'Remove the activity but keep the evidence recorded. Explain why a reviewer still needs a description of what was verified.')
scenario(74,'Follow an order total from the browser to the database and identify the trusted calculation.',
 {items:2,unitPrice:40,displayedTotal:80},{displayedTotal:75},p=>p.items*p.unitPrice===p.displayedTotal,
 'Displayed amount matches','Refresh the displayed quote',
 'The catalogue supplies the trusted unit price in this model. The backend calculates the amount to persist. The browser displays a quote and can be out of date.',
 'Try 3 items at 40 and update the displayed total to agree. Identify the value the database should receive.',
 p=>'Server total · ₹'+(p.items*p.unitPrice)+'\nDisplay · ₹'+p.displayedTotal)
scenario(75,'Compare visual hiding with actual removal of private content from a page.',
 {privateDataDelivered:false,visuallyHidden:true},{privateDataDelivered:true},p=>!p.privateDataDelivered,
 'Private data absent','Private data reached the browser',
 'HTML and client state can contain content regardless of CSS visibility. A hidden element changes presentation. The service should decide which data the user may receive before rendering.',
 'Set both values to false. Explain why visibility is irrelevant when the sensitive field was never sent.')
scenario(76,'Choose an available representation from an HTTP request’s Accept preference.',
 {accept:'application/json'},{accept:'image/png'},p=>oneOf(p.accept,'application/json','*/*'),
 '200 · Return JSON','406 · No matching representation',
 'This mock catalogue serves JSON only and honors the preference strictly. Accept describes a preferred response. Content-Type describes the actual representation carried in a message.',
 'Try */* as the preference. Explain why JSON can satisfy this broader request.')
scenario(77,'Check the response metadata for a private account page.',
 {contentType:'text/html',cacheControl:'no-store'},{cacheControl:'public'},p=>p.contentType==='text/html'&&p.cacheControl==='no-store',
 'Matches the account page policy','Review response headers',
 'The account page requires HTML and a no-store directive for sensitive content. A caching header controls storage behavior in compliant caches. It does not grant or revoke application access.',
 'Restore no-store and change contentType to text/plain. Record which header describes content interpretation.')
scenario(78,'Model where a host-only session cookie is eligible for transmission.',
 {cookieHost:'reader',requestHost:'reader',https:true},{requestHost:'events'},p=>sameText(p.cookieHost,p.requestHost)&&p.https,
 'Host and transport match','Cookie withheld',
 'These labels identify different hosts. This exercise assumes a Secure, host-only cookie with a matching path and a permitted SameSite context. A second request needs its own applicable credentials.',
 'Use the reader host on both sides and set https false. Compare the transport check with the earlier host mismatch.')
scenario(79,'Apply a strict quantity contract before saving a shopping list.',
 {quantity:3},{quantity:'3'},p=>whole(p.quantity)&&p.quantity>=1&&p.quantity<=20,
 'Quantity accepted','Expected an integer from 1 to 20',
 'A numeric-looking string is a different JSON type. The contract accepts whole numbers within a business range. An explicit schema keeps the UI and server from silently interpreting values differently.',
 'Try 0, 20 and 21 without quotes. Record which limit includes its endpoint.',
 p=>'JSON type · '+typeof p.quantity)

scenario(80,'Compare raw text with text that was already HTML-encoded before display.',
 {title:'Tea & cake'},{title:'Tea &amp; cake'},p=>!p.title.includes('&amp;'),
 'No pre-encoded ampersand detected','Check for double encoding',
 'The model encodes once for an HTML text context. Encoding an existing entity again can expose the entity name to readers. Keep a consistent representation internally and encode at the output boundary.',
 'Try A < B as raw text. Compare the HTML representation with the text a reader should see.',
 p=>'Encoded once · '+asText(p.title)+'\nDisplayed text · '+p.title)
scenario(81,'Select a suitable storage design for password verification.',
 {scheme:'Argon2id',uniqueSalt:true},{scheme:'SHA-256'},p=>p.scheme==='Argon2id'&&p.uniqueSalt,
 'Matches this password storage profile','Review the storage design',
 'This profile assumes a tuned Argon2id configuration and a unique random salt per record. A fast digest like SHA-256 alone is unsuitable for passwords. MD5 is also unsuitable. Reversible encryption has a different purpose.',
 'Restore Argon2id with uniqueSalt false. Explain the requirement for per-record randomness. Only algorithm names are modeled.')
scenario(82,'Check transport protection at both ends of a sign-in form.',
 {pageHTTPS:true,submissionHTTPS:true,certificateValid:true},{pageHTTPS:false},p=>p.pageHTTPS&&p.submissionHTTPS&&p.certificateValid,
 'Transport checks passed','Keep sign-in unavailable',
 'The page itself must arrive with integrity protection. A secure submission target cannot repair an untrusted form delivered earlier. The model assumes a valid certificate for each protected connection.',
 'Use HTTPS for the page but set submissionHTTPS false. Compare where the protection fails in each run.')
scenario(83,'Determine whether the application should continue, refresh or request sign-in.',
 {minutesLeft:1,refreshEligible:true},{minutesLeft:0},p=>p.minutesLeft>0,
 'Continue with the current grant','Current grant expired',
 'The clock uses zero tolerance. An expired access grant cannot authorize a new API call. A separately permitted refresh may obtain a replacement. Otherwise the user needs a new sign-in.',
 'Keep minutesLeft at 0 and set refreshEligible false. Compare the next action with the first expiry.',
 p=>'Next action · '+(p.minutesLeft?'use current grant':p.refreshEligible?'request renewal':'ask for sign-in'))
scenario(84,'Review a fictional HTTP history entry before including it in a report.',
 {inScope:true,secretsRemoved:true,identifiersMasked:true},{identifiersMasked:false},p=>p.inScope&&p.secretsRemoved&&p.identifiersMasked,
 'Ready for evidence review','Withhold the export',
 'A browser or proxy history entry may combine useful response details with session material and personal data. Keep a sanitized excerpt that preserves only facts needed to support the conclusion.',
 'Keep both redaction checks true and set inScope false. Explain why masking alone cannot establish permission to retain a record.')
scenario(85,'Compare a signed-off service list with the items assigned to reviewers.',
 {approvedServices:9,assignedServices:9},{assignedServices:7},p=>p.approvedServices===p.assignedServices,
 'Counts align','Reconcile the two lists',
 'An assignment gap can leave part of a system unreviewed. Counts are only a first check. A proper reconciliation also compares stable identifiers, versions, owners and exclusions.',
 'Set assignedServices to 10. Describe why the extra assignment needs review before it can count as coverage.',
 p=>'Approved minus assigned · '+(p.approvedServices-p.assignedServices))
scenario(86,'Assess whether a document is ready to appear in a public archive.',
 {metadataReviewed:true,revisionHistoryRemoved:true,ownerApproved:true},{revisionHistoryRemoved:false},p=>p.metadataReviewed&&p.revisionHistoryRemoved&&p.ownerApproved,
 'Release checklist complete','Keep in draft',
 'A visible page can look clean while earlier revisions retain comments or names. Publication review covers hidden properties and previous versions as well as visible text.',
 'Restore revision cleanup with ownerApproved false. Identify which decision belongs to a person rather than a file inspection.')
scenario(87,'Review maintenance evidence for a CMS extension.',
 {supported:true,updateVerified:true,ownerAssigned:true},{supported:false},p=>p.supported&&p.updateVerified&&p.ownerAssigned,
 'Maintenance evidence present','Schedule a maintenance review',
 'An installed extension can remain at its latest release after support ends. A support record, a verified update and an accountable owner provide different assurances.',
 'Restore support but remove ownerAssigned. Identify who should track advisories and future updates.')
scenario(88,'Compare a route’s declared operation with the policy applied by its service.',
 {operation:'read',policyOperation:'read',diagnosticsOff:true},{policyOperation:'edit'},p=>sameText(p.operation,p.policyOperation)&&p.diagnosticsOff,
 'Policy matches the operation','Review route configuration',
 'Different layers must agree on the effective operation before applying permissions. The site also disables unnecessary diagnostic reflection. This model compares configuration records without issuing protocol requests.',
 'Match both operation labels and set diagnosticsOff false. Separate a diagnostics setting from a permission mismatch.')
scenario(89,'Review separation of public content, administrative functions and backups.',
 {adminRestricted:true,backupsPrivate:true,listingDisabled:true},{backupsPrivate:false},p=>p.adminRestricted&&p.backupsPrivate&&p.listingDisabled,
 'Separation checks passed','Block the release',
 'Hiding a listing only changes what the server enumerates. Backup confidentiality needs its own storage and access controls. Administrative operations also require independent authorization.',
 'Keep backups private and set adminRestricted false. Explain why a clean content directory says little about administrator access.')
scenario(90,'Compare the reported origin of an internal package with its approved registry.',
 {registry:'internal',provenanceVerified:true},{registry:'unapproved'},p=>p.registry==='internal'&&p.provenanceVerified,
 'Package source approved','Hold the dependency update',
 'The internal package namespace is assigned to one registry. A familiar package name alone does not establish origin. Provenance links the artifact to a trusted build and publisher.',
 'Keep the internal registry but remove provenanceVerified. Identify the evidence missing from a source-only check.')
scenario(91,'Check the trust boundary between an API gateway and a storage service.',
 {serviceVerified:true,tenantBound:true,grant:'read'},{tenantBound:false},p=>p.serviceVerified&&p.tenantBound&&p.grant==='read',
 'Allow the scoped read','No storage read',
 'The storage service expects both an authenticated caller and an operation bound to the correct tenant. Broad service credentials should not silently expand a user’s access.',
 'Restore tenantBound and change grant to none. Identify why authentication and tenant identity still need an operation grant.')
scenario(92,'Review the conditions for activating a newly registered account.',
 {contactConfirmed:true,initialSetupComplete:true,invitationCurrent:true},{invitationCurrent:false},p=>p.contactConfirmed&&p.initialSetupComplete&&p.invitationCurrent,
 'Activate the account','Keep enrollment pending',
 'A registration record exists before it is safe to grant access. This invitation-based service requires a verified contact, completed setup and an invitation that has not expired or been revoked.',
 'Restore the current invitation and set initialSetupComplete false. Identify what remains before sign-in can start.')
scenario(93,'Decide whether a risk challenge is enough to approve a sensitive change.',
 {withinLimit:true,challengePassed:true,stepUpVerified:true},{stepUpVerified:false},p=>p.withinLimit&&p.challengePassed&&p.stepUpVerified,
 'Continue the request','Pause the request',
 'A CAPTCHA may provide an anti-automation signal. It cannot establish identity or replace recent authentication for a sensitive change. This example requires a separate rate policy as well.',
 'Set stepUpVerified true with withinLimit false. Explain why a verified user can still exceed an application allowance.')
scenario(94,'Count the device sessions remaining after a user chooses a logout scope.',
 {sessions:3,logout:'this device'},{logout:'all devices'},p=>p.logout==='this device',
 'Revoke the current session','Revoke every session',
 'The exercise models server records for three signed-in devices. A local logout affects one record. A global logout must propagate to other sessions and any relevant renewal grants.',
 'Use one session and compare both choices. Check how the same count can conceal two different policies.',
 p=>'Active sessions · '+(p.logout==='all devices'?0:Math.max(0,p.sessions-1)))
scenario(95,'Keep a password-recovery transaction separate from a signed-in profile change.',
 {requiredPurpose:'profile',recordPurpose:'profile',fresh:true},{recordPurpose:'recovery'},p=>p.requiredPurpose==='profile'&&p.recordPurpose==='profile'&&p.fresh,
 'Accept the profile transaction','Reject the unrelated state',
 'A flag shared by several workflows can be ambiguous. Purpose-specific state binds a transition to the action it was created for. Expiry and one-time use limit how long that state can remain valid.',
 'Set both purpose labels to profile with fresh false. Explain why a matching but stale transaction should still fail.')
scenario(96,'Compare an integration’s reported authentication scheme with the API contract.',
 {scheme:'Bearer',transportProtected:true},{scheme:'Basic'},p=>p.scheme==='Bearer'&&p.transportProtected,
 'Matches the declared scheme','Review the integration',
 'This API expects Bearer over protected transport. Basic, Digest and NTLM use different authentication models. A matching scheme is only a configuration check and says nothing about the validity of a credential.',
 'Choose the expected scheme and disable transportProtected. Explain why the scheme itself cannot supply channel confidentiality.')
scenario(97,'Check that a token verifier uses a fixed algorithm profile and a compatible key.',
 {profileMatches:true,keyCompatible:true,signatureValid:true},{keyCompatible:false},p=>p.profileMatches&&p.keyCompatible&&p.signatureValid,
 'Verification profile met','Reject the verification result',
 'The service configures the permitted algorithm and key purpose independently of the incoming document. These flags summarize checks from a verifier. The model never accepts a real token or key.',
 'Keep the key compatible and set profileMatches false. Explain why a reported signature result cannot override local policy.')
scenario(98,'Match an OAuth callback to the registered destination and the sign-in that began it.',
 {destinationExact:true,transactionMatches:true,codeProofValid:true},{destinationExact:false},p=>p.destinationExact&&p.transactionMatches&&p.codeProofValid,
 'Continue the callback','Stop the callback',
 'This web client expects an exact registered return location and a matching transaction. Proof of possession for the code performs another job. Each check addresses a different binding in the flow.',
 'Use an exact destination but set transactionMatches false. Record what the application no longer knows about this sign-in.')
scenario(99,'Decide whether a confidential client can complete an authorization-code exchange.',
 {codeUnused:true,codeCurrent:true,clientVerified:true},{codeUnused:false},p=>p.codeUnused&&p.codeCurrent&&p.clientVerified,
 'Continue the exchange','No new grant',
 'The code represents a short-lived, single-use authorization. A confidential client must also authenticate as required by its registration. The model assumes valid redirect and proof checks and uses no credentials.',
 'Restore an unused code with codeCurrent false. Compare an expired grant with a consumed one.')

scenario(100,'Validate the number of amounts in a checkout field that accepts exactly one value.',
 {amounts:[800]},{amounts:[800,800]},p=>p.amounts.length===1&&whole(p.amounts[0])&&p.amounts[0]>0,
 'One amount available','Hold the order for validation',
 'The array represents values collected before choosing a scalar. Even identical duplicates violate this contract. Selecting the first value in one layer and the last in another can produce inconsistent decisions.',
 'Try an empty list. Compare missing, single and duplicate values. A valid count still needs a separate comparison against the authoritative order total.',
 p=>'Values supplied · '+p.amounts.length)
scenario(101,'Review the source of a reading-list sort choice before an ORM builds a query.',
 {sort:'title',localPreference:true},{sort:'unrecognized'},p=>oneOf(p.sort,'title','year'),
 'Use the registered sort column','Use the default order',
 'The service maps a small set of names to predefined ordering expressions. A setting copied from browser storage has the same validation needs as any other external field. Bound values alone cannot select column names.',
 'Change localPreference to false and leave the unknown choice in place. Confirm that the location of the preference makes no difference.',
 p=>'Ordering · '+(p.sort==='year'?'publication year':'book title'))
scenario(102,'Check that a static help page keeps reader contributions outside server-side processing.',
 {readerContent:true,serverDirectivesEnabled:false},{serverDirectivesEnabled:true},p=>!p.readerContent||!p.serverDirectivesEnabled,
 'Content separation preserved','Separate content from processing',
 'Server-side includes interpret directives during rendering. This classroom policy isolates reader content from any such processor. It compares deployment flags without interpreting a file.',
 'Disable server directives and leave reader content enabled. Explain which processing step has disappeared.')
scenario(103,'Validate how a support form separates a mail subject from its recipient list.',
 {recipientsFromDirectory:true,subjectLines:1},{subjectLines:2},p=>p.recipientsFromDirectory&&p.subjectLines===1,
 'Pass fields to the mail library','Keep the message in draft',
 'The form supplies a single subject and chooses recipients from a controlled directory. Separate structured fields prevent data from becoming mail protocol instructions. No message is sent here.',
 'Restore one line but turn off recipientsFromDirectory. Identify why recipient selection needs its own decision.')
scenario(104,'Apply a 5 MiB upload limit and a clean scanner verdict before release.',
 {sizeKiB:5120,scan:'clean'},{sizeKiB:5121},p=>p.sizeKiB>0&&p.sizeKiB<=5120&&p.scan==='clean',
 'Ready for final permission checks','Keep the file unavailable',
 'Five mebibytes equal 5,120 kibibytes. A one-unit difference crosses the inclusive size limit. A file under the limit still needs an explicit clean verdict. The metadata is simulated.',
 'Use sizeKiB 100 with scan set to pending. Compare the reason for holding it with the oversized case.',
 p=>'Size · '+p.sizeKiB+' KiB\nScanner · '+p.scan)
scenario(105,'Review the published copy of a photo for location metadata and viewer permission.',
 {publishedCopyHasGPS:false,viewerAllowed:true},{publishedCopyHasGPS:true},p=>!p.publishedCopyHasGPS&&p.viewerAllowed,
 'Approved copy available','Withhold the photo',
 'The service can retain an original under a separate policy while serving a sanitized derivative. Check the copy that readers actually receive, including thumbnails and alternate sizes.',
 'Restore a copy without GPS and remove viewer permission. Separate content privacy from who may see the image.')
scenario(106,'Compare a provider payment event with the stored order for ₹800.',
 {amountPaise:80000,currency:'INR',verified:true},{amountPaise:79999},p=>p.verified&&p.currency==='INR'&&p.amountPaise===80000,
 'Amount and currency verified','Hold for reconciliation',
 'Integer minor units preserve a one-paise difference. The model assumes a captured event for the correct order and compares the trusted total, currency and verification outcome. A browser confirmation cannot replace these checks.',
 'Restore 80000 paise and change verified to false. Explain why amount equality alone cannot authorize fulfillment.',
 p=>'Expected · 80000 paise (INR)\nReceived · '+p.amountPaise+' minor units ('+p.currency+')')
scenario(107,'Predict fulfillment count when the same confirmed order event is delivered more than once.',
 {notifications:1,alreadyFulfilled:false},{notifications:3},p=>p.notifications===1&&!p.alreadyFulfilled,
 'First delivery','Review repeated or prior processing',
 'This model represents one order and one verified event. A unique order transition and durable event record should commit together. Each retry sees the existing decision. The count is calculated locally, with no concurrent requests.',
 'Set alreadyFulfilled true and keep three notifications. Confirm that zero additional deliveries are queued.',
 p=>'New fulfillments · '+(p.notifications>0&&!p.alreadyFulfilled?1:0)+'\nFinal fulfilled state · '+(p.notifications>0||p.alreadyFulfilled))
