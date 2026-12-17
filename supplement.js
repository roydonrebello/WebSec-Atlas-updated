// Append only. Existing workbook, bookmarks, practice and note identifiers remain stable.
;[
 ['Account Recovery & MFA','Provisioning, token lifetimes, OTP and consistent verification across clients.','Fundamentals','key','#65dfba'],
 ['Deployment Controls','Mail senders, TLS policy, format strings and retired content.','Defenses','shield','#b79aff'],
 ['SOAP & XML Services','WSDL, WS-Security, operation routing, message limits and MTOM.','Vulnerabilities','braces','#54d3ec'],
].forEach(([name,desc,category,art,color])=>topics.push({id:topics.length,name,desc,category,art,color}))
;[
 ['OWASP','Web service security','Protect service contracts, message integrity and resource limits.','https://cheatsheetseries.owasp.org/cheatsheets/Web_Service_Security_Cheat_Sheet.html'],
 ['W3C','SOAP 1.2 messaging','Read the envelope, processing model and faults.','https://www.w3.org/TR/soap12-part1/'],
 ['W3C','SOAP MTOM','Understand optimized transmission of binary data.','https://www.w3.org/TR/soap12-mtom/'],
 ['OWASP','XML security','Review schema validation and XML resource restrictions.','https://cheatsheetseries.owasp.org/cheatsheets/XML_Security_Cheat_Sheet.html'],
 ['OASIS','WS-Security 1.1.1','Read the SOAP message protection standard.','https://docs.oasis-open.org/wss-m/wss/v1.1.1/os/wss-SOAPMessageSecurity-v1.1.1-os.html'],
 ['IETF','RFC 7208 · SPF','Understand SMTP sender authorization and policy evaluation.','https://www.rfc-editor.org/rfc/rfc7208'],
 ['MITRE','CWE-134 · Format strings','Separate fixed formatting instructions from external values.','https://cwe.mitre.org/data/definitions/134.html'],
 ['W3C','WSDL 2.0 core language','Read service descriptions and interface definitions.','https://www.w3.org/TR/wsdl20/']
].forEach(([src,name,desc,url])=>resources.push({src,name,desc,url,type:['W3C','IETF','OASIS'].includes(src)?'Standards':'Guides'}))
// Reserve retired reference numbers so saved web links still point to the same sources.
const wsdlReference=resources.pop()
resources[135]=wsdlReference
function addReview(title,lead,rule,record,example,why,question,answers,refs,goal,base,delta,test,yes,no,retest){
 const id=lessons.length
 note(title,lead,['Decision rule',rule],['Evidence to keep',record],example,why,question,answers,rule,refs)
 scenario(id,goal,base,delta,test,yes,no,why,retest)
}
addReview('Provisioning and offboarding','Accounts, team memberships, device sessions and resource ownership each have a lifecycle. Disabling one directory record can leave other grants active.',
 'Close an offboarding review once the account is disabled, live grants are revoked and outstanding ownership has been transferred or archived.',
 'Keep a redacted change ticket, effective time, count of surviving grants and the owner of any exception. Activating a new role also requires an accountable approver.',
 'Account · disabled\nLive grants · 0\nReports awaiting transfer · 2',
 'The former worker cannot sign in, but two reports still need a custodian. A transfer keeps records available without preserving the former owner’s privileges.',
 'What remains after sign-in is disabled?',['Check grants and ownership','Erase shared reports','Retain an active login'],[20,17],
 'Decide whether a departure checklist can close.',{disabled:true,liveGrants:0,unassigned:0},{unassigned:2},p=>p.disabled&&!p.liveGrants&&!p.unassigned,'Ready for sign-off','Outstanding access or ownership','Set unassigned to 0 and liveGrants to 1. Identify which assurance is now missing.')
addReview('One-time codes and challenge lifetime','A verification code represents a short-lived decision for a particular transaction. A random source reduces predictability. Separate controls limit retries and prevent reuse.',
 'The service accepts only an unconsumed challenge for the correct purpose within its validity window and attempt budget. Consumption and approval should be recorded together.',
 'Retain a fictional challenge reference, intended purpose, timestamps and success state. Leave actual codes, addresses and phone numbers out of the record.',
 'Purpose · approve delivery\nValid until · 10:05\nUsed · 10:03\nSecond decision · 10:04',
 'The challenge still has time left, but the earlier approval consumed it. A second decision must not approve another delivery. The model assumes a verified match and an available attempt budget.',
 'Which check prevents a second approval inside the validity window?',['Prior consumption','Screen visibility','Message length'],[97,66],
 'Compare two decisions for the same fictional challenge.',{secondsLeft:60,used:false,purposeMatches:true},{used:true},p=>!!p.secondsLeft&&!p.used&&p.purposeMatches,'Record one approval','No approval','Set used to false with zero seconds left. Compare expiry with prior consumption.')
addReview('Password recovery and reset grants','Password recovery is an alternate identity flow. The service must avoid revealing account membership while protecting the ability to replace credentials.',
 'Bind the grant to one account and recovery purpose. Use unpredictable references, bounded attempts, a limited lifetime and atomic one-time consumption. Avoid relying on personal trivia for proof.',
 'Record the recovery timeline, revocation outcome, notification status and affected sessions. A redacted event identifier is enough to link the steps.',
 'Recovery case · R18\nIssue · 09:00\nLifetime · 20 minutes\nCompletion requested · 09:20',
 'This example policy excludes the expiry instant. At 09:20 the original grant is no longer eligible, even though no earlier request consumed it. The lifetime is an illustration.',
 'Which record should appear in a report?',['A redacted event reference','The reset secret','The original password'],[67,97],
 'Apply a 20-minute recovery window to an unused grant.',{ageMinutes:19,accountMatches:true,consumed:false},{ageMinutes:20},p=>p.ageMinutes<20&&p.accountMatches&&!p.consumed,'Grant eligible','Restart protected recovery','Use ageMinutes 1 with accountMatches false. Freshness cannot transfer approval to someone else.')
addReview('MFA across applications and account changes','The identity service tracks completed authentication steps. Browser messages, account pages and redirects present the result to the user.',
 'Require the intended verification level on every route that can complete the action. Federated sign-in needs trusted assurance evidence appropriate for the operation.',
 'Keep the action, required factors, trusted verification outcome and final authorization decision. Include enrollment, activation, factor replacement and recovery in the review.',
 'Screen · signed in\nService record · first step complete\nRequired · two completed factors',
 'A successful screen does not establish completion of the second factor. The service retains the pending state until the relevant transaction carries verified evidence.',
 'Which evidence supports a high-assurance action?',['The service verification record','A confirmation page','A successful navigation'],[66,18,99],
 'Compare a confirmation screen with the trusted verification decision.',{screen:'complete',verifiedFactors:2,transactionMatches:true},{verifiedFactors:1},p=>p.verifiedFactors>=2&&p.transactionMatches,'Grant the protected action','Require further verification','Restore two factors and change screen to pending. Notice which decision the service actually uses.')
addReview('SPF and email sender authorization','Sender Policy Framework lets a domain publish which hosts may send mail for an SMTP identity. The visible From address and the envelope sender can belong to different domains.',
 'Review the identity evaluated by SPF, the expected sender inventory and the receiver’s recorded result. An SPF pass alone cannot establish visible From alignment or message content integrity.',
 'Keep the approved provider label, envelope domain, evaluation result and owner of the sending relationship. Check forwarding paths separately because they can change the immediate sending host.',
 'Visible sender · news.example\nEnvelope sender · dispatch.example\nSPF result · pass for dispatch.example',
 'The sender is authorized for the envelope identity. This fact alone gives no conclusion about the visible From domain. The model uses a fictional evaluation and makes no DNS requests.',
 'Which identity is in the illustrated SPF result?',['The envelope domain','The email subject','The display name'],[120,103],
 'Compare a sender inventory entry with its SPF evaluation.',{authorized:true,result:'pass'},{result:'fail'},p=>p.authorized&&p.result==='pass','Approved sender evidence agrees','Reconcile sender and policy','Set authorized false with a pass result. A technically accepted provider still needs an accountable owner.')
addReview('Legacy TLS and certificate policy','Protocol versions, cipher suites, certificate signatures and public keys are different parts of a TLS profile. A current certificate cannot compensate for an obsolete protocol.',
 'Prefer current secure profiles with authenticated encryption. Retire SSL, legacy TLS versions, export suites, RC4 and null encryption. Evaluate key strength within the actual algorithm family.',
 'Keep the listener identity, effective profile, review date and any exception owner. DROWN concerns obsolete SSLv2 support and possible key reuse. CRIME concerns compression. These names describe different conditions.',
 'Listener · catalogue\nProtocol · TLS 1.2\nAuthenticated encryption · yes\nLegacy compression · on',
 'The sample fails the chosen compression rule even though it meets the version and encryption requirements. The exercise models selected policy checks and cannot diagnose a historical vulnerability.',
 'What determines the appropriate key size?',['Key family and policy','The HTTP method','The page title'],[96,58],
 'Apply the example transport policy to a fictional listener.',{protocol:'1.3',aead:true,compression:false},{protocol:'1.0'},p=>oneOf(p.protocol,'1.2','1.3')&&p.aead&&!p.compression,'Profile meets the model','Review transport configuration','Choose 1.2 with compression true. Check why the version is only one part of the decision.')
addReview('Format string safety','Some formatting APIs treat the first argument as instructions for displaying later values. A caller who supplies a label should control the text of that label only.',
 'Use an application-owned pattern. Pass the external value through a data argument or a plain-text API. Preserve punctuation when the value is displayed.',
 'Keep the source of the pattern, the destination type and a harmless sample output. Review logging and translation helpers as well as user-visible rendering.',
 'Pattern owner · application\nData · 75% complete\nOutput · Progress is 75% complete',
 'The percent sign describes progress. A fixed pattern keeps it ordinary text. A logging destination may need additional handling for line breaks and confidential values.',
 'What can safely vary in this example?',['The displayed progress text','The formatting program','The number of template arguments'],[121,37],
 'Inspect how a display label reaches the formatter.',{fixedPattern:true,asData:true,label:'75% complete'},{fixedPattern:false},p=>p.fixedPattern&&p.asData,'Display as data','Require a fixed pattern','Change label to 100% complete while preserving the fixed pattern and data argument. Confirm that punctuation is allowed.')
addReview('Broken links and retired destinations','A working URL can change ownership, while a missing page may simply have moved. Review the expected destination and current owner alongside the navigation result.',
 'Keep a link active only when its destination is current, its purpose is still valid and the responsible party confirms ownership. Review unexpected redirects before changing the approved destination.',
 'Record the source page, intended destination label, latest link status and review date. For a retired dependency include the replacement decision and owner.',
 'Destination · help portal\nPage available · yes\nResponsible team · unconfirmed',
 'A successful page load proves availability in the sample. It leaves ownership unresolved. An approved replacement or an ownership confirmation can close the review.',
 'Which fact is missing from a success status?',['Who owns the destination','Whether a response arrived','The recorded status itself'],[78,64],
 'Decide whether a previously approved help link should remain published.',{available:true,ownerConfirmed:true,purposeCurrent:true},{ownerConfirmed:false},p=>p.available&&p.ownerConfirmed&&p.purposeCurrent,'Keep the link','Hold for editorial review','Set ownerConfirmed true and available false. Distinguish a broken destination from a change of ownership.')

addReview('WSDL, XSD and service disclosure','A WSDL document describes a web service’s interfaces and bindings. XML Schema defines which elements, attributes and values are valid. The two artifacts answer different questions.',
 'Publish only the contract intended for the audience. Distinguish a deliberately public description from unintended private endpoints, internal examples or excessive response fields.',
 'Retain the intended audience, version, approved operations and normalized schema summary. Compare required and optional elements separately from field permissions.',
 'Public operation · book availability\nPublic fields · title, availability\nDraft field · supplier cost',
 'Supplier cost can be valid in an internal schema while falling outside the public contract. A valid schema alone cannot enforce field-level authorization.',
 'What does an XSD describe?',['The permitted structure of XML data','An authorized caller list','The lifetime of a session'],[135,115,118],
 'Compare a proposed public description with its approved field set.',{purposeApproved:true,internalFields:0,examplesRedacted:true},{internalFields:1},p=>p.purposeApproved&&!p.internalFields&&p.examplesRedacted,'Publish this contract','Review the public description','Remove internal fields but set examplesRedacted false. Consider how sample records can disclose information too.')
addReview('WS-Security, signatures and replay','TLS protects a transport connection. A SOAP message may also travel through intermediaries that require protection of selected message parts. WS-Security provides mechanisms for message-level credentials, signatures and encryption.',
 'Require the service’s configured security profile. Validate the signature against trusted keys and confirm that the operation consumes the protected content. Check freshness and duplicate handling separately.',
 'Keep the profile version, protected parts, validity interval and a redacted message reference. WS-I Basic Security Profile conformance needs evidence for its applicable requirements beyond this model.',
 'Signature · verified\nBusiness body covered · yes\nFresh · yes\nPrior delivery · recorded',
 'A valid signature can accompany an already processed message. A durable record or other appropriate replay control prevents a duplicate business action within the freshness window.',
 'What protects against duplicate processing in the example?',['The prior delivery record','A readable envelope','A fresh timestamp alone'],[119,115,116],
 'Review the disposition of a signed message under a one-delivery policy.',{bodyCovered:true,signatureValid:true,fresh:true,seen:false},{seen:true},p=>p.bodyCovered&&p.signatureValid&&p.fresh&&!p.seen,'Eligible for processing','No new side effect','Set seen false and bodyCovered false. Explain which evidence is missing even when the signature result is true.')
addReview('SOAP actions and XML processing limits','The binding, action metadata and message body identify the intended operation. A service must agree on the operation before it applies permissions and commits a change.',
 'Use a consistent mapping for the selected SOAP version. Enforce the allowed media type, schema, document size, depth and entity processing policy. Authorize the actual operation after parsing.',
 'Keep a sanitized action name, expected body name, limits and decision. Document the boundary that rejects incompatible metadata or excessive parsing cost.',
 'Example service · catalogue\nAction · list books\nBody operation · list books\nDepth · 13 of 12 permitted',
 'In this model the operation agrees, but the depth exceeds the declared limit. Limits are application choices. The exercise uses small numbers and never creates or parses a live SOAP envelope.',
 'What should happen before dispatch?',['Confirm action, body and policy agree','Select whichever operation is cheaper','Ignore the body’s operation'],[116,118,115],
 'Match the action and enforce a fictional 12-level parser budget.',{action:'catalogue',body:'catalogue',depth:12},{depth:13},p=>p.action==='catalogue'&&p.body===p.action&&p.depth>0&&p.depth<=12,'Dispatch permitted by the model','Stop before dispatch','Keep depth at 3 but set body to another operation. Compare a routing mismatch with a resource limit.')
addReview('MTOM and MIME attachment review','MTOM can carry binary portions of SOAP messages in separate MIME parts. A small XML envelope may describe a much larger set of attachments.',
 'Associate each approved attachment with the intended message reference. Enforce total size and count budgets. Keep pending or unverified content isolated until the release policy is satisfied.',
 'Keep part counts, combined size, reference consistency and a redacted disposition. Keep untrusted files out of ordinary assessment notes.',
 'Expected parts · 2\nReceived parts · 2\nMatched references · 1\nScan state · clean',
 'An equal count does not prove each reference is correct. A clean scanner result cannot determine the business owner of a part. Treat unassociated content as unresolved.',
 'What is missing when two parts share only one matched reference?',['A complete association to the message','A larger envelope','A different page title'],[117,31,115],
 'Apply a combined 5 MiB allowance to a simulated attachment set.',{sizeKiB:4096,referencesMatch:true,clean:true},{referencesMatch:false},p=>p.sizeKiB<=5120&&p.referencesMatch&&p.clean,'Ready for permission review','Hold the attachment set','Keep the references valid and use 5121 KiB. Distinguish a size failure from an association failure.')
;[['OTP replay',109],['Incomplete account deprovisioning',108],['MFA enforcement gaps',111],['Uncontrolled format string',114],['Stale outbound links',115],['SPF misconfiguration',112],['SOAP replay',117],['SOAP action mismatch',118],['MTOM attachment mismatch',119]].forEach(([name,id])=>attacks.push({name,id}))
attacks.sort((a,b)=>a.name.localeCompare(b.name))
lessons[119].lab=6
