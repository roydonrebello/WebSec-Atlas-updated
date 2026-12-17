// Original serial numbers link the defensive review criteria back to the four source worksheets.
const checkPlatforms={web:'Web',api:'API'}
const checklist=[]
let platform='web',area=''
function sectionOf(name){area=name}
function checks(first,lesson,evidence,criteria){
 criteria.split('|').forEach((raw,i)=>{
 const [title,override]=raw.split('~')
 const no=first+i
 checklist.push({platform,area,no,key:platform.toUpperCase()+'-'+String(no).padStart(3,'0'),title,lesson:override?Number(override):lesson,evidence})
 })
}
sectionOf('Public information & inventory')
checks(1,86,'Compare the approved publication list with a dated, redacted public-content inventory. Record the owner of any obsolete material.',
'Public search listings contain only approved material|Public organization information has a documented disclosure owner|Server fingerprints disclose no unnecessary details~65|Server family matches the deployment inventory~41|Server version disclosure follows the publication policy~65|Public metadata files contain no private operational data|Robots directives contain no confidential notes and confer no access|Sitemaps list only intended public pages|Contributor credits contain approved contact information|Security contact details are current and monitored')
checks(11,85,'Reconcile service and DNS inventory records with approved architecture diagrams. List discrepancies as questions for the service owner.',
'Network service inventory matches the approved boundary|Service banners align with documented services~65|Forward DNS entries have accountable owners~67|Reverse DNS names agree with intended public identities~67')
checks(15,86,'Compare the release manifest and sanitized client bundle review. Record the affected asset, never the value of a secret.',
'Published web content follows the disclosure policy|Page source excludes private comments and identifiers|Client JavaScript contains no confidential business secrets~75|Client assets contain no private keys~31|Sensitive form fields use appropriate autocomplete semantics~4')
checks(20,41,'Compare the documented route list with the application flow diagram and redacted history. Include caller, operation and data owner.',
'Every application entry point has a named owner|Each route has documented HTTP methods~1|Method permissions are defined per route~88|Every input has a documented validation boundary~79|Execution paths include denied and exceptional outcomes~36|Burp history evidence is scoped and redacted~84|Published directories match the approved content manifest~89|Every content route has an access classification~89')
checks(28,87,'Use the build manifest as the primary record. Mark client-visible hints as unconfirmed until the component owner verifies them.',
'Framework identity matches the release record|Browser technology labels agree with the build manifest|Independent technology reports reconcile with the inventory|URL extensions disclose no sensitive platform detail~65|HTML metadata discloses only approved framework details~86|Cookie names and values avoid platform secrets~5|HTTP banners follow the disclosure policy~77|Site structure includes authenticated and anonymous views~41')
sectionOf('Configuration & deployment')
checks(36,65,'Read the approved configuration baseline alongside the deployed configuration summary. Record deviations, owners and expiry dates.',
'Deployment networks are separated by trust level~36|Only required service connections are documented~85|Unsafe default settings are replaced before release|Default accounts are removed or securely provisioned~92|Application settings match the production profile|Every enabled module has a documented purpose~87|Unused modules are disabled or removed~87|Service capacity has enforceable availability limits~68|Client and server errors return controlled responses~38|Runtime accounts use least privilege~12|Application logs exclude sensitive data~39')
checks(47,21,'Compare the delivery and upload policies with the release manifest. Confirm that public assets and user files have separate storage rules.',
'File extensions have explicit handling rules|Sensitive file types stay outside public delivery~89|Disallowed upload formats are refused|Uploaded content passes independent checks before release~104')
checks(51,89,'Use the deployment manifest and retention schedule. Identify the owner of each retained artifact and the removal date of obsolete pages.',
'Backups and unreferenced files are kept private|Orphaned content contains no exposed secrets|Old and current backups share the same protection|Retired pages cannot invoke active operations~115|Management interfaces have dedicated access rules|Infrastructure consoles are separated from public content|Administrative routes require privileged sessions~12|Hidden administration actions still enforce permission checks~14')
checks(59,88,'Compare the documented method matrix with the policy applied to each operation. PUT and OPTIONS can be legitimate when the service explicitly supports them.',
'Supported methods match each route contract|PUT is available only for intended replacement operations~1|OPTIONS discloses only intended capabilities~17|Each effective operation enforces authorization~14|Unneeded TRACE reflection is disabled to limit XST|Method routing and authorization select the same action')
checks(65,33,'Review the HTTPS response policy and deployment readiness record. Record the scope of the policy and the responsible hostname.',
'HSTS covers the required secure origins|HSTS settings match the approved transport plan|File permissions match the service role~22|Sensitive records have a restricted readership~22|Directory indexes expose only approved listings~89')
checks(70,67,'Match DNS ownership to the current service inventory. A missing page is a reason to reconcile records and is insufficient evidence of takeover.',
'Retired services leave no dangling DNS entries|A and CNAME records reference active owned services|NS delegations remain under responsible administration|A 404 response is interpreted with ownership evidence')
checks(74,66,'Read the storage access summary for each provider in use. Identify data classification, allowed principals and the reviewer of public exceptions.',
'Cloud storage access matches data classification|AWS storage grants protect sensitive objects|Google Cloud storage grants protect sensitive objects|Azure storage grants protect sensitive objects')
sectionOf('Accounts & provisioning')
checks(78,13,'Compare the approved user-to-resource matrix with fictional authorization records. Distinguish object ownership from role membership.',
'Private pages require authorization even without navigation links|Object reads respect ownership and tenant boundaries|Caller-supplied values cannot redefine authorization~14|Basic members cannot perform privileged actions~12')
checks(82,92,'Review the identity policy and a synthetic registration state diagram. Include the alternate flow for people who cannot use the normal verification channel.',
'Duplicate registration follows the identity uniqueness policy|An unverified account cannot receive active privileges|Disposable address handling matches the stated business policy|Registration requires the documented proof of identity')
checks(86,108,'Compare a fictional joiner or leaver record with its role, session and resource history. Record any access that outlives its approval.',
'Provisioning requires a verified approval|Deprovisioning revokes the applicable grants|Administrators can grant only delegated roles|Self-deactivation follows the approved ownership rules|Resources of departed users are reassigned or protected')
checks(91,58,'Read a sanitized authentication outcome table. Compare public messages, status, timing class and private decision records separately.',
'Successful sign-in creates only the intended session~4|A failed sign-in does not confirm an account exists|Unknown-user outcomes reveal no account state|Authentication throttling applies across entry points~93|Public failure messages remain consistent across identity states|Recovery responses limit account enumeration')
checks(97,82,'Review the origin and transport fields in a synthetic navigation record. Include form delivery, submission and the page shown after the transition.',
'Login pages require protected transport|Registration and sign-in forms require HTTPS|Recovery pages require HTTPS|Password changes require HTTPS|Post-logout pages load protected resources securely|Private routes never downgrade to unprotected transport')
checks(103,92,'Use a redacted account policy and release sign-off. Credentials never belong in a report or in client source.',
'Factory accounts cannot enter normal service|Predictable organization names are covered by the password blocklist~4|A client display cannot establish an authenticated session~111|An active password account requires a nonempty secret|Client source carries no reusable credentials~31')
checks(108,93,'Compare the lockout policy with challenge lifetime and recovery records. Use the service’s approved thresholds and assess accessibility.',
'Lockout and throttling thresholds follow the risk policy|A successful challenge has a server-verified result|Invalid challenge results never grant access|A replaced CAPTCHA challenges the current transaction only|Unsuccessful CAPTCHA attempts follow the refresh policy|Legitimate users have a protected lockout recovery route~110')
checks(114,59,'Compare fictional session decisions with the server record. A client-side result alone cannot show that the server granted access.',
'The dashboard requires a current authenticated session~12|Session identifiers come from an approved random generator~5|The service controls all authentication decisions~111|Sign-in database queries separate data and SQL~8|An invalid session identifier grants no access|Concurrent sessions follow the documented device policy~94')
sectionOf('Passwords & recovery')
checks(120,81,'Read the credential-storage design and the cache policy. The password verifier should use a salted password hash. Exclude all actual credential data.',
'Passwords use a dedicated salted password hash|Password verifiers stay in protected server storage|Sensitive pages have an explicit cache policy~77|Offline browser storage excludes private account data~54')
checks(124,4,'Compare documented password rules with the approved identity standard. Check the rules for both enrollment and later changes. Avoid arbitrary composition requirements.',
'Password policy reflects the intended assurance level|Password reuse follows the approved history rule|Context-specific weak secrets are covered by the blocklist|Common compromised passwords are excluded|The minimum length matches the authentication context|Long passphrases are supported without silent truncation|Personal knowledge questions are not the sole recovery proof~110|Repeated failures are subject to bounded retries~93')
checks(132,110,'Use a fictional recovery timeline. Match the issue event, intended account, expiration and consumption record. Keep the recovery value out of evidence.',
'Reset requests require the approved recovery evidence|The complete recovery flow uses HTTPS~82|Reset references use an approved unpredictable source|Each reset has a distinct reference|Recovery attempts have a bounded budget~93|A consumed reset grant cannot be reused|Unused reset grants expire on schedule|Password changes require appropriate fresh proof~4|Replacement credentials follow the account reuse policy~92|A blank replacement password is rejected~92|Password changes remain protected in transit~82|The previous password is never displayed~92|Existing sessions follow the revocation policy after a change~94')
checks(145,111,'Compare the approved sign-in requirements for each supported client and locale. Document any intentional differences and the assurance they provide.',
'Desktop browser sign-in enforces the required assurance|Sign-in through a second browser enforces the required assurance|Regional policy preserves identity verification|Translated sign-in pages preserve the same verification steps|Staff web portals enforce the same account protections|Customer web portals enforce the same account protections')

sectionOf('Paths & authorization')
checks(151,22,'Read the resource mapping and resolved-storage report. Confirm that the final resource belongs to the permitted root and the reader has access.',
'File selection stays inside the approved content root|URL file references use a controlled mapping|Local includes select packaged content only~64|Remote sources cannot supply include code~64|URL parameters do not determine arbitrary storage locations|Cookie preferences cannot select private files')
checks(157,22,'Compare the documented input representation with the final storage decision. Unsupported representations should fail safely. The same ownership rule applies after normalization.',
'Encoded file references follow one path policy|Base64 representations preserve storage boundaries|URL component decoding precedes the final boundary check|Character code conversions preserve the intended identifier|HTML entity handling is separate from file selection|Hexadecimal representations are handled consistently|Binary input follows the supported reference format|Numeric representations have a single interpretation|Compressed input respects size and path limits~104|Platform-specific path handling enforces the same containment rule|Unix resource mapping stays within its approved root|Windows resource mapping respects volume and root restrictions|macOS resource mapping handles normalization consistently|Unrecognized path representations are rejected|Repeated transformations cannot change an approved destination|Fully encoded labels retain their authorization context|Partially encoded labels retain their authorization context')
checks(174,12,'Use a fictional access matrix with one row per identity, resource, action and tenant. Compare each policy decision with the actual change recorded in the model.',
'Every protected operation has a permission rule|Peer accounts remain isolated~13|Lower roles cannot assume higher privileges|Untrusted request metadata cannot replace identity~49|Privilege changes require a separate authorization decision|Every input affecting a grant has a trusted source~79|Security controls cover every business route~36|Direct navigation still requires a valid grant|Object identifiers are scoped to the current principal~13|Changes to role fields require elevated authority~14')
checks(184,13,'Compare equivalent representations of a fictional object against its access matrix. Unsupported forms should be rejected before the object is returned.',
'IDOR protection applies to each resource operation|A resource reference cannot override stored ownership|Additional properties cannot grant object access~14|Repeated scalar references are resolved consistently~100|Resource suffixes cannot change ownership checks|Retired API versions cannot retain weaker access rules~24|A scalar identifier has a defined array policy~9|An object cannot silently replace a scalar identifier~9|Duplicate JSON properties have one validation policy~100|Case normalization preserves authorization|A resolved file still requires permission~22|Route aliases share the same authorization rule|Each HTTP method enforces the applicable permission~88')
sectionOf('Cookies & sessions')
checks(197,5,'Compare a redacted cookie attribute summary with the server-side session lifecycle. Distinguish browser storage lifetime from server validity.',
'Session creation and revocation follow a defined lifecycle|Each Set-Cookie field has appropriate security attributes|Sensitive cookies travel over HTTPS only~78|Transport downgrade cannot expose a session cookie~78|Session cookies restrict script access|Persistent cookies have a defined purpose and lifetime|Cookie expiry agrees with the session policy|Authentication rotates the session identifier~59|Concurrent logins follow the device policy~94|Logout ends the applicable session~94|Browser closure and session restoration follow the documented policy|Cookie encoding is never treated as encryption~3|Cookie attributes reflect the sensitivity of the value|Authentication cookies use Secure|Cookie paths are scoped for intended use without relying on them for authorization~78|HttpOnly protects cookies that scripts do not require')
checks(213,59,'Review the fictional pre-login and post-login record labels. Verify that old records have no ongoing authority after rotation or revocation.',
'Session fixation is prevented at authentication|A successful login issues a fresh session reference|Client cookie fields cannot grant server privileges|Session material is absent from public output~5|Confidential session data uses appropriate cryptographic protection~30|Session transport follows the policy across GET and POST~78|Session identifiers stay out of URLs~34|Read-only methods cannot invoke protected changes~1|History navigation cannot revive server access~2|Password changes invalidate the required previous sessions~94|Browser history cannot restore a revoked login~94')
sectionOf('CSRF, logout & expiry')
checks(224,18,'Compare the intended change, associated session and recorded proof decision. Evidence should describe the verification result without storing a token. Assess only the defenses used by this application.',
'State-changing browser actions require CSRF protection|The service enforces the proof check|Validation covers the complete proof|Request proof belongs to the current session|Safe methods remain free of account mutations~1|Missing required proof blocks the action|An empty value cannot satisfy the proof check|Issued proof follows its validity and reuse policy|Only proof from a trusted source is accepted|Supported form encodings apply equivalent checks|An incomplete or altered proof is rejected|Referrer checks have a documented missing-header policy|The expected origin comes from trusted configuration~49|Sensitive forms also restrict unauthorized framing~19')
checks(238,94,'Compare the device list with the intended logout scope. Check the exit view, session record and protection of cached content separately.',
'Logout ends the intended user session|Logout is reachable from each authenticated view|The sign-out control is visible and accessible|A signed-out session is invalid on the server~59|Private dashboard content is protected after sign-out~77|The configured session lifetime fits the service risk~5|Idle and absolute expiry rules are distinguished~5|Expired sessions require fresh authentication~5|Dependent grants follow the documented expiry rules~83')
checks(247,95,'Follow a synthetic state transition and compare purpose, subject, generation and expiry. No real session values are necessary.',
'Session state is bound to one workflow|Every security-relevant session field has a defined purpose|Steps occur only in the permitted order|Compromised sessions can be revoked~59|Secure transport policy limits session exposure~33|Previously invalidated cookie references grant no access~59')
sectionOf('Browser rendering & parameters')
checks(253,16,'Compare the sample’s displayed characters with its encoded representation. Interpret the result in the final output context. Safe text may include punctuation.',
'Reflected values render as data in the target context|Special characters remain literal in text output|Escape sequences have a single intended interpretation~80|Entity handling preserves the intended visible text~80|Case differences cannot change the rendering policy|Line breaks remain ordinary data in text views|Repeated processing does not turn text into markup~80|Successive transformations preserve the intended content type~80|Reader content cannot create unexpected active links|Alternative spacing characters do not change the output context|Rendering protection is consistent across supported methods')
checks(264,16,'Review the saved value and its rendering in each affected audience’s view. Include secondary views such as moderation panels and printable summaries.',
'Stored user content renders safely when viewed later|Stored fields have documented output contexts|Profile content uses safe rendering|Shopping cart labels remain text|Upload descriptions use safe output handling|Settings values stay in the intended text context|Comments and forum posts follow the content policy|Displayed filenames are ordinary text~21|Allowed rich content uses a reviewed sanitizer~52')
checks(273,100,'Compare the schema’s intended cardinality with the validation and business layers. Record the field count and the disposition of ambiguous input.',
'HTTP parameter pollution cannot change the chosen value|Every layer follows the same repeated-field policy|Input fields declare whether repetition is permitted~79|Validation and business logic consume one approved representation')
sectionOf('Query & interpreter safety')
checks(277,8,'Review a parameter-binding diagram or sanitized unit-test record. Keep statement structure separate from user data. A tool alert or a timing change alone does not establish a finding.',
'Database operations use parameterized statements|Sign-in queries use bound parameters|Search terms are bound as data|Editable fields cannot choose arbitrary query structure~101|Database-facing fields are inventoried|Statements keep fixed structure and separate values|Automated SQL alerts require independent supporting evidence~44|Public artifacts disclose no private query details~65|Read parameters are bound to SQL values|Submitted form values are bound to SQL values|Cookie-derived values use the same binding rule|Header-derived values use the same binding rule|Unexpected control characters follow the input contract~79|Decoded text remains a bound value|Mixed-case text remains a bound value|Intermediate transformations preserve query separation|Database operations use bounded execution time~68|Query timing does not disclose sensitive decision details~71|Public output protects private query decisions~71|Timing variation is interpreted with supporting evidence~42')
checks(297,60,'Read the filter construction policy and compare it with the authorization rule. Confirm the application uses the correct grammar for each context.',
'LDAP filter values stay separate from filter structure|Directory lookups apply context-specific value handling|A directory result cannot replace application authorization')
checks(300,11,'Compare the approved XML parser settings, schema and downstream view. Use a sanitized sample document description only.',
'XML documents follow a restricted parser profile|XML consumers are recorded in the data flow|XML metacharacters preserve the intended element structure|Text obtained from XML is rendered safely in HTML~16')
checks(304,102,'Read the deployment settings and the content ownership diagram. Confirm only controlled templates reach active server-side processors.',
'Server-side includes are restricted to trusted templates|Public metadata does not expose internal include paths~86|Reader content cannot request server code execution|Content processed by multiple interpreters stays data|Form and request metadata remain outside active include templates')
checks(309,60,'Review expression construction and declared variables. The fixed selection expression and authorization policy should remain independent of the input value.',
'XPath selection uses a controlled expression|XPath consumers are documented|Selector values cannot change the available nodes beyond policy')
checks(312,103,'Review a sample mail data-flow diagram with fictional labels. Record the boundary between user text, message metadata and transport operations.',
'IMAP and SMTP operations use structured interfaces|User-controlled mail fields have explicit validation|Mail data flow identifies each trusted transformation|Deployment roles separate submission and delivery authority|Impact analysis includes recipient and mailbox confidentiality')
checks(317,64,'Compare the packaged resource catalog with the permitted include policy. Confirm the intended file label is resolved only within approved resources.',
'Local includes stay inside controlled content|Dynamic include fields are inventoried|Local resource selection uses fixed mappings|Unknown local references use a safe fallback|Invalid filename characters cannot change the resolved target~22|Remote data is not interpreted as included code|Remote content dependencies are documented|External resource locations follow an approved policy~20|Unknown remote references cannot trigger inclusion')
checks(326,10,'Review the operation registry and argument types. Where a library can perform the task directly, prefer that boundary over a command interpreter.',
'Commands are selected by trusted application logic|Process-bound fields have a documented purpose|Interpreter use has a justified owner|Punctuation in a value remains part of that value|Unexpected operations are refused|Platform-specific adapters preserve argument boundaries')
checks(332,114,'Compare the fixed display pattern and the separately supplied data. Record the resulting visible text, without including real diagnostic data.',
'Format patterns are owned by the application|External format inputs are mapped to data fields|Formatting characters in data remain literal|Formatting errors do not reveal memory or internal details')

sectionOf('Hosts, server requests & errors')
checks(336,49,'Read the approved origin settings, trust boundaries and a redacted example of a generated link. Confirm that ambiguous authority information fails closed.',
'Canonical URLs use a trusted origin|Authority names are matched against registered services|Forwarded origin data is accepted only from trusted proxies|Conflicting origin sources have a defined rejection rule|Ambiguous authority fields are rejected~48|Host matching checks the complete approved identity|Host and path are interpreted as separate URL components|Authority data is safely handled in every output context|Password recovery links use the approved site origin~110')
checks(345,20,'Compare the connector registry with the outbound access policy. Record allowed destinations and the disposition of unknown destinations using fictional labels.',
'Server requests follow an approved destination policy|Outbound integrations have an owner|Headers and message fields cannot redefine connector policy|All outbound request decisions have a documented boundary|Unauthorized destinations are denied before transfer|Connector impact is limited by the service identity and network policy')
checks(351,62,'Compare the template registry with the data-binding contract. Confirm that only application-controlled templates are compiled.',
'Template source is controlled by the service|Every template input is classified as data or structure|The rendering engine has a documented version and owner~87|Template permissions limit access to privileged operations')
checks(355,38,'Compare the public message and redacted support record for each modeled error. Preserve useful recovery guidance while protecting internal information.',
'Unhandled errors receive a controlled response|Public error surfaces have a named owner|Related failures use consistent public messages|Stack traces stay inside protected diagnostics~65|Invalid URL values receive a controlled response|Unrecognized file types fail before processing~21|Invalid inputs leave the original record unchanged|The error catalog includes dependency and timeout failures')
sectionOf('TLS & certificates')
checks(363,113,'Read the approved TLS configuration summary. Match each legacy risk to the relevant protocol feature. A historical name alone does not establish a current vulnerability.',
'Only approved transport profiles remain enabled|DROWN review covers obsolete SSLv2 and shared-key exposure|POODLE review covers obsolete SSLv3|BEAST review covers obsolete TLS 1.0|FREAK review excludes export-grade cipher suites|NULL encryption suites are excluded|NOMORE review excludes RC4|Lucky Thirteen review prioritizes authenticated encryption over legacy CBC|CRIME review excludes TLS compression|Logjam review covers weak finite-field parameters')
checks(373,29,'Compare the certificate summary with the approved trust and algorithm profile. Key-size requirements depend on the key family. An RSA bit count is not an elliptic-curve threshold.',
'RSA certificate key size meets the applicable baseline|Certificate signatures use an approved modern algorithm|Legacy MD5 and SHA-1 signatures are excluded by policy|Certificate validity and service identity both match|Each key family meets its own strength requirements~113|Negotiated cipher suites match the approved profile~113')
sectionOf('Business logic & files')
checks(379,15,'Compare the allowed state transitions with the stored business result. Use integer amounts in minor currency units and preserve the authoritative record.',
'Business invariants are enforced at the service|The workflow has a defined sequence of states|Every action maps to a permitted state transition|Numeric inputs respect lower and upper bounds~79|Quantity changes preserve inventory and order limits~69|Payment events match the authoritative order~106|Untrusted fields cannot redefine the calculated total~74')
checks(386,21,'Review a fictional file metadata record. Compare declared type, decoded type, storage identifier and final viewer permissions. No real file or active content is required.',
'Uploaded content has a release policy|Flagged objects remain isolated~104|Filename text cannot select a network destination~20|Bidirectional display characters cannot obscure file policy|Filename normalization is consistent before storage|Displayed filenames are encoded for the rendering context~16|Filenames cannot define a processing command~10|Local files are selected by service-owned identifiers~22|Upload names cannot select remote resources~64|Stored filenames use bound database values~8|Filename metadata remains data across downstream integrations|Images are decoded and checked before publication~105|File size and processing budgets apply before release~104')
sectionOf('DOM, navigation & framing')
checks(399,52,'Compare a rendering diagram with the sample display outcome. Identify whether the destination expects text or reviewed rich content.',
'DOM updates use safe destinations|Every dynamic rendering destination has a defined content type|Context-specific rendering preserves text without execution')
checks(402,55,'Review the registered destinations and fallback behavior. Match complete approved origins or fixed route names. Avoid decisions based on partial text.',
'Navigation is limited to intended destinations|Redirect choices use documented identifiers|Destination domains match approved origins|Unrecognized choices return a safe local view|Substring matches cannot grant destination trust|Subdomains require their own trust decision|Only approved navigation schemes are permitted|Profile links obey the external navigation policy')
checks(410,17,'Compare the requesting origin, sharing policy, credential mode and browser read decision. Record the server authorization result separately.',
'CORS policy allows only intended cross-origin readers|Access-Control-Allow-Origin reflects a deliberate allowlist|Credentialed sharing requires an approved explicit origin')
checks(413,19,'Read the protected-page response policy and compare it with the approved parent list. Account for CSP frame-ancestors and applicable legacy browser requirements.',
'Sensitive pages restrict embedding|X-Frame-Options is consistent with the framing policy where used~32|Unapproved parents cannot frame protected actions')
// WEB-416 labels the following section and has no independent assertion.
sectionOf('Other common issues')
checks(417,93,'Compare the logical action and the server-side budget from a fictional usage report. Equivalent requests should share the intended budget, even when processed concurrently.',
'Rate limits apply to sensitive operations|Case-equivalent routes share one operation budget|Equivalent route aliases share the applicable quota|Client metadata cannot redefine quota ownership|Ambiguous metadata has a consistent rejection policy~100|Origin classification does not replace quota identity|User-level budgets complement network limits|Invalid identifiers cannot create independent budgets|Concurrent decisions reserve budget atomically~15')
checks(426,105,'Read the release report for the published image and its derivatives. Record whether location fields were removed without copying actual coordinates.',
'Published images exclude unneeded location data|EXIF review covers alternate sizes and previews')
checks(428,115,'Compare the content owner’s link register and review dates. Prioritize expired domains and destinations that changed ownership.',
'Broken navigation has an assigned owner|Link review covers redirects and retired destinations')
checks(430,112,'Read the approved sender inventory and published policy summary. Record the envelope domain, legitimate mail services and the owner of exceptions.',
'SPF policy covers the intended sending domain|Published SPF authorization agrees with the approved sender inventory')
sectionOf('MFA & one-time codes')
checks(432,111,'Compare an authentication decision record with the required assurance for that action. Only the server’s completed verification should authorize access.',
'An incomplete session cannot grant full access|Federated sign-in satisfies the required MFA assurance|Repeated verification attempts have bounded retries~93|A client success display cannot complete a second factor|Account activation cannot replace required MFA|An HTTP status alone cannot complete authentication|Account changes retain the required verification level|An empty challenge result cannot authorize access~109|Client flags cannot disable the service’s MFA requirement|Missing client fields leave server policy in force')
checks(442,109,'Read the challenge timeline, validity interval and consumption outcome. Use a synthetic transaction label and never record the code itself.',
'OTP verification binds one valid challenge to one transaction|A previously consumed code cannot authorize a new action|OTP attempt budgets limit repeated failures|An empty code cannot satisfy the challenge|A display change cannot create an OTP approval|A status code cannot replace server-side OTP verification')

platform='api'
sectionOf('SOAP contracts & XML')
checks(1,116,'Review the contract, its intended audience and a redacted schema summary. Confirm that sample documents contain no live identifiers or private deployment details.',
'API risk categories have mapped controls and evidence~43|WSDL publication matches the intended audience|XSD definitions exclude confidential data and internal examples')
checks(4,11,'Compare the parser profile with the document processing budget. External resolution and expansion need distinct controls.',
'XML external entities cannot resolve protected resources|Entity expansion has an enforced limit~118|Nested XML processing is bounded~118|SOAP fields remain separate from XPath expressions~60|XML field values use SQL parameter binding~8|XML data cannot become command source~10|XML processing cannot initiate unapproved transfers~20|Local resource reads are excluded from XML resolution|Remote resource inclusion is disabled by policy')
sectionOf('SOAP identity & message integrity')
checks(13,118,'Read the approved operation matrix and the normalized request summary. Record the selected action, verified caller and field ownership.',
'SOAP action and body select one operation|Private service operations require authenticated callers~96|Authentication schemes meet the service assurance policy~96|Sensitive methods require independent authorization~14|Role information comes from the trusted identity record~12|Message fields cannot alter service-owned values~14')
checks(19,38,'Compare a public fault and the protected incident record. Include correlation references without disclosing internals or unrelated data.',
'SOAP responses include only authorized fields~116|Public errors exclude internal implementation details|SOAP faults omit traces and private diagnostic context')
checks(22,117,'Read the verification summary for the message and the transport. Signature coverage, freshness and the permitted operation should describe the same transaction.',
'Duplicate SOAP messages cannot repeat a committed action|WS-Security timestamps follow the freshness policy|The consumed message parts have verified signature coverage|SOAP traffic requires protected transport~28|Only approved encryption algorithms are used~113|Required WS-Security headers are present and processed')
sectionOf('Message validation & faults')
checks(28,118,'Review the service binding, schema and parser budget. Compare each field with its declared type, cardinality and maximum size.',
'Message elements conform to the declared XSD~116|The media type matches the negotiated SOAP binding|Unexpected body formats are rejected consistently|Document byte limits apply before expensive parsing|SOAP nesting depth is bounded|Required fields distinguish absent, empty and null values~79|Input and buffer limits avoid truncation or overflow|Special characters preserve the intended XML data~11|XML attributes follow the same validation policy as elements~116|HTTP error handling preserves the fault contract~38|SOAP redirection respects the approved service boundary~55|Message framing agrees across the transport chain~48|Per-operation quotas apply to expensive API calls~68')
sectionOf('Sessions & attachments')
checks(41,5,'Compare a fictional session lifecycle with a sanitized service response. Include version, intended consumer and cache policy.',
'Session credentials have defined scope and expiry|Authentication rotates the session reference~59|Passwords and reusable secrets are omitted from responses~65|Sensitive responses stay out of shared caches~50|Logout invalidates the intended grants~94|Browser-accessible SOAP requests follow origin and CSRF policy~18|Diagnostic services are isolated from production callers~89|File parameters resolve inside approved storage~22|MTOM and MIME attachments pass separate release checks~119|Retired API versions have no undocumented exposure~24|WS-I Basic Security Profile requirements have documented evidence~117')
const checkSheets=['all',...Object.keys(checkPlatforms)]
const checkTotal=k=>checklist.filter(c=>k==='all'||c.platform===k)
let caseSearch='',caseFilter='all',caseY=0,caseRoute='checks'
const expandedAreas=new Set(['web:Public information & inventory'])
const expandedChecks=new Set()
const caseDone=c=>state.studied.includes(c.key)
const caseNew=c=>c.lesson>=108&&c.lesson<120
function caseMatch(c,query){
 const q=query.toLowerCase().trim()
 const m=q.match(/^(?:(web|api)[\s#-]*)?0*(\d+)$/)
 if(m)return (!m[1]||m[1]===c.platform)&&c.no===Number(m[2])
 return match([c.key,checkPlatforms[c.platform],c.title,c.area,lessons[c.lesson].title,attacks.filter(a=>a.id===c.lesson).map(a=>a.name)],query)
}
function caseLinks(id){
 const cases=checklist.filter(c=>c.lesson===id)
 if(!cases.length)return ''
 return `<details class="relatedCases"><summary>${icon('list',18)} Related test cases <span>${cases.length}</span></summary>${cases.map(c=>`<a href="#checks/${c.key}"><span>${c.key}</span>${esc(c.title)}</a>`).join('')}</details>`
}
function casePage(){
 const suffix=location.hash.split('/')[1]||'all'
 const focus=checklist.find(c=>c.key===suffix.toUpperCase())
 const tab=focus?.platform||(checkSheets.includes(suffix)?suffix:'all')
 const priorReturn=caseRoute===location.hash.slice(1)
 if(!priorReturn){
  caseSearch='';caseY=0
  if(focus){caseSearch=focus.key;caseFilter='all';expandedChecks.add(focus.key)}
  else if(caseRoute.includes('-'))caseFilter='all'
 }
 caseRoute=location.hash.slice(1)
 const rows=checkTotal(tab),sheets=checkSheets.map(k=>({k,rows:checkTotal(k)}))
 const sheetTitles={...checkPlatforms,all:'All cases'}
 const sheetIcons=['list','book','stack']
 main.innerHTML=`<div class="wrap page catalog">
 <div class="sectionTitle"><div class="eyebrow">Security checklist</div><h1>Test cases</h1><p>Choose a web checklist or search by case number. Each check describes the expected outcome. Open it to review the evidence and try a related exercise.</p></div>
 <div class="caseTabs">${sheets.map(({k,rows},i)=>`<a href="#checks${k==='all'?'':'/'+k}" data-sheet="${k}" ${k===tab?'aria-current="page"':''}><strong>${icon(sheetIcons[i],18)}${sheetTitles[k]}</strong><span id="count-${k}"></span><div class="progress"><i id="meter-${k}"></i></div></a>`).join('')}</div>
 <div class="caseFilters"><label class="field">${icon('search',18)}<input type="search" aria-label="Search test cases" id="caseQuery" placeholder="Search by topic or ID, e.g. API-023" value="${esc(caseSearch)}"></label>
 <label class="select"><select aria-label="Filter test cases" id="caseMode">${[['all','All checks'],['fresh','New lessons'],['pending','To review'],['done','Reviewed']].map(([v,n])=>`<option value="${v}" ${caseFilter===v?'selected':''}>${n}</option>`).join('')}</select></label>
 <button id="caseClear" class="textBtn">${icon('reset',16)}Clear filters</button></div>
 <div class="row caseInfo"><small id="caseCount" role="status"></small><button id="moreSections" class="textBtn"></button></div>
 <div id="caseAreas"></div>
 <details class="sourceInfo"><summary>About these checks and their numbering</summary>
 <p>Each ID preserves the worksheet’s serial number. The data starts on row 2, so WEB-001 is worksheet row 2. Web item 416 is a section heading. The 497 checks cover websites and web APIs.</p>
 <p>Each entry states the expected outcome as a defensive review goal. Related cases may share a lesson or simulation. “New lessons” shows the cases linked to the 12 lessons introduced with this checklist. The exercises use fictional input and cannot determine whether a real application passes.</p>
 <p>Checkmarks track your reading in this browser. The workbook’s original status column does not count toward your progress.</p></details>
 </div>`
 const root=$('#caseAreas'),mode=$('#caseMode'),search=$('#caseQuery'),expand=$('#moreSections')
 function updateProgress(){
 for(const {k,rows} of sheets){
 const n=rows.filter(caseDone).length
 $('#count-'+k).textContent=n+' / '+rows.length+' reviewed'
 $('#meter-'+k).style.width=100*n/rows.length+'%'
 }
 }
 function expandLabel(){
 const groups=[...root.querySelectorAll('.caseGroup')]
 expand.hidden=!groups.length
 expand.textContent=groups.every(d=>d.open)?'Collapse sections':'Expand sections'
 }
 function draw(){
 const filtered=rows.filter(c=>(caseFilter==='all'||(caseFilter==='fresh'?caseNew(c):caseFilter==='done'?caseDone(c):!caseDone(c)))&&caseMatch(c,caseSearch))
 const groups=new Map()
 for(const c of filtered){
 const key=c.platform+':'+c.area
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(c)
 }
 $('#caseCount').textContent=filtered.length+' of '+rows.length+' checks · Progress stays in this browser'
 root.innerHTML=Array.from(groups,([key,arr],index)=>{
 const c=arr[0]
 const open=caseSearch.trim()||caseFilter!=='all'||expandedAreas.has(key)||index===0
 return `<details class="unit caseGroup" data-area="${esc(key)}" ${open?'open':''}><summary><span>${tab==='all'?`<b>${checkPlatforms[c.platform]}</b>`:''}${esc(c.area)}</span><small>${arr.length} ${arr.length===1?'check':'checks'}</small></summary>
 ${arr.map(rowHtml).join('')}</details>`
 }).join('')||`<div class="empty"><h3>No matching checks</h3><p>Clear the filters or search all platforms.</p><button class="btn secondary" id="resetCases">Show all cases</button></div>`
 if($('#resetCases'))$('#resetCases').onclick=()=>{clear();location.hash='checks'}
 expandLabel()
 }
 function rowHtml(c){
 const isOpen=expandedChecks.has(c.key),done=caseDone(c)
 return `<div class="checkLine"><div class="caseTop">
 <input type="checkbox" data-study="${c.key}" aria-label="Reviewed ${c.key}" ${done?'checked':''}>
 <button data-open-case="${c.key}" aria-expanded="${isOpen}" aria-controls="info-${c.key}"><span class="identifier">${c.key}</span><span>${esc(c.title)}</span><i></i></button></div>
 <div class="caseNotes" id="info-${c.key}" ${isOpen?'':'hidden'}>${isOpen?detail(c):''}</div></div>`
 }
 function detail(c){
 const l=lessons[c.lesson]
 return `<div class="eyebrow">${checkPlatforms[c.platform]} · Sheet row ${c.no+1}</div>
 <h3>Evidence to review</h3><p>${esc(c.evidence)}</p><h3>Related practice</h3><p>${esc(exercises[c.lesson].goal)}</p>
 <div class="caseStudy"><div><small>${caseNew(c)?'New lesson':'Related lesson'}</small><a href="#note/${l.id}">${icon('book',17)}${esc(l.title)}</a></div><a class="btn secondary" href="#practice/${l.id}">${icon('terminal',17)}Practice</a></div>`
 }
 root.addEventListener('toggle',e=>{
 const d=e.target
 if(!d.matches('.caseGroup')||!d.isConnected)return
 if(!caseSearch.trim()&&caseFilter==='all'){if(d.open)expandedAreas.add(d.dataset.area);else expandedAreas.delete(d.dataset.area)}
 expandLabel()
 },true)
 root.onclick=e=>{
 const b=e.target.closest('[data-open-case]');if(!b)return
 const key=b.dataset.openCase,box=$('#info-'+key),open=box.hidden
 if(open){expandedChecks.add(key);box.innerHTML=detail(checklist.find(c=>c.key===key))}
 else expandedChecks.delete(key)
 box.hidden=!open;b.setAttribute('aria-expanded',open)
 }
 root.onchange=e=>{
 const k=e.target.dataset.study;if(!k)return
 state.studied=state.studied.filter(n=>n!==k)
 if(e.target.checked)state.studied.push(k)
 persist();updateProgress()
 if(['done','pending'].includes(caseFilter))draw()
 }
 expand.onclick=()=>{const groups=[...root.querySelectorAll('.caseGroup')],yes=groups.some(g=>!g.open);groups.forEach(d=>d.open=yes);expandLabel()}
 function clear(){mode.value=caseFilter='all';search.value=caseSearch='';draw()}
 $('#caseClear').onclick=clear
 search.oninput=()=>{caseSearch=search.value;draw()}
 mode.onchange=()=>{caseFilter=mode.value;draw()}
 updateProgress();draw()
}
