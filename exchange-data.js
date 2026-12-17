// One group per lesson. Each line is a fictional request | response | reading note.
// Header fields begin with @. Body fields are encoded as JSON unless marked otherwise.
const exchangeSource = `
0
GET /books/12 @Accept-Language=en|200 @Content-Language=en;title=The Orchard|The request asks for English. Content-Language confirms which version was returned.
GET /books/12/summary|200 translation=pending|The status confirms the lookup succeeded. The translation itself is still pending.
POST /loans book=12|201 @X-Request-ID=lib-31;loan=31;receipt=pending|Library staff can correlate lib-31 with the print service. The loan already exists.
1
GET /timetable?day=mon|200 seatsAvailable=18|Reading availability does not reserve a seat.
PUT /deliveries/14/day day=Tuesday|200 day=Tuesday;changed=false|The delivery was already scheduled for Tuesday. The same desired state is preserved.
POST /orders @Idempotency-Key=order-71;seats=2|200 order=71;duplicate=true|The service recognized an earlier purchase and returned its existing order number.
2
GET /timetable|200 @Cache-Control=public, max-age=60;@Age=34;next=09:45|The cached copy has about 26 seconds of freshness left under this policy.
GET /logo.svg @If-None-Match="logo7"|304 @ETag="logo7";@Cache-Control=max-age=900|The matching validator lets the browser reuse its saved image. A 304 has no body.
GET /me/results/latest|200 @Cache-Control=no-store;state=ready|The result is ready. The storage instruction applies to HTTP caches.
3
GET /exhibits/Modern%20Art|200 gallery=Modern Art|The encoded space becomes an ordinary space in the selected gallery name.
GET /receipts/32/label|200 encoding=base64;label=UGFpZA==|The text represents the word Paid. Encoding alone gives no privacy.
POST /catalog/names display=Café|409 reason=name_already_used|The catalog recognized another spelling of the same name after normalization.
4
GET /me/invoices|403 reason=billing_role_required|The account is recognized. Billing permission is a separate decision.
POST /payouts/31/confirm currency=INR|403 reason=fresh_verification_required|The requested payment remains on hold pending a stronger identity check.
GET /me/recovery/status|200 oldDevice=retired;ownerNotified=true|This is the recorded result of recovery. No recovery credentials are shown.
5
POST /cart/claim cart=guest-cart|200 cart=member;contextRenewed=true|The cart contents moved into a new context. Session identifiers are omitted.
GET /me/dashboard|403 reason=sign_in_again;expiredBy=idle|The application records inactivity as the reason access ended.
GET /me/devices/laptop|200 access=revoked;activeGrants=0|Revocation has been recorded for this device. Other services may have separate grants.
6
GET /me/identity-summary|200 claims=["sub","aud","exp"]|Only claim names are shown. An ordinary signed token can expose readable values.
GET /ops/identity/key-rollout|200 verification=healthy;keyVersion=4|The rollout report summarizes verification. A token and signing key are unnecessary here.
GET /payroll/summary|403 reason=audience_mismatch|The receiving service declines authority intended for another application.
7
GET /calendar/free-times|200 scope=calendar.read;free=["14:00"]|The calendar returns availability within the read grant.
GET /me|200 provider=campus;identity=verified|The application reports the completed identity check. API permissions are a separate question.
DELETE /me/connections/calendar|200 sync=stopped;grant=revoked|The service reports both an ended grant and a stopped background job.
8
GET /books?author=O%27Neil|500 reference=book-42;message=Report unavailable|The bookstore returns a support reference instead of a database diagnostic. A server error alone cannot identify SQL injection.
GET /courses?term=autumn|200 courses=["Botany","Design"];audience=public|This is the intended public result. The database report and access policy establish which records contributed to it.
GET /availability?show=41|200 available=true|The answer discloses one booking fact. The response cannot establish which database conditions produced it.
GET /invoices/44/receipt|200 @X-Request-ID=receipt-44;state=ready|The receipt looks ordinary. Correlated performance records can distinguish database work from network delay.
GET /reports/12/status|200 @X-Request-ID=report-12;state=complete|The reply only confirms completion. Outbound service activity belongs in the associated database and network audit records.
GET /authors?name=O%27Neil|200 name=O'Neil;books=3|The apostrophe survives as part of the name. A successful lookup alone cannot prove that the application bound the value safely.
POST /monthly-reports month=2026-11;author=O'Neil|202 @Location=/jobs/72;job=72;state=queued|The service accepted the name. Job 72 uses it later, so its completion and handling of saved data require a separate record.
GET /reports/quarterly?year=2026|200 @X-Request-ID=quarter-6;rows=84|The reply describes returned rows. The database audit for quarter-6 is where an operator would account for writes.
GET /products?sort=price|200 sort=price;firstPrice=249|The API accepts a product term. The application maps it to a predefined ordering expression internally.
9
GET /customers?status=active|200 status=active;matches=17|The filter has one allowed business value. Database operators stay inside the application.
POST /dashboards/totals region=west|200 region=west;total=1500|The region identifies a reporting group. The calculation is owned by the reporting service.
POST /directory/search department=null|422 field=department;expected=string|A missing department cannot silently widen the result set.
10
POST /thumbnails photo=84;title=Lake & Hill|202 photo=84;state=queued|The photo title travels as text. The worker’s implementation determines how processing occurs.
POST /conversions document=18;format=pdf|202 format=pdf;job=34|The client selects a supported format. Program settings remain under service control.
POST /gift-cards/preview greeting=Happy Friday|200 text=Happy Friday|The renderer returns the literal greeting in the preview.
11
POST /publications @Content-Type=application/xml;!<title>Art &amp; Design</title>|201 @Location=/publications/21;id=21|The XML serializer represents the ampersand as a character entity within one title element.
GET /imports/payroll/17|200 state=rejected;reason=external_reference|This is a completed import decision. No referenced file is returned.
GET /imports/catalog/22|200 state=stopped;reason=expansion_limit|The parser stopped on expanded size, which can differ from upload size.
12
POST /refunds/44/approve amount=9000|403 roleRequired=manager|The approval depends on a job permission.
GET /clinic/rounds|403 reason=outside_shift|The clinician’s role remains valid, but the shift requirement is unsatisfied.
GET /projects/15/documents|403 reason=membership_ended|The current project relationship determines access.
13
GET /me/transcript|200 student=self;semester=4|The service returns only the current student’s record.
GET /billing/invoices/17|200 workspace=orchard;invoice=17|The invoice number is meaningful within a verified workspace.
GET /exports/61|403 reason=access_ended|The report inherits the current permissions of its source project.
14
POST /refunds/71/approval decision=approve|403 reason=supervisor_required|The entire approval operation is restricted to supervisors.
GET /directory/42|200 displayName=Ari;title=Editor|This public directory projection omits compensation details.
PATCH /me/contact city=Pune|200 updated=["city"];tier=standard|The service lists the changed fields separately from the unchanged account tier.
15
POST /orders/41/shipment carrier=local|409 state=payment_pending|The current order state prevents shipment.
POST /reservations show=8;quantity=1|409 remaining=0;reserved=false|The last seat was already committed when the reservation was processed.
POST /refund-events event=credit-45|200 event=credit-45;applied=false;reason=already_recorded|A repeated notification was acknowledged without creating another credit.
16
GET /search?q=Art%20%26%20Design|200 @Content-Type=text/html;!<h1>Art &amp; Design</h1>|The HTML represents an ampersand as text. The heading displays the original search phrase.
GET /projects/52/title|200 title=Design & Research;saved=true|The service returned a title stored earlier. Each page that displays it still needs a safe rendering context.
GET /dashboard/cards/52|200 title=Design & Research;format=text|JSON carries ordinary text. Only the browser component can show how it placed the title in the document.
17
GET /weather @Origin=https://school.example|200 @Access-Control-Allow-Origin=*;temperatureC=24|The public feed can be read across origins without credentials.
GET /me/timetable @Origin=https://campus.example|200 @Access-Control-Allow-Origin=https://campus.example;@Access-Control-Allow-Credentials=true;@Vary=Origin;classes=3|The named origin may read the credentialed response. Student authorization is enforced separately.
OPTIONS /calendar @Origin=https://campus.example;@Access-Control-Request-Method=PUT|204 @Access-Control-Allow-Origin=https://campus.example;@Access-Control-Allow-Methods=GET, PUT;@Vary=Origin|The browser received method permission. No calendar entry has been changed.
18
POST /me/address city=Kochi|403 reason=form_expired;changed=false|The form could no longer establish intent, so the address remained unchanged.
GET /login/result|409 state=restart_sign_in|The service cannot tie the result to the pending sign-in and requests a fresh start.
GET /settings/overview|200 view=read_only;changes=0|Opening the settings view retrieves information. Updating it requires an independent confirmation.
19
GET /consent|200 @Content-Security-Policy=frame-ancestors 'none';@Content-Type=text/html;!<title>Consent</title>|The page’s policy prohibits embedding in another frame.
GET /quotes/widget|200 @Content-Security-Policy=frame-ancestors https://partner.example;@Content-Type=text/html;!<p>Quote 410</p>|The widget permits one named ancestor. Other pages have their own policies.
20
POST /previews article=83|200 source=approved_feed;headline=City garden opens|The response exposes a selected headline from a known feed. The source policy belongs to the server.
POST /notifications channel=team_news|202 job=62;state=queued|The acknowledgement contains no delivery result. The worker audit records where the notification went.
GET /imports/partner/34|200 state=paused;reason=partner_retired|The scheduled job rechecked its destination before processing.
21
GET /uploads/45/review|200 declared=image/jpeg;detected=application/pdf;decision=rejected|The review record compares the supplied type with the decoder’s result.
GET /previews/84/status|200 state=stopped;reason=pixel_limit|Processing ended because of decoded dimensions, even though the upload completed.
GET /attachments/27|200 @Content-Type=text/plain;@Content-Disposition=attachment, filename="notes.txt";!Meeting notes|The explicit media type and attachment disposition guide browser handling.
22
GET /imports/18/extraction|200 decision=rejected;reason=outside_storage_root|The extraction report records a blocked write beyond the assigned area.
GET /catalog/archives/14|403 reason=linked_target_disallowed|Storage policy refused the linked target before returning file data.
GET /invoices/72/download|403 reason=access_denied|An authorization decision prevented delivery. The reply reveals no storage location.
23
POST /preferences/import theme=night|200 applied=["theme"]|The import reconstructs a permitted preference from plain data.
POST /cart/restore cart=64|200 discount=0;pricing=recalculated|The restored order used current eligibility instead of a saved discount.
POST /expenses/74/submit revision=3|409 approvedRevision=2;state=approval_required|The earlier approval applies only to revision two.
24
POST /checkout item=42;currency=|422 field=currency;reason=required|The contract requires an explicit currency.
GET /products/43|200 name=Notebook;price=40|The public representation omits internal reviewer comments.
GET /integrations/exports/v1|410 replacement=/integrations/exports/v2|The service identifies the retired interface and its successor.
25
POST /graphql query=query ProjectTasks { project(id: 4) { tasks { id } } }|200 data={"project":{"tasks":[{"id":52}]}}|The operation returns tasks within the requested project’s permitted scope.
POST /graphql query=query SpeakerCard { speaker(id: 5) { name } }|200 data={"speaker":{"name":"Sam"}}|The public projection contains only the authorized display name.
POST /graphql query=query EventSummary { count(month: 6) }|200 data={"count":231};extensions={"cost":3}|The service returns an aggregate and the operation’s measured cost.
26
GET /chat/connection-status|200 originApproved=true;identity=verified|This HTTP status report summarizes the opening decision. Live WebSocket messages use frames.
GET /chat/subscriptions|200 channels=["customer-help"]|Only the approved customer channel appears in this subscription summary.
GET /live/connections/16|200 state=closed;reason=membership_revoked|The service closed the existing connection after permissions changed.
27
GET /deliveries/441/audit|200 signature=invalid;orderChanged=false|The receiver recorded failed verification before any order update.
POST /payment-notices reference=order-92;currency=USD|422 reason=currency_mismatch|The business record requires a different currency, even for an authenticated notification.
POST /shipment-notices event=ship-22;state=pending|200 applied=false;reason=older_event|The service acknowledged delivery without reversing newer shipment state.
28
GET /ops/kiosk/compatibility|200 negotiation=failed;reason=legacy_protocol|This monitoring response describes another connection. The failed TLS connection never reached HTTP.
GET /ops/certificates/invoices|200 nameMatches=false;service=invoice|The monitoring API reports the identity failure. No invoice response came from that connection.
GET /ops/transport/billing|200 publicHop=tls;internalHop=cleartext|The report distinguishes the two network hops. The browser’s HTTPS indicator covers only its own connection.
29
GET /ops/certificates/booking|200 requested=booking.example;identityMatch=false|The service name is outside the certificate’s covered identities.
GET /ops/trust/browser|200 chain=incomplete;missing=intermediate|A separate monitoring endpoint reports why some devices could not establish trust.
GET /ops/renewals/kiosk|200 validity=not_yet_valid;clockChecked=true|The certificate’s start date is later than the recorded check time.
30
GET /releases/44/checksum|200 algorithm=SHA-256;matchesManifest=false|A trusted release comparison reports that the downloaded bytes differ.
GET /referrals/92/status|200 integrity=failed;released=false|An authenticated decryption failure prevented the referral from being displayed.
GET /updates/18/verification|200 signature=valid;publisher=approved|The updater verified the signature against an approved publisher identity.
31
GET /ops/incidents/12/remediation|200 exposedCredential=revoked;report=redacted|The record documents containment without displaying the affected credential.
GET /ops/workloads/resizer|200 access=["images.read","thumbnails.write"]|The workload’s declared permissions are limited to image operations.
GET /ops/keys/archive/migration|200 remainingFiles=41;retirement=paused|The retirement decision accounts for older encrypted files still awaiting migration.
32
GET /analytics/dashboard|200 @Content-Security-Policy-Report-Only=script-src 'self';@Content-Type=text/html;!<title>Analytics</title>|Report-only records policy violations while allowing this policy’s flagged activity.
GET /dashboard/charts|200 @Content-Security-Policy=script-src 'self';@Content-Type=text/html;!<title>Charts</title>|The browser enforces this restriction on script sources when applied to the page.
GET /help|200 @Content-Security-Policy=script-src 'sha256-QMjmXkwumYKaoHsmjmFZWi6pmCqxuHgAlU8DhSlMpHE=';@Content-Type=text/html;!<title>Help</title>|The policy identifies permitted script content by its SHA-256 digest.
33
GET /home|200 @Strict-Transport-Security=max-age=31536000;@Content-Type=text/html;!<title>Home</title>|Received over trusted HTTPS, the policy tells the browser to remember secure transport for a year.
GET /styles/site.css|200 @Content-Type=text/css;@X-Content-Type-Options=nosniff;!body { color: navy }|The stylesheet has an explicit CSS media type and the browser is told to avoid guessing.
GET /help/articles|200 @Content-Security-Policy=default-src 'self';@X-XSS-Protection=0;@Content-Type=text/html;!<title>Help</title>|The legacy filter is disabled. Current policy and safe rendering carry the protection.
34
GET /appointments|200 @Referrer-Policy=no-referrer;@Content-Type=text/html;!<title>Appointments</title>|Following a link from this document should omit the referring URL.
GET /maps/office|200 @Permissions-Policy=geolocation=(self), camera=();@Content-Type=text/html;!<title>Map</title>|The document permits location for itself and denies camera access.
35
GET /finance|200 @Cross-Origin-Opener-Policy=same-origin;@Content-Type=text/html;!<title>Finance</title>|This response asks for opener isolation from incompatible browsing contexts.
GET /charts|200 @Cross-Origin-Embedder-Policy=require-corp;@Content-Type=text/html;!<title>Charts</title>|The embedding page requires eligible cross-origin resources to opt in.
GET /charts/private.svg|200 @Cross-Origin-Resource-Policy=same-origin;@Content-Type=image/svg+xml;!<svg xmlns="http://www.w3.org/2000/svg"/>|The resource itself limits cross-origin use in no-cors contexts.
36
POST /checkout/quote item=22;units=1|200 total=440;promotion=expired|The quote reflects the service’s current promotion rules.
GET /jobs/exports/81|200 state=cancelled;reason=owner_inactive|The worker checked the owner again before creating the export.
POST /support/routing category=delivery;language=en|200 queue=shipping|The partner receives two routing fields, keeping customer details out of the exchange.
37
GET /inventory/components/viewer|200 support=ended;owner=documents|The inventory identifies who is responsible for replacing the component.
GET /builds/46/provenance|200 dependencyLock=verified;revision=46|The provenance record links the build to a fixed input set.
GET /releases/46/mirrors|200 mirror=east;digestMatch=false;published=false|A failed comparison keeps this copy out of distribution.
38
GET /payments/83/status|503 reference=pay-73;message=Try again later|The reference connects the customer report to restricted diagnostics.
GET /documents/41|503 @Retry-After=30;reason=policy_unavailable|A missing policy decision leaves the document unavailable during recovery.
GET /refunds/88|200 balance=updated;ledger=pending;reconcile=true|A successful status lookup exposes an incomplete refund workflow.
39
GET /audit/role-changes/24|200 decision=deny;committed=false|The event records both the permission decision and whether a change occurred.
POST /diagnostics/events field=address;reason=too_long|202 recorded=validation_error|The event names the field without including the personal address.
GET /alerts/archive/14|200 job=nightly;volume=expected;priority=low|The alert includes scheduling context and a comparison with expected volume.
40
GET /reviews/retail/scope|200 included=["storefront"];paymentProvider=separate|The approved record separates storefront ownership from the payment provider’s responsibilities.
GET /reviews/retail/evidence-policy|200 mode=redacted;retainDays=14|The evidence policy defines both permitted content and its lifetime.
41
GET /architecture/payroll/design|200 identityProvider=central;owner=identity|This is the intended dependency recorded by the architecture team.
GET /operations/payroll/dependencies|200 legacySync=active;owner=pending|The operational record documents an active dependency awaiting ownership.
42
POST /transfers amount=200;currency=INR|202 transfer=79;state=pending|The gateway accepted work. The transfer outcome is still pending.
GET /transfers/79/ledger|200 transfer=79;debit=committed|The ledger entry provides the durable outcome for the same transfer.
43
GET /assurance/access-control|200 category=access_control;requirementsLinked=0|A broad category label lacks the evidence behind specific permissions.
GET /assurance/payroll/coverage|200 web=verified;reporting=unknown|The response keeps missing evidence distinct from a confirmed failure.
44
GET /findings/51/observations|200 field=phone;outsidePolicy=true|Only the field category is necessary to describe the exposure.
GET /findings/51/impact|200 internalRecipients=1;externalSharing=unknown|The confirmed distribution and unresolved exposure remain separate facts.
GET /findings/51/acceptance|200 allowedFields=["ticketId","status"]|The agreed result specifies which columns can appear after the repair.
45
GET /advisories/81/severity|200 standard=CVSS;version=4.0;baseScore=7.3|The example is a technical base score with a named scoring version.
GET /risks/benefits/81|200 dataClass=private;impact=high|The local business impact incorporates what this deployment handles.
GET /remediation/81/priority|200 priority=urgent;reason=enrollment_window|A time-sensitive business event affects the order of work.
46
PATCH /operations/exports state=paused|200 state=paused;reviewDue=2026-12-18|The temporary pause has a review date.
GET /releases/export-policy|200 policy=role_projection;appliesTo=["web","worker"]|The repair covers both entry points using the same export builder.
GET /builds/52/checks/export|200 fixture=support;unexpectedFields=0|The release record shows the expected field set still holds for that role.
47
GET /rollouts/billing|200 updatedRegions=2;pendingRegions=1|One region still needs the release despite the completed code change.
GET /remediation/billing/evidence|200 regions=3;reconciled=3;status=verified|The closure record ties all three regions to completed reconciliation.
GET /risks/legacy/exception|200 decision=accepted;owner=operations;expires=2027-01-15|The time-limited decision documents outstanding risk.
48
GET /ops/gateway/events/17|200 framing=inconsistent;connection=closed|This gateway report records the disagreement and containment without reproducing ambiguous traffic.
GET /ops/protocol-bridge/summary|200 translationErrors=4;release=18|The summary links conversion failures to a release. It cannot establish that customer data crossed requests.
GET /ops/transactions/41/correlation|200 responseMatched=false;review=open|The missing match explains the review. A separate record is needed to identify its cause.
49
GET /me/notification-settings|200 publicOrigin=https://portal.example|The application’s published origin comes from approved tenant configuration.
GET /ops/edge/audit/7|200 source=gateway;clientAttribution=unknown|Only the gateway is known here. An end-user address cannot be inferred from this entry.
GET /workspace/current|200 tenant=garden;membership=verified|The service resolved a workspace and verified membership separately.
50
GET /home?region=south|200 @Cache-Control=public, max-age=60;region=south;notice=Normal service|The selected region is part of the URL the shared cache uses for this public notice.
GET /me/account|200 @Cache-Control=private, no-store;view=account|The personal response carries an explicit instruction against storage.
GET /me/reports/18|403 @Cache-Control=no-store;reason=membership_changed|Current permissions override access to an older report copy.
51
POST /document-labels label=March statement|201 label=March statement;status=approved|The service stores a single display value for use in the eventual download label.
GET /ops/http-boundaries/84|200 requests=1;responses=2;connection=retired|This audit summary flags inconsistent message counts. The underlying traffic is omitted.
52
GET /chat/preview/23|200 text=Lunch & learn;display=plain|The client receives plain text. Safe rendering depends on the DOM operation chosen by the component.
GET /me/theme|200 theme=midnight|The preference names a theme from the application’s catalog.
GET /ops/rendering/policies|200 approved=["articleSanitizer"];unreviewed=0|The policy inventory identifies who can produce approved markup. Its quality depends on the conversion rules.
53
POST /layouts/import columns=3;theme=night|200 updated=["columns","theme"];scope=current_user|The import affects only the selected user’s approved preferences.
GET /ops/workers/12/configuration|200 defaults=unchanged;requestState=isolated|The worker report distinguishes shared defaults from individual job state.
54
GET /checkout/widget-config|200 allowedOrigin=https://pay.example;event=payment_ready|The receiver expects one origin and one event type. Actual window messages stay inside the browser.
GET /me/drafts/preferences|200 localRetention=off;clearOnLogout=true|The response describes the intended policy. Browser storage cleanup happens locally.
GET /checkout/41/shipping|200 selected=standard;revision=4|The service’s current revision can replace a stale tab preference.
55
GET /help/return?destination=account|303 @Location=/me/overview|An approved destination name resolves to a fixed local route.
GET /payroll/home|200 @Cross-Origin-Opener-Policy=same-origin;@Content-Type=text/html;!<title>Payroll</title>|The opener policy helps isolate payroll from unrelated windows.
56
GET /identity/federation/tenant-a|200 provider=campus;issuerApproved=true|The service records which identity provider is approved for this tenant.
GET /identity/audit/62|200 assertionVerified=true;usedVerifiedClaims=true|This fictional identity audit records both verification and the claims selected for use.
GET /identity/sign-in/outcome|403 reason=recipient_mismatch|The relying service declined an assertion issued for another recipient.
57
GET /me/password-health|200 updateRecommended=true;reason=exposure_notice|The account owner receives a protective recommendation without disclosing any password.
GET /ops/identity/incident-14|200 affectedDepartments=4;status=under_review|The aggregate report establishes breadth. The cause still requires corroboration.
GET /me/security/prompt-history|200 unsolicitedReports=3;status=reviewing|These are user-reported unwanted prompts. The count does not establish account compromise.
58
POST /recovery/requests contact=reader@example.com|202 message=If eligible, you will receive instructions|The public message gives no indication of whether an account exists.
GET /me/recovery/contact-status|200 newContact=pending;activeContact=unchanged|A pending contact has no recovery authority.
59
GET /me/sign-in-review|200 guestContext=retired;memberContext=new|The application audit records a context transition. No session material is displayed.
GET /me/security/incident/41|200 device=laptop;access=revoked;ownerNotified=true|The record documents containment after a device report without claiming how control was lost.
GET /me/approvals/71/history|200 accepted=1;duplicatesIgnored=1|The one-time approval produced a single accepted action.
60
GET /directory?department=Music|200 department=Music;people=14|The directory lookup treats Music as one department name.
POST /directory/units name=Sales, East|201 name=Sales, East;parent=Regional|The comma remains part of a single department label.
GET /school/reports?class=7B|200 class=7B;records=29|The report contains only the selected class. XML node selection happens inside the service.
61
POST /exports/receipts format=xlsx|202 job=17;notesColumn=text|The job specifies a text column so customer notes retain their literal meaning.
GET /exports/companies.csv|200 @Content-Type=text/csv;!"Sales, East",Pune|The quoted comma stays inside the company field. Pune occupies the next column.
62
POST /cards/preview message=See you soon|200 preview=See you soon;template=standard|The message fills a fixed greeting template.
GET /newsletters/31/render|200 source=saved_campaign;template=weekly;status=ready|The later rendering job used an approved template for the saved content.
GET /receipts/8/view-model|200 item=Notebook;total=70|The receipt model includes only the data needed to print the sale.
63
GET /ops/classifier/jobs/22|200 state=cancelled;reason=runtime_limit|The cancellation records a time budget. Complexity requires separate engineering analysis.
GET /ops/importer/metrics|200 typicalMs=12;largeFieldMs=190|Larger records took more processing time. These two measurements alone cannot determine a growth rate.
64
GET /shop/footer?region=west|200 template=regional_footer;language=en|The region maps to a named template from the deployed set.
GET /branding/17|200 theme=alpine;templateSource=local|A supplier’s theme choice selects locally reviewed content.
65
GET /receipts/39|500 message=Receipt unavailable;reference=R39|The public message contains a reference for support and omits internal diagnostics.
GET /management/reports|403 reason=staff_only|The internal dashboard is restricted by an explicit access policy.
GET /events/74|200 venue=Town Hall;start=17:00|The public event representation excludes organizer contact details.
66
GET /ops/storage/campaigns/policy|200 access=private;publicRead=false|This policy summary describes the container’s default audience.
POST /me/invoices/22/share durationMinutes=10|201 operation=read;expiresInSeconds=600;document=22|The sharing receipt specifies a document, permitted action and expiration. The link itself is omitted.
GET /me/shares/44/status|200 state=expired;previousDownloads=1|The grant ended, but the earlier download cannot be recalled by expiry.
67
GET /ops/domains/campaign/lifecycle|200 hosting=retired;dns=pending_removal|The two retirement steps are out of sync. This record does not establish a change of control.
GET /ops/domains/events/review|200 ownership=disputed;publication=suspended|The incident record distinguishes an ownership dispute from a simple missing page.
68
POST /reports/statistics range=annual|202 job=91;source=monthly_aggregates|The service uses previously computed results to limit processing.
POST /orders/quotes supplier=regional|503 @Retry-After=60;reason=capacity_limit|The service protects its worker pool and specifies a suggested retry delay.
GET /ops/messaging/budget|200 allowanceUsedPercent=95;bulkDelivery=paused|The service paused optional delivery while funds remain for essential messages.
69
POST /appointments/holds slot=12|201 hold=32;expiresInSeconds=300|The hold has an explicit end time so unused capacity can return to the pool.
GET /me/rewards/orders/24|200 purchase=refunded;credit=reversed|Reward eligibility follows the final purchase outcome.
GET /notifications/orders/17/summary|200 changes=6;messagesSent=1|Related changes were grouped into a single customer notification.
70
GET /ops/scripts/marketing/review|200 owner=marketing;dataAccess=restricted|The script review records which team owns data access decisions.
GET /ops/assets/chart/verification|200 digestMatch=false;browserLoad=blocked|This integrity report describes a browser decision. The asset server could still have returned 200.
GET /ops/scripts/analytics/dependencies|200 direct=1;indirect=2;review=pending|The dependency record distinguishes the original resource from two additional loads.
71
GET /widgets/public-calendar|200 source=shared_schedule;events=4|This public representation is independent of account state. One response cannot demonstrate timing behavior.
GET /badges/member.svg|200 @Cross-Origin-Resource-Policy=same-origin;@Content-Type=image/svg+xml;!<svg xmlns="http://www.w3.org/2000/svg"/>|The browser receives a policy limiting external reuse. Its local load events are outside this HTTP exchange.
72
GET /assurance/migration/plan|200 owner=payroll;objective=export_privacy|The review plan identifies the accountable service and intended outcome.
GET /assurance/migration/report|200 webRoleChecks=documented;scheduledExports=unknown|Unknown records an evidence gap while the web control has support.
GET /assurance/migration/closure|200 policyVersion=5;coverage=["web","worker"]|The closure record identifies the released rule and its coverage.
73
GET /controls/application-logging|200 framework=ASVS;owner=platform;status=assigned|A requirement is linked to its responsible team.
GET /governance/review-42|200 reportingContact=service_owner;handling=restricted|The record defines the reporting audience and handling agreement.
GET /assurance/business-units|200 framework=NIST CSF 2.0;unitsCovered=4|The program reports which reference it selected for comparable business-unit records.
74
GET /plans|200 @ETag="plans-6";plans=["standard","plus"]|The current catalog has a version. A previously loaded page may still show old choices.
POST /subscriptions plan=starter|409 reason=plan_retired;alternative=standard|The service recognizes an obsolete selection and offers a current alternative.
POST /tickets/reservations number=16|409 seat=16;state=already_reserved|The service reports a conflict at commit time. The database constraint is internal.
75
GET /reviews/36|200 @Content-Type=text/html;!<p>Art &amp; Science</p>|The page displays the ampersand as ordinary review text.
GET /themes/accessible.css|200 @Content-Type=text/css;!.fee { font-weight: bold }|This stylesheet makes a fee visible. Visual presentation is a client-side outcome.
GET /translations/checkout|200 payLabel=Confirm payment|The client receives label data for a predefined button action.
76
POST /documents @Accept=application/json;title=Summary|201 @Location=/documents/65;document=65|Accept describes the desired reply. The request Content-Type describes the submitted document metadata.
GET /help/delivery @Referer=https://shop.example/|200 article=Delivery information|Only an origin appears as referral context. It cannot establish an authenticated identity.
GET /ops/gateway/decision-91|200 authorization=present;audience=invalid;decision=deny|An audit summary confirms that an authorization field existed without revealing its contents.
77
GET /expenses/41/receipt.txt|200 @Content-Type=text/plain;@Content-Disposition=attachment, filename="expense.txt";!Expense 41 paid|The media type identifies text while the disposition suggests a download.
GET /brochure @Accept-Language=fr|200 @Cache-Control=public, max-age=300;@Vary=Accept-Language;@Content-Language=fr;title=Bienvenue|Vary tells the cache that language preferences affect which representation it can reuse.
POST /invoices order=63|201 @Location=/invoices/99;id=99|The new resource has an explicit location on the current service.
78
GET /me/privacy/cookie-policy|200 scope=host_only;sharedWithSubdomains=false|This policy summary describes where the browser may send the cookie. Cookie values are omitted.
GET /ops/sites/portal-isolation|200 sharedOrigin=true;separatePaths=true|Separate paths still share one origin in this deployment.
GET /me/privacy/session-policy|200 secure=true;httpOnly=true;sameSite=Lax|The policy separates encrypted transport, script visibility and site context.
79
POST /cart/items item=17;quantity=five|422 field=quantity;expected=integer|The quantity fails a type rule before any order is placed.
POST /bookings arrival=2027-01-20;departure=2027-01-18|422 reason=departure_before_arrival|The dates are formatted correctly, but their relationship is invalid.
POST /delivery/selection address=31|403 reason=address_unavailable|The service requires an authorized address as well as a well-formed selection.
80
GET /article/9|200 @Content-Type=text/html;!<p>A &amp; B</p>|The encoded ampersand in source becomes a single visible character.
GET /profile/52/bio|200 display=plain_text;bio=Community organizer|The intended presentation is plain text. The final renderer must honor that choice.
GET /articles/9/preview|200 representation=plain;text=A & B|The API sends ordinary text. The final HTML renderer can encode once for its own context.
81
GET /archives/64/integrity|200 legacyDigest=MD5;approval=insufficient|The old checksum is recorded but cannot authorize publication.
GET /releases/65/integrity|200 algorithm=SHA-256;manifest=signed;digest=match|The comparison relies on a signed manifest as the trusted reference.
GET /ops/identity/storage-policy|200 passwordVerifier=Argon2id;uniqueSalts=true|A policy report can describe storage choices without containing passwords or verifiers.
GET /ops/shipping/retention|200 encryption=authenticated;retainDays=30|The address must remain recoverable during delivery. The response also records its retention limit.
82
GET /ops/login/compatibility|200 client=kiosk;tls=unsupported|An independent service reports that the kiosk never reached the sign-in form.
GET /ops/login/certificate|200 service=login.example;identityMatch=false|The identity check failed before the affected login connection could exchange HTTP.
GET /sign-in|200 @Content-Security-Policy=default-src 'self';@Strict-Transport-Security=max-age=31536000;@Content-Type=text/html;!<title>Sign in</title>|Document policy and remembered secure transport apply from the start of sign-in.
83
GET /dashboard/reports|401 @WWW-Authenticate=Bearer realm="reports", error="invalid_token";reason=expired|The service requests fresh authorization without exposing token values.
GET /me/connections/renewal-status|200 state=renewed;previousGrant=retired|This owner-facing summary describes the result of rotation.
GET /me/integrations/calendar|200 consent=withdrawn;pendingJobs=0|The response covers both withdrawal of the grant and cancellation of scheduled work.
84
GET /diagnostics/browser/44|200 resource=stylesheet;status=200;rendered=false|A successful transfer and a blocked browser render are compatible outcomes.
GET /support/gateway-record/51|200 upstreamStatus=202;reference=order-42|The intermediary observed acceptance. Final order status needs a business record.
GET /orders/42/history|200 events=["queued","billing_failed"]|The order history explains what followed the gateway acknowledgement.
85
GET /inventory/monthly-report|200 businessOwner=unassigned;state=review_due|The running report still needs an accountable owner.
GET /inventory/products/data|200 class=restricted;steward=procurement|The classification concerns supplier data held behind the public product service.
GET /inventory/accounts/releases|200 activeVersions=[2,3];legacyConsumer=portal|The version record explains why the earlier deployment is still running.
86
GET /publishing/brochure/review|200 metadataRemoved=true;publicCopy=approved|The publisher records a cleanup decision for the downloadable file.
GET /publishing/newsletter/versions|200 current=4;priorDistribution=sent|The corrected version cannot recall previously distributed attachments.
87
GET /inventory/cms/support|200 status=ending;upgradeOwner=web_team|The platform record identifies the maintenance owner.
GET /inventory/cms/survey|200 enabled=false;accessRemoved=true|Disabling the component and retiring its permissions are recorded separately.
GET /releases/portal/configuration|200 environment=production;diagnostics=restricted|The release reports the production setting that protects internal diagnostics.
88
GET /ops/policy/editor/coverage|200 action=edit;policy=editor_required;handlersCovered=2|One authorization policy covers both approved ways the service edits content.
GET /ops/diagnostics/protocol-review|200 tracing=disabled;disclosure=unconfirmed|The configuration and the evidence of past exposure are recorded separately.
89
GET /me/admin-access|200 staff=false;consoleAccess=denied|The account status reports a denied administrative entitlement.
GET /builds/store/publication|200 publicFiles=42;archivesIncluded=0|The release manifest contains no private backup archives.
GET /ops/publication/events|200 listing=disabled;filePolicy=per_document|Directory visibility and document access are controlled independently.
90
GET /builds/71/packages/internal-ui|200 registry=corporate;resolution=locked|The resolved source agrees with the organization’s approved registry.
GET /components/text-format/review|200 publisher=unverified;decision=hold|An unfamiliar publisher requires review even when the package name looks familiar.
GET /builds/72/attestations|200 revision=release-72;signature=verified|The record links the released bytes to a trusted build statement.
91
GET /ops/identity/thumbnail-worker|200 role=media_worker;resources=["images"]|The workload is limited to media resources.
GET /ops/gateway/partners/4|200 permittedService=billing;scope=statements.read|Route permission allows this service and purpose. It does not identify authorized records.
GET /me/statements/61|403 reason=workspace_mismatch|The application enforces the organization boundary at the individual statement.
92
GET /me/enrollment|200 emailVerified=true;staffApproved=false|Contact verification has completed while staff membership remains unapproved.
GET /invitations/24/status|200 state=expired;accepted=false|The invitation record shows that the enrollment window has closed.
GET /me/security/change-status|200 state=awaiting_verification;changed=false|An active browser session alone was insufficient to complete the change.
93
GET /sign-in/accessibility|200 alternateChallenge=available|The interface offers an alternative challenge without establishing account ownership.
POST /support/sign-in-help channel=email|429 @Retry-After=60;message=Please wait before retrying|The service temporarily limits demand. The response does not identify any account.
POST /payout-details/review change=bank_details|403 reason=stronger_verification_required|The current assurance level cannot authorize this specific change.
94
GET /me/history/latest|200 location=approximate;device=browser|The record explicitly marks the reported location as an estimate.
GET /me/security/devices|200 devices=["home-browser","work-browser"];active=2|Two active devices can be expected for the same account owner.
GET /me/security/sign-out-report|200 web=ended;portal=ended;pending=0|The report describes how far the requested sign-out has propagated.
95
GET /me/verification/status|200 email=verified;recovery=pending|Each purpose has an independent verification result.
GET /me/changes/19/approval|200 action=payout;approval=required|An earlier address approval has no authority over payout settings.
GET /me/enrollment/progress|200 profile=created;authentication=incomplete|The application distinguishes an assigned profile from a completed sign-in.
96
GET /legacy/reports|401 @WWW-Authenticate=Basic realm="Reports";message=Authentication required|The challenge identifies the scheme. No account name or password is shown.
GET /ops/identity/legacy-devices|200 scheme=Digest;policy=retirement_planned|The inventory records an older authentication dependency without exposing challenge material.
GET /calendar/meetings|401 @WWW-Authenticate=Bearer realm="calendar";message=Sign-in required|The service advertises its authentication scheme. The exchange contains no access token.
GET /ops/identity/intranet|200 scheme=NTLM;migration=scheduled|This service inventory distinguishes a legacy dependency from a modern sign-in integration.
97
GET /ops/identity/verifier/4|200 issuer=campus;algorithmPolicy=fixed|The provider’s approved configuration determines which verification policy applies.
GET /identity/decisions/44|200 verification=missing;decision=deny|The audit lookup succeeded. The underlying identity decision was a denial.
GET /ops/identity/key-selection|200 issuer=campus;keyScope=issuer|The report records the trust domain used to select a verification key.
98
GET /signin/return-status|400 reason=redirect_not_approved|The client registration did not authorize the requested return location.
GET /signin/connection-result|409 reason=transaction_mismatch;connected=false|The portal stopped an account connection it could not associate with a pending interaction.
GET /signin/complete|303 @Location=/home;@Referrer-Policy=no-referrer;@Cache-Control=no-store|The return page redirects to a clean destination and limits referral and cache exposure.
99
GET /me/identity/transaction|200 codeStatus=consumed;transaction=matched|The record shows completion of a one-time transaction. The proof itself is omitted.
GET /me/calendar/permissions|200 canList=true;canDelete=false|The access grant distinguishes viewing meetings from deleting them.
GET /ops/identity/browser-client|200 clientType=public;embeddedSecret=false|The web page is registered as a public client. Browser code is visible to the visitor.
100
POST /orders/48/shipping method=standard|200 method=standard;order=48|The same single shipping value is recorded for fulfillment and checkout.
POST /reports/departments departments=["design","sales"]|200 approvedDepartments=2;departmentCount=2|The contract accepts a collection and records authorization for both entries.
PATCH /projects/42 title=December plan|200 project=42;updated=["title"]|The path identifies the project. The body has a separate role describing the change.
101
GET /orders?sort=recent|200 ordering=newest_first;count=6|A public sort choice maps to an approved internal expression.
GET /me/membership|200 tier=standard;effective=2026-12-01|The current service result supersedes an out-of-date local display.
GET /ops/clients/offline-migration|200 legacyStorage=retired;cleanup=complete|The migration report records local cleanup rather than exposing stored drafts.
102
GET /news/19|200 @Content-Type=text/html;!<article>Community update</article>|The published page contains a fixed article component. Include processing is a server-side detail.
POST /expenses/estimate category=travel;days=2|200 rule=travel_daily;allowance=1200|The customer supplies business facts. The service selects the approved calculation rule.
103
GET /support/mail?category=returns|200 folder=returns;messages=12|The category selects a predefined mailbox view.
POST /notifications/dispatch order=61;template=receipt|202 job=74;recipientCount=1|The notification job records the intended envelope recipient count. Delivery is pending.
POST /mail/drafts subject=March receipt|201 draft=18;subject=March receipt|The subject is a single field in a structured message record.
104
GET /uploads/81/processing|200 inputBytes=45000;decision=pixel_limit|The recorded decision concerns the decoded picture’s dimensions.
GET /uploads/84/share|409 state=quarantined;available=false|The file cannot be shared while the release decision is pending.
GET /uploads/91/scan|200 verdict=unknown;reason=timeout;released=false|A successful lookup reports an inconclusive scan. The file stays isolated.
105
GET /photos/61/public-copy|200 gpsRemoved=true;metadata=minimized|The publication receipt identifies the cleaned copy.
GET /albums/52/thumbnail|403 @Cache-Control=no-store;reason=private_album|The thumbnail carries the album’s own access restriction.
GET /deliveries/31/photo-review|200 addressVisible=true;publication=held|The report documents visible content requiring a separate privacy decision.
106
POST /checkout/totals item=22;quantity=2|200 unitPrice=130;total=260;currency=INR|The client supplies quantity. The service returns the current price and calculated total.
GET /me/rewards/welcome|200 eligible=false;reason=already_redeemed|Redemption history determines eligibility after migration.
GET /payments/91/reconciliation|200 order=71;amount=500;currency=INR;matched=true|The reconciliation record ties a payment to a particular purchase and currency.
107
GET /orders/71/payment|200 providerState=pending;fulfilled=false|The status request succeeded while the payment remains pending.
POST /fulfillment/events event=payment-91;order=71|200 duplicate=true;newShipments=0|The handler acknowledges a repeated notification without printing another shipping label.
GET /orders/71/fulfillment-history|200 workers=2;committedShipments=1|Two workers observed the order. Only one shipment took effect.
108
GET /me/onboarding/access|200 role=analyst;extraPrivileges=[]|The initial role contains no inherited managerial privileges.
GET /identity/transfers/33|200 added=["payments"];removed=["buyer"]|The transfer record includes both newly granted and retired duties.
GET /identity/offboarding/42|200 central=disabled;supplierReports=pending|The check shows one dependent workflow still awaiting removal.
109
GET /me/challenges/last|200 state=expired;accepted=false|The verification window closed before completion.
GET /me/verification/summary|200 verifiedFor=email;payoutApproved=false|The recorded proof applies to contact verification only.
GET /approvals/52/receipt|200 acceptedCount=1;state=consumed|Only one acceptance was committed for this approval.
110
GET /me/recovery/channels|200 verifiedChannels=1;pendingChannels=1|A newly entered channel is still awaiting verification.
GET /me/recovery/permissions|200 permitted=["reset_password"];finance=false|The restricted recovery process grants a single defined action.
GET /me/recovery/completion|200 pendingGrants=0;ownerNotified=true|The completion record includes retirement of earlier grants and notification.
111
GET /ops/policies/benefits|200 web=fresh_mfa;portal=fresh_mfa|Equivalent account changes share the same assurance policy.
GET /me/security/device-change|200 verification=pending;replacement=held|The old registration remains in effect while the change awaits proof.
GET /admin/sign-in/outcome|403 reason=additional_assurance_needed|The sign-in succeeded elsewhere, but the receiving application requires stronger assurance.
112
GET /mail/14/authentication|200 spf=pass;aligned=false|The delivery domain passed SPF. The visible author’s domain still lacks SPF alignment.
GET /mail/15/authentication|200 spf=fail;sender=payroll_provider|The receiving service reports that the sending host did not satisfy the domain’s policy.
GET /mail/16/authentication|200 forwarded=true;spf=fail;dkim=pass;dkimAligned=true|The forwarded message retains an aligned signature despite the changed sending host.
113
GET /ops/tls/legacy-reporting|200 legacyDependency=true;replacement=planned|A separate monitoring service records the compatibility issue.
GET /ops/tls/regional-baseline|200 regions=4;compliant=3|One region differs from the approved profile. This is an inventory result.
GET /ops/certificates/renewal|200 issued=true;deployed=2;expected=3|Issuance succeeded but rollout remains incomplete.
114
POST /support/messages text=Shipment 90% complete|201 message=Shipment 90% complete|The percentage sign remains ordinary message content.
GET /builds/63/localization|200 locale=fr;expectedFields=1;actualFields=2;result=hold|The build report identifies a mismatch between formatting arguments and the translated message.
115
GET /help/cancellation-old|301 @Location=/help/cancel|The retired address sends readers to a maintained local replacement.
GET /ops/links/partner-review|200 ownership=changed;link=removed|The ownership record explains why a previously approved link was withdrawn.
116
GET /contracts/shipping/description|200 @Content-Type=application/xml;!<definitions xmlns="http://schemas.xmlsoap.org/wsdl/" name="Shipping"><portType name="Tracking"><operation name="TrackParcel"/></portType></definitions>|This simplified WSDL excerpt names the public service operation. It does not grant access to orders.
GET /contracts/shipping/schema|200 @Content-Type=application/xml;!<schema xmlns="http://www.w3.org/2001/XMLSchema"><element name="parcelId" type="string"/><element name="status" type="string"/></schema>|Only public shipping fields appear in the partner model.
POST /shipping/lookup @Content-Type=application/xml;!<Lookup><parcel>54</parcel></Lookup>|403 @Content-Type=application/xml;!<Error>Outside organization</Error>|A valid record identifier still needs a matching organization.
117
GET /soap/audit/71|200 signedElement=order-31;processedElement=order-31|The service records that the same element was verified and used.
GET /soap/audit/72|200 signature=valid;operationApproved=false|The signature check passed while the signer’s business permission did not.
GET /soap/audit/73|200 duplicate=true;releasesCreated=0|The receiver recorded the previously completed message and avoided another release.
118
GET /soap/audit/74|200 actionMatchesBody=false;processed=false|The gateway stopped processing when operation names disagreed.
GET /soap/imports/55|200 state=stopped;reason=depth_limit|The XML processing budget ended the job independently of network delivery.
119
GET /claims/64/attachments|200 references=2;uniqueContentIds=1;accepted=false|The attachment references cannot be resolved unambiguously.
GET /referrals/51/integrity|200 envelope=verified;image=pending;released=false|The signed envelope and image have separate integrity outcomes.
GET /claims/67/import|200 parts=42;result=aggregate_limit|The service applied a budget to the entire message.
`.trim()

// Routine first, then alert. IDs correspond to the teaching events in detections.js.
const signalExchangeSource = `
0
GET /books?page=1|200 @X-Request-ID=A7;items=12|Request A7 reached the books service and returned a page of results.
GET /books?page=1|503 @X-Request-ID=A7;message=Temporarily unavailable|A7 reached the application. The timeout in its service record explains the unavailable response.
1
GET /me/summary|200 @X-Request-ID=K4;owner=A2|Owner A2 matches the effective account in the sign-in log.
GET /me/summary|200 @X-Request-ID=K4;owner=B9|The 200 looks ordinary. K4 links owner B9 to a request made for A2 without delegation.
2
GET /catalog/search?q=books|200 @X-Request-ID=C2;matches=12|The twelve matches agree with the authorized catalog read.
GET /catalog/search?q=books|403 @X-Request-ID=C2;message=Search unavailable|The database event for C2 reports a denied operation and zero rows. The response alone cannot identify its cause.
3
GET /audit/operations/P6|200 mode=read_only;profileChanged=false|The recorded outcome agrees with the denied change.
GET /audit/operations/P6|200 mode=read_only;profileChanged=true|This audit reply shows a change despite the denial recorded for P6.
4
GET /ops/browser/views/V3|200 build=52;script=approved;outcome=loaded|The approved dependency loaded under the enforced browser policy.
GET /ops/browser/views/V3|200 build=52;script=unlisted;outcome=blocked|The report was delivered successfully. The browser blocked the unlisted script.
5
GET /uploads/F8/status|200 verdict=clear;visible=true|The publication decision follows a completed review.
GET /uploads/F8/status|200 verdict=pending;visible=true|Version F8 is visible while its verdict is pending. The status code only describes this lookup.
6
GET /public/people/44|200 @X-Request-ID=R4;name=Lee|The public response contains only an allowed display field.
GET /public/people/44|200 @X-Request-ID=R4;name=Lee;privateNote=REDACTED|R4 contains an extra private field. Its value is masked in this illustration.
7
GET /monitoring/batches/T9|200 tested=["A","B","C"];missing=0|All three distinct service names received a check.
GET /monitoring/batches/T9|200 tested=["A","A","A"];missing=2|Three completed checks covered only one name. The missing count explains the gap.
8
GET /pages/group-B|200 @Content-Security-Policy=script-src 'self';@Content-Type=text/html;!<title>Group B</title>|The enforcing header is consistent with the blocked event under S4.
GET /pages/group-B|200 @Content-Security-Policy-Report-Only=script-src 'self';@Content-Type=text/html;!<title>Group B</title>|The report-only header explains why the browser reported the event without blocking it.
9
GET /ops/connections/L6|200 pendingReplies=0;reusable=true|The previous operation left no pending reply.
GET /ops/connections/L6|200 pendingReplies=1;reusable=true|The report says a reply is outstanding despite the connection being marked ready for reuse.
10
GET /ops/exports/windows/H3|200 jobs=42;auditEvents=42|The totals match. The operation IDs still matter for one-to-one attribution.
GET /ops/exports/windows/H3|200 jobs=42;auditEvents=0|The required audit stream has no entries for the 42 recorded jobs.
11
GET /ops/recovery/runs/R9|200 online=true;gapMinutes=4;limitMinutes=15|The recorded gap falls inside the agreed recovery objective.
GET /ops/recovery/runs/R9|200 online=true;gapMinutes=50;limitMinutes=15|The service is online but the data gap exceeds the allowed 15 minutes.
12
GET /ops/cache/decisions/E2|200 classification=private;sharedWrite=false|The cache report agrees with the rule against shared storage.
GET /ops/cache/decisions/E2|200 classification=private;sharedWrite=true|The cache wrote the private representation to shared storage. The original HTML is omitted.
13
GET /ops/rendering/views/V8|200 component=summary;result=rendered|The summary component rendered under the active policy.
GET /ops/rendering/views/V8|200 component=summary;result=type_error|The reporting endpoint succeeded. The browser rejected a value during local rendering.
14
GET /audit/cases/C9/attachments|200 reader=team_A;delegated=false|The reader belongs to the assigned team.
GET /audit/cases/C9/attachments|200 reader=team_B;delegated=false|The record shows a different team and no documented delegation. Attachment contents are omitted.
15
GET /ops/rules/windows/W5|200 version=12;p99Ms=18;backlog=3|The previous release completed most work with little queued demand.
GET /ops/rules/windows/W5|200 version=13;p99Ms=820;backlog=460|With the same request count, tail latency and the backlog rose together after the change.
16
GET /ops/storage/S2/revisions/8|200 classification=private;publicRead=false|The storage rule matches the private classification.
GET /ops/storage/S2/revisions/8|200 classification=private;publicRead=true|Revision eight permits public reads despite the private classification.
17
GET /purchases/intents/I5|200 attempts=2;purchases=1|The second delivery led to no additional purchase.
GET /purchases/intents/I5|200 attempts=2;purchases=2|Both attempts produced purchases against the same business intent.
18
GET /continuity/incidents/J8|200 primary=offline;alternate=ready|An independent recovery channel remains available.
GET /continuity/incidents/J8|200 primary=offline;alternate=unavailable|Both channels failed during J8. The dependency record helps explain why.
19
GET /privacy/journeys/D6|200 boundary=cross_origin;referrerDetail=origin|The observed level of detail agrees with the origin-only policy.
GET /privacy/journeys/D6|200 boundary=cross_origin;referrerDetail=path_and_query|The monitoring summary reports extra detail without repeating any private URL.
20
GET /ops/privacy/events/Z4|200 sensitiveFields=1;outcome=discard_before_store|Filtering removed the sensitive field before storage.
GET /ops/privacy/events/Z4|200 sensitiveFields=1;outcome=stored_unmasked|The monitoring report identifies a retention failure without exposing the stored value.
21
GET /releases/L2/channels/stable|200 approved=v4.2;observed=v4.2|The published channel agrees with the approved release.
GET /releases/L2/channels/stable|200 approved=v4.2;observed=v4.3|A later build exists, but the observed release differs from the recorded approval.
22
GET /ops/configuration/batches/B2|200 uniqueFeatures=30;rows=30;decision=accepted|The generated configuration fits within the 50-row limit.
GET /ops/configuration/batches/B2|200 uniqueFeatures=30;rows=60;decision=rejected|The feature count stayed fixed while the generated row count exceeded the limit.
23
GET /assurance/recovery/runs/Q3|200 publicMessages=["received","received"]|Both synthetic profiles produced the same public acknowledgement.
GET /assurance/recovery/runs/Q3|200 publicMessages=["received","unknown_account"]|The review records inconsistent public messages. This report contains no customer identifiers.
24
GET /grants/jobs/J3|200 project=P8;approved=read;effective=read|The service grant matches the job’s intended purpose.
GET /grants/jobs/J3|200 project=P8;approved=read;effective=read_write|The job has broader authority than approved. The audit shows no observed writes.
25
GET /orders/O7/reconciliation|200 quotedRupees=80;recordedPaise=8000|The two amounts describe the same value because one rupee equals 100 paise.
GET /orders/O7/reconciliation|200 quotedRupees=80;recordedPaise=80|The stored amount represents only 0.80 rupees, indicating a unit mismatch.
26
GET /orders/O2/shipments|200 event=E5;deliveries=2;shipments=1|Both event deliveries refer to one committed shipment.
GET /orders/O2/shipments|200 event=E5;deliveries=2;shipments=2|One verified business event has two shipment records.
27
GET /audit/recovery/H3|200 verification=confirmed;factor=replaced|The completed replacement has a recorded verification.
GET /audit/recovery/H3|200 verification=pending;factor=replaced|The recorded replacement precedes completion of the required check.
28
GET /mail/M6/alignment|200 dkimAligned=true;spfAligned=false;dmarc=pass|The aligned DKIM result supports the passing DMARC decision.
GET /mail/M6/alignment|200 dkimAligned=false;spfAligned=false;dmarc=fail|The signature passed for a different domain. Neither method aligned with the visible sender.
29
POST /shipping/service @Content-Type=application/soap+xml;!<Envelope xmlns="http://www.w3.org/2003/05/soap-envelope"><Body><Status xmlns="urn:shipping:v2"/></Body></Envelope>|200 @X-Request-ID=W6;@Content-Type=application/soap+xml;!<Envelope xmlns="http://www.w3.org/2003/05/soap-envelope"><Body><Accepted xmlns="urn:shipping:v2"/></Body></Envelope>|W6 confirms delivery and acceptance of the current service operation.
POST /shipping/service @Content-Type=application/soap+xml;!<Envelope xmlns="http://www.w3.org/2003/05/soap-envelope"><Body><Status xmlns="urn:shipping:v1"/></Body></Envelope>|400 @X-Request-ID=W6;@Content-Type=application/soap+xml;!<env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope"><env:Body><env:Fault><env:Code><env:Value>env:Sender</env:Value></env:Code><env:Reason><env:Text xml:lang="en">Retired service version</env:Text></env:Reason></env:Fault></env:Body></env:Envelope>|The service returned a structured SOAP fault for the retired contract. W6 reached the service.
`.trim()
