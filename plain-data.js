// Each chapter begins with the lesson ID, explanation and takeaway.
// The following pairs describe what was asked and what the reply means.
const plainSource=`
0|When you open a website, your browser asks another computer for something. That computer is called a server. The question is a request. The answer is a response. HTTP is the set of rules they use to talk.|Start by asking what the browser wanted and what the server actually gave it.
A library kiosk asks for a book in English.|The server sends the English title. The language choice is an extra detail about the request. Such details are called metadata. Here it travels in a label called a header.
You ask for a book summary.|The library finds the book, but the translation is still being written. A successful reply can contain unfinished work.
You borrow a book, but no receipt prints.|The library recorded the loan. Staff can use the reference lib-31 to find out what happened at the printer.
1|Think about pressing a button twice. Reading a timetable twice is fine. Buying two tickets by accident is a problem. The action word in a request is called its method.|An action is idempotent when repeating it leaves the same intended result.
You open Monday’s timetable.|There are 18 seats left. Looking at the timetable leaves all 18 available.
You select Tuesday for delivery a second time.|Tuesday was already selected, so nothing changes. You still have one delivery.
Your connection drops and the shop receives your order again.|The shop recognizes the order number and returns the first purchase. You avoid a second charge.
2|A cache is a saved copy that helps a page load faster. A status code is a three-digit number that tells the browser what happened. Together they help it decide when to reuse a copy.|A public logo and a private medical report need different rules for saving copies.
You open a timetable that can be saved for a minute.|The saved copy is 34 seconds old. It has about 26 seconds left before the browser needs to check again.
Your browser asks whether the logo has changed.|The server says it is still the same. Code 304 means the browser can use its own copy.
You open a private medical result.|The reply says no-store. That tells browsers and other web caches to avoid saving this response.
3|Computers sometimes write the same information in different ways. Encoding changes how information is written so another program can read it.|Changing how a value looks does not make it secret.
You open the Modern Art gallery.|The address uses %20 to represent the space between the two words. You see the usual gallery name.
You request the label on a receipt.|The value UGFpZA== is another way of writing Paid. Anyone can convert it back.
You add a café name to a catalog.|The catalog recognizes a name that looks the same even though the letters were stored differently. It avoids a duplicate.
4|Signing in answers “Who are you?” A second check gives the app more confidence. Recovery helps you regain access if you lose the usual way in.|Proving who you are and getting permission to do something are separate decisions.
You sign in and open your company’s invoices.|The site knows who you are. Only the billing team can see those invoices.
You confirm a payment.|The app asks for another identity check before sending money. MFA means using more than one kind of proof.
You replace a lost sign-in device.|The old device has been removed and the account owner has been told about the change.
5|A session lets a website remember you between pages. A cookie is a small piece of information your browser can send back so the site recognizes the visit.|The website decides when a visit is over, even if the browser remembers an old cookie.
You sign in after shopping as a guest.|Your basket moves to your account. The site starts a fresh signed-in visit so the guest visit stays separate.
You return after leaving a dashboard open for hours.|The site asks you to sign in again because you were away too long.
You remove a lost laptop from your account.|The account page says the laptop has no active access left. You can end a visit before its usual expiry.
6|A JSON Web Token, or JWT, is a digital note with facts about a user. A signature helps the receiving app check who issued the note and whether it changed.|A signed note can still be readable. Keep private details out of it.
The app shows which facts its sign-in note contains.|It lists who the note is about, which service it is for and when it expires. These facts are called claims.
The sign-in team checks a recent key change.|The report says the new key can check signatures. Think of it as checking the stamp on an official letter.
You open payroll with a sign-in note meant for a different app.|Payroll refuses it. A genuine ticket to one event cannot get you into another.
7|When you let a calendar app see your free times, you give it limited permission. OAuth handles that permission. OpenID Connect helps a site confirm who signed in.|Check what an app can do and how to disconnect it.
You let a scheduling app read free times.|The app sees a free slot at 2 pm. Its permission covers reading the calendar.
You sign in through your university.|The portal accepts the university’s confirmation of your identity. Each service still decides which features you can use.
You disconnect the calendar app.|The account page says the permission ended and background updates stopped. Both changes matter.
8|SQL is the language many apps use to ask a database for information. A name like O’Neil should stay a name. SQL injection happens when the app mixes data with the instructions it gives the database.|The app should write the database instructions first, then fill in names and other values separately. That is called parameter binding.
You search a bookshop for an author named O’Neil.|The search fails. An error that reveals private database details can give information away. Here the shop shows only a support number. The error alone cannot tell us what went wrong.
You open the public course list.|Only Botany and Design appear. UNION means combining lists. The danger is accidentally including a private list in the public results.
You ask whether a show has seats left.|The page answers yes. A yes-or-no result is called a Boolean. Even one answer can reveal something private if it depends on the wrong information.
You open a receipt that took a while to load.|The receipt says it is ready. Time-based means the delay itself could give away a clue. A busy website can also be slow, so the delay alone proves little.
You check whether a report finished.|The page says it did. It cannot tell you whether the database also contacted another service. That separate conversation is what out-of-band means.
You search for O’Neil and see three books.|The name comes back intact. First-order means a problem would happen while this search is being handled.
You ask for a monthly report about O’Neil.|The site gives the report a number, 72, and puts it in a queue. The problem is called second-order if the app saves the name correctly but later mistakes it for an instruction while making the report.
You open a quarterly report.|It shows 84 rows. Stacked means more than one instruction ran together. The result alone cannot tell us whether anything else ran.
You choose “Sort by price” in a shop.|Sorting changes how the database question is built. The app should choose from a fixed menu of sorting rules, such as price or date.
9|Some databases store information as documents, a bit like digital forms. NoSQL is a broad name for systems that can work differently from traditional tables.|An app should know whether it expects a word, a list or a number before it uses a value.
You choose active customers from a menu.|The app finds 17 people. It treats active as one label and decides for itself how to search.
You ask for sales in the west region.|The report returns 1,500. You choose the region. The app supplies the calculation.
A directory search has no department selected.|The app asks for a department. Showing every department by mistake could reveal private information.
10|A program follows instructions. An upload title or a greeting is just information. Injection happens when the program mistakes that information for an instruction.|Keep the program’s instructions separate from the things people type.
You ask for a smaller copy of a photo named Lake & Hill.|The photo is queued for resizing. The title belongs on the photo and should never control the computer.
You choose PDF for a document.|The app recognizes a format it supports. It chooses the settings needed to create the file.
You preview a gift card that says Happy Friday.|The greeting appears exactly as written. A template is the fixed layout that holds the greeting.
11|XML is a way to label information using tags, like a digital form with named boxes. A parser is the part of the app that reads those labels.|An imported document should describe its own contents without telling the app to open other files.
You submit a title that includes an ampersand.|The title stays together because XML writes an ampersand in a special way. The publisher creates one record.
A payroll import asks to read a file outside the document.|The import is refused. XXE is the risk that an XML reader could open another file without permission.
A small catalog file is opened for import.|Its contents grow too large as the app reads them. The app stops before it runs out of memory.
12|Access control is how an app decides who can see something or make a change. It can consider your job, your current situation or your connection to the item.|Permission to see a refund request does not automatically include permission to approve it.
A staff member approves a large refund.|The app asks for a manager. This rule depends on the person’s job, also called a role.
A clinician opens a list of patients after a shift.|The app refuses because the shift is over. Time and location can matter as well as the person’s job.
A former team member opens a project folder.|The app checks the current team list. Leaving the project ended this person’s access.
13|A record might belong to one customer or one team. A site needs to check that the person asking for it has permission. Missing this check is often called IDOR or BOLA.|Knowing a record number is different from having permission to read it.
You open your college transcript.|You see your own grades. Another student has the same kind of account but should see different grades.
Your company opens invoice 17.|The invoice belongs to the Orchard workspace. Another company can also have an invoice 17, so the company matters too.
You try to open an old project report after leaving the team.|The report is no longer available to you. Downloaded reports need the same care as the project page.
14|Viewing a profile, changing a phone number and approving a refund are separate permissions. A field is one piece of a record, such as a salary.|An app should share only the fields you may see and accept only the changes you may make.
A clerk asks to approve a refund.|The action is reserved for a supervisor. The shop checks this even when a person is signed in.
You look up a colleague in the staff directory.|You see Ari’s name and job title. The app leaves private salary information out of the reply.
You update your city to Pune.|Only the city changes. The app keeps your membership level separate from the contact form.
15|Business logic means the rules an app follows, such as taking payment before shipping. A race condition happens when two actions overlap and reach conflicting decisions.|A business rule needs to hold even when two things happen at once.
A warehouse tries to send an unpaid order.|The shop waits because payment is still pending. This keeps the steps in the right order.
Two people want the last seat.|By the time the second booking is saved, there are no seats left. Only one booking can succeed.
A refund message arrives twice.|The shop recognizes the earlier refund. The customer receives one credit.
16|Your browser turns page content into things you can see and use. Cross-site scripting, or XSS, happens when the browser runs someone’s text as code inside a trusted website.|Ask where the text came from and how the browser displayed it. A saved title can also be a browser-side problem.
You search for Art & Design.|The page repeats your words in a heading. Reflected means the words come straight back in the reply. The browser should display them as text.
A teammate saves a project title and you open it later.|The site remembers the title. Stored means the words were saved before they appeared on someone’s screen.
Your dashboard loads a saved project title.|The browser puts it on the page. The DOM is the browser’s working copy of that page. The last step determines whether the title stays plain text.
17|Browsers normally keep websites apart. An origin is the combination of the connection type, site name and port. CORS is how a site tells the browser which other sites may read its replies.|Letting a page read a reply and letting a person access a record are separate decisions.
A school website asks for the local weather.|The weather service shares a public temperature with any website. It contains no personal information.
Your university dashboard asks a timetable service for your classes.|The university site is allowed to read the reply. The timetable service still needs to check which classes are yours.
Your browser asks if a calendar update would be allowed.|The service says the method is allowed. This early question is called a preflight. Your calendar has not changed.
18|A website may remember that you signed in. Cross-site request forgery, or CSRF, is the risk that an action happens through your browser even though you never meant to approve it.|For an important change, the app needs evidence of your intention as well as your identity.
You submit an old address form.|The form expired, so the site keeps your address unchanged. A fresh confirmation protects you from unintended changes.
A shared laptop returns from a sign-in screen.|The shop cannot confirm which sign-in was started. It asks you to start again to avoid using the wrong account.
You open your settings page.|The app shows your settings. Looking at a page should not change a setting.
19|A frame lets one website show another page inside it. Clickjacking means the screen misleads someone about what a click will actually do.|People should be able to see exactly what they are approving.
You open a page asking for your consent.|The page says other sites cannot place it inside their own pages. This helps keep the approval button in context.
A reseller shows a price quote inside its website.|Only the approved partner can show that quote in a frame. A quote needs less access than an account settings page.
20|Some apps visit other services for you, for example to get a link preview. Server-side request forgery, or SSRF, means the app is led to contact a place it should never have reached.|An app should contact only services it needs for its job, even when it works in the background.
You request a news preview.|The app gets a headline from its approved news feed. Visible means part of the fetched result appears on your screen.
You ask the app to send a team announcement.|It gives you a job number. Blind means you do not see the other service’s reply. The delivery record tells the rest of the story.
An overnight import uses a saved partner address.|The partner is no longer active. The app checks again at the time of the job and pauses the import.
21|A file can have a misleading name or take a lot of memory to open. The app has to decide what it is, whether it can process it safely and how to deliver it.|Accepting an upload is only the first step.
You upload what looks like a photo.|The reader finds a PDF inside. The app rejects it because the profile picture must be an image.
The app tries to make a small preview.|The picture would take too much memory when opened. The app stops processing it.
You download meeting notes.|The browser is told to save a text attachment. It can handle it as a document.
22|When you download a file, the app must find the right folder and check that you may read the file. Those are two different jobs.|A safe folder can still contain a document meant for someone else.
An app unpacks an archive into a folder.|One document would land outside the chosen folder. The app stops it. Leaving the intended folder is called path traversal.
An old catalog entry points to another folder.|The app checks where the link really leads. It refuses to open a document outside its allowed area.
You request an invoice.|The service refuses because you do not have access. Even a correctly stored file needs an ownership check.
23|Saving data for later is like packing a box. Deserialization is unpacking it so the app can use it again. The app still needs to check what is inside.|Saved information can be valid and still be out of date.
You import a preference for night mode.|The app reads a theme choice. Only the setting you expected changes.
You restore your old shopping basket.|The discount is now zero because the store worked out today’s price again.
You submit an expense after changing the amount.|Version two was approved. Version three needs another approval because the amount has changed.
24|An API is a way for two programs to talk. Its contract says what one program can ask for and what the other will send back. An inventory lists the versions still in use.|An old version can keep handling real information long after a new one appears.
The checkout form leaves the currency blank.|The shop asks which currency to use. Guessing could lead to a customer paying the wrong amount.
A shopping app asks for a product.|The reply contains the name and price. Private staff comments stay out of the public listing.
An old app requests a retired export service.|The service says this version has closed and points to the replacement.
25|GraphQL lets an app ask for particular pieces of information in one request. A resolver is the part of the service that finds each piece.|A short question can still ask the server to do a lot of work.
You open the task list for one project.|Only a task from that project comes back. The service checks which tasks you may see.
You open a speaker’s public profile.|The app gets the speaker’s name. The private contact number stays private.
You ask how many events took place in June.|You get the number 231. The app can count events without downloading all 231 records.
26|A WebSocket keeps a conversation open so an app can show messages as they arrive. People’s permissions can change during that conversation.|A live chat should stop sharing messages when someone loses permission.
A support chat opens in your browser.|The chat service records that it knows the customer and recognizes the website hosting the chat.
You join the customer help channel.|The app lists one conversation. Private staff discussions are separate.
You leave a project while its chat is still open.|The service closes the connection so you stop receiving project updates.
27|A webhook is a message one service sends another when something happens. A shop might get a message that a customer has paid.|Check who sent the message, which order it concerns and whether it has already been handled.
The shop receives a shipment update.|The shop cannot confirm who sent it. The order stays unchanged.
A payment message mentions dollars.|The order uses another currency. The shop pauses the update because the amounts are not comparable yet.
An older shipping update arrives late.|The shop acknowledges the message but keeps the newer delivery status.
28|HTTPS helps keep a conversation private while it travels. Before the browser sends a page request, a process called a TLS handshake agrees on protection and checks the site’s identity.|If the handshake fails, the browser cannot ask for the page. These examples show separate monitoring reports.
A kiosk tries to connect with old software.|The monitor says the two sides could not agree on a secure way to communicate. The website never received a page request.
An invoice app checks the website’s identity.|The name does not match. The app stops before sending invoice information.
A website passes your order from its front desk to billing.|The first connection is protected. The next one is not, so the team needs to protect that part too.
29|A website certificate is like an ID card. Your browser checks the name, who issued it and whether it is still valid. PKI is the system behind those checks.|A site needs to pass all three checks before the browser can trust its identity.
A new booking website presents its certificate.|The name on it does not cover the booking website. The site needs the right certificate.
A browser tries to check who issued a certificate.|A link in the chain of trusted issuers is missing. The browser cannot finish the check.
A kiosk checks a new certificate.|The certificate starts tomorrow. A genuine certificate can still be too early to use.
30|Sometimes you want to spot a change. Sometimes you need to keep a message private. Sometimes you need to know who approved it. Each job uses a different tool.|A hash helps compare data, encryption hides it and a signature helps confirm who approved it.
You download a software update.|Its digital fingerprint, called a hash, differs from the trusted copy. The download needs review.
A clinic opens a protected referral.|The app cannot confirm that the contents stayed intact, so it keeps the referral closed.
Your computer checks an update before installing it.|The signature matches an approved publisher. The computer can tell which publisher signed this update.
31|A digital key can unlock data or let an app prove who it is. Like a building key, it should open only the rooms its owner needs.|Before retiring an old key, make sure the files it protects can still be read safely.
A team checks what happened after it found a private access key in a report.|The team removes the exposed value and disables the old key. Deleting the text alone would leave that key usable.
A small photo service asks which jobs it may do.|It can read pictures and save previews. It has no reason to read payroll records.
A team replaces a key used for old reports.|Forty-one files still need the previous key. The team waits before retiring it.
32|A website can give the browser rules about which code may run. These rules are called a Content Security Policy, or CSP.|A warning tells you something happened. An enforced rule can also stop it.
A new chart is added to a dashboard.|The browser reports that the chart is outside the rule. This version of the rule only sends a warning.
A dashboard loads code from an unapproved place.|The browser now enforces the rule. Only code from the site itself is allowed by this policy.
A help page approves one exact piece of code.|The browser checks its digital fingerprint. Changing the code changes the fingerprint and calls for a new approval.
33|A header is a short instruction that travels with a web page. Some headers tell a browser how to connect or how to handle a file.|Different headers solve different problems. An old setting can look reassuring even after browsers stop using it.
You open a website through a protected connection.|The site asks the browser to remember to use HTTPS for one year. This rule is called HSTS.
Your browser downloads a style sheet.|The server labels it as CSS, the language for page appearance. The browser is told to use that label without guessing.
A browser opens a help article.|The site turns off an old browser filter. It relies on current page rules and careful handling of text.
34|When you follow a link, the next website might learn where you came from. A page can also ask for features like your camera or location.|A site can limit both what it shares and what its embedded pages may use.
You leave an appointment page to read a help article.|The browser is told to leave out the previous address so the help center does not receive it.
You open an office map.|The map can ask for your location. This page disables camera access.
35|A page can open another window or display an image from another site. Browsers use different rules for those connections.|Ask who sets the rule. It may be the window, the page using a file or the file’s own website.
A finance dashboard opens a new window.|The dashboard asks the browser to keep unrelated windows separate. This rule is called COOP.
A page loads a chart from another site.|The page asks for clear permission to include the outside chart. This is the job of COEP.
A website supplies a private chart.|The chart’s own site tells browsers to limit its use by other sites. That rule is called CORP.
36|Think about where information changes hands. Each handoff is a point where the next person or program must decide what it can trust. Looking ahead for possible mistakes is called threat modeling.|Check important decisions again when responsibility changes hands.
Your shopping basket still shows an old discount.|The shop checks today’s prices and finds the offer has ended.
A report is ready to run overnight.|The person who requested it has left the company. The job is cancelled.
A shop sends a question to an outside support team.|The team gets the language and topic it needs to direct the message. It does not receive the full customer profile.
37|Most apps are built from many smaller pieces of software. A dependency is a piece the app relies on. A release is the version that reaches users.|Teams need to know what went into an app and whether that exact version reached customers.
The team checks the software used to open documents.|The supplier has stopped providing fixes. The report names the team responsible for replacing it.
A team checks how a release was made.|The build record identifies the approved versions of its parts. This history is called provenance.
A customer downloads from a regional copy of the site.|The file differs from the approved release. The team stops distributing that copy.
38|Things go wrong even in well-designed apps. The important question is what the app does next. It should protect private details and avoid leaving work half finished.|A helpful error tells the customer what to do next without exposing private information.
A receipt will not open.|The app gives you a reference to share with support. The technical details stay with the support team.
The service that checks document access goes offline.|The app asks you to wait. It cannot confirm permission, so the document stays closed.
The shop updates a refund balance.|The accounting record is still missing. The team needs to match the two records before calling the refund complete.
39|A log is a written record of what an app did. An alert is a message that something may need attention. Think of a log as a diary and an alert as a reminder to look at one entry.|A useful log says what was requested, what the app decided and what actually changed.
Someone requests a change to their account role.|The log says the change was refused and confirms it never took effect.
An address is too long for a form.|The log records which box had a problem. It leaves out the person’s actual address.
The system notices a large amount of work at night.|The regular backup was scheduled for that time. The alert can take a lower priority.
40|A review needs a clear agreement about who is responsible, which services it covers and how private information will be handled. This agreement defines the scope.|Permission to review one service does not automatically include a supplier’s separate service.
A retailer checks its review agreement.|The shop is covered. The payment company has its own agreement.
The team checks how long it may keep evidence.|It can keep copies with private details removed for 14 days.
41|An application map is a picture of the services behind an app and how they depend on each other. A map can fall out of date.|Compare the plan with records of how the service runs today.
A team reads the payroll design.|The plan says everyone signs in through the same service.
The team reads the latest operations report.|An older connection is still running. Someone needs to take responsibility for it and update the map.
42|A message saying “we got your request” is different from a receipt saying “the money moved.” Look at the final business record before deciding what happened.|A quick reply can come before the work is finished.
You request a transfer of 200 rupees.|The bank gives you transfer number 79. Code 202 means the request was accepted for processing.
You ask the bank what happened to transfer 79.|The account record now shows the money was taken out. That record gives stronger evidence than the first reply.
43|A checklist is a reminder of what to review. OWASP is a community that publishes guidance on keeping applications safe. A checkmark should point to evidence for a specific question.|If a check is missing, say what remains unknown.
A report lists access control as covered.|No individual rules are linked to the claim. The category name alone tells you little.
A payroll team checks which services have evidence.|The main website has evidence. The service that creates reports still needs a review.
44|A finding is a short report about a problem. State what happened, who it could affect and how the owner will know it is fixed.|Describe what you know and say clearly what you still need to learn.
The team reviews a file sent to support.|It contains phone numbers that support did not need. The report can name the problem without repeating a number.
The team checks who received the file.|One internal recipient is confirmed. Sharing outside the company is still unknown.
The team agrees on a corrected export.|Only ticket numbers and status should remain. That gives everyone a clear way to recognize a successful fix.
45|Severity describes how serious a technical problem can be. Risk also considers where it happens and who could be hurt. Priority tells the team what to fix first.|The same technical problem can have different consequences in a public brochure and a payroll system.
A supplier reports a score of 7.3.|CVSS is a common scale for rating technical severity. The version of the scale matters when comparing scores.
A company checks where the affected software is used.|Its benefits service holds private records. That raises the possible harm to employees.
The benefits enrollment deadline approaches.|The team gives the issue urgent attention because many employees need the service now.
46|A team may first stop a problem from spreading, then fix its cause, then add a check to catch the same mistake in future releases.|Pausing a feature buys time. A lasting repair addresses why the problem happened.
The team pauses an export that included private information.|The pause has a review date. Someone must still fix the export.
The team changes how reports choose their columns.|Both the website and the background service now follow the same rule about who may see each field.
A later version adds a private field.|A sample report for support contains no extra columns. This repeatable check is called a regression test.
47|A programmer can finish a fix before customers receive it. Closing a problem means checking that the right version is in place and works where it matters.|Record the difference between a repair, a verified result and a decision to live with a risk temporarily.
The team checks which locations have the new billing software.|Two have it. One is still waiting, so the rollout is incomplete.
The team checks all three billing locations after the rollout.|All three show the expected results. The team now has evidence to close the repair.
A manager approves a temporary exception.|The risk remains. The record says who accepted it and when the decision expires.
48|Several computers may handle your request before it reaches an app. They must agree where one message ends and the next begins. Request smuggling is a risk when they disagree.|A message error needs investigation before anyone can say another person saw private information.
A team checks why a connection closed.|Two parts of the service read the message boundaries differently. The system closed the connection to avoid mixing up messages.
A service translates messages between two versions of HTTP.|A report shows four translation errors after an update. The team knows where to look for a problem.
The team checks a customer’s order confirmation.|The reply did not match the order it was meant for. The team still needs to find out why.
49|A web address says where a message is going. A gateway is a computer that passes it along. The app needs a reliable way to tell which website, customer and visitor the message belongs to.|The address of a site cannot tell you who is allowed inside.
The app prepares a link for an email.|The link uses the official customer website, so the customer reaches the right place.
The team looks up a visit in its logs.|The records show only the gateway that passed the message along. The visitor’s address remains unknown.
You open a company workspace.|The app checks which company the page belongs to and whether you are a member.
50|A cache saves copies of pages for faster loading. Problems arise when it saves the wrong version or saves a private page for other people to see.|Before sharing a saved copy, ask who should be able to see it.
You open the homepage for the south region.|The region appears in the address. This helps keep different regions’ notices separate. Passing the wrong saved notice to others is a cache poisoning risk.
You open your account page.|The site tells shared caches to keep no copy. Cache deception can expose a page when a service mistakes private content for something public.
You open an old report after changing teams.|The service checks your current membership and refuses access, even if an older copy once existed.
51|A web reply has a set of labels called headers and often some content. An app must keep a name or other piece of content from changing the labels or splitting one reply into two.|A title should stay a title throughout the journey.
You name a document March statement.|The app saves a single label. One name should never create extra instructions for the browser.
The team reviews a connection report.|One request appears to have two replies. The service stops using the connection while the team reviews the mismatch.
52|The DOM is the browser’s working copy of a page. When a new chat message arrives, the browser has to display the words without treating them as page instructions.|The same text can be safe in one place and risky in another, depending on how the page displays it.
You preview a message saying Lunch & learn.|The app sends the words as plain text. The browser should show them exactly as written.
You choose a midnight theme.|The app remembers a theme name and picks its own approved design files.
The team checks who can add formatted content to a page.|One approved tool is listed. Trusted Types is a browser feature that can require sensitive page changes to go through such tools.
53|JavaScript can let many items share default settings. Prototype pollution happens when a change meant for one item unexpectedly changes defaults used by others.|A change to your own dashboard should stay on your dashboard.
You import a night theme and three columns.|Only your layout changes. Other widgets keep their own settings.
An app finishes processing someone’s document.|The report says the shared settings stayed unchanged. The next person should start with a clean set of defaults.
54|Browser tabs can save information and send messages to other windows. Old or unexpected information should never be enough to approve an important action.|Check who sent a message and whether saved information is still current.
A checkout window waits for a payment update.|It expects one message from one known payment site. A similar message from somewhere else is not enough.
You sign out on a shared computer.|The app says it will clear your drafts. Local storage is a place the browser can keep information between visits.
You reopen an old checkout tab.|The shop sends your current delivery choice. This replaces any out-of-date choice saved in the tab.
55|A redirect sends your browser to another address. A popup opens a separate window. Both features can be useful, but a website needs to keep you in control of where you go.|A trusted starting page should send you only to an intended destination.
You select “Return to account” in the help center.|The browser gets the address of your account page. The help center picked it from known destinations.
You open a separate guide from payroll.|The payroll page asks the browser to keep unrelated windows independent of it.
56|With SAML, you can sign in through your school or employer and then open another app. The school sends a signed message called an assertion to confirm who you are.|The app should check who sent the message, what it says and who it is meant for.
A school connects its sign-in system to an app.|The app records which school is allowed to confirm identities for this group.
The app checks a signed identity message.|It uses the exact information it checked. Approving one statement and reading another could identify the wrong person.
A travel app receives a message meant for another service.|It refuses the message. Even a genuine sign-in confirmation has an intended recipient.
57|Unexpected sign-in alerts can have several causes. A reused password, a weak password shared by many people and repeated approval prompts are different problems.|If an approval prompt appears when you did not sign in, decline it and report it through the service’s official support channel.
An account owner receives a password exposure notice.|The service recommends changing the affected password. A different password for every site limits the harm when one leaks.
Staff report sign-in trouble across four departments.|The report shows how widely the issue spread. The team still needs evidence before blaming weak passwords.
You report three sign-in prompts you did not request.|The app records the reports. Repeated prompts can make a mistaken approval more likely. This pressure is called MFA fatigue.
58|A recovery page should help you get back into your account without telling strangers whether you have one. It should send help only to a contact you verified.|Even the fact that someone uses a particular clinic can be private.
You ask a website for help signing in.|It says instructions will arrive if the address is eligible. The public message keeps membership private.
You enter a new recovery email address.|The new address is waiting for confirmation. The old verified address remains in use.
59|A session is the period when an app remembers you are signed in. The app must start it safely, protect it while you use it and stop old approvals from working again.|A signed-in visit and a one-time approval have different lifetimes.
You sign in on a shared kiosk.|The guest visit ends and a new visit begins for your account. Keeping the old visit active could put your account at risk.
You report a missing laptop.|The service ends that laptop’s access. The record shows the response to your report, without assuming anyone used the laptop.
A payment approval reaches the service twice.|The service accepts it only once. Replay means an old proof is presented again.
60|LDAP is a way to search directories such as a staff list. XPath is a way to find information in a labeled XML document. Both need to distinguish a person’s words from the rules of a search.|The app should decide how to search. The user supplies the name or label.
You search for staff in Music.|Fourteen people match. The directory treats Music as a department name.
You add a team named Sales, East.|The comma stays inside one team name. The app places that team in the correct branch of the directory.
You open a school report for class 7B.|You see 29 records for that class. The class label picks a group without changing the search rule.
61|A spreadsheet can treat the contents of a cell as words or as a calculation. A CSV file is a plain-text table that often uses commas to separate cells.|Make sure each value lands in the right cell and keeps its intended meaning.
You export customer notes to a spreadsheet.|The app marks the notes as text. A note that looks like a calculation should still read as a note.
You download a company list.|Quotation marks keep Sales, East together in one cell. Pune goes in the next cell.
62|A template is a ready-made layout with blank spaces for things like a name or a greeting. A server should fill those spaces without letting a message rewrite the layout.|The layout and the words someone types have different jobs.
You preview a greeting card.|The words See you soon appear in the fixed layout. Your greeting stays ordinary text.
You schedule a newsletter for later.|The service uses the approved weekly layout when it finally creates the message.
You open a shop receipt.|The receipt contains the item and total. It does not need your private support history.
63|A regular expression is a rule for matching text. Some rules take too long because the computer keeps trying different ways to read the same letters. Enough slow jobs can make the app unavailable.|A small piece of text can sometimes take a surprising amount of work to check.
A document reader spends too long checking a label.|The app stops the job. In exponential growth, a little extra text can multiply the work many times over.
A team compares small and large imports.|The larger fields take longer to check. The team needs more than two timings to understand how the work grows.
64|Some sites build pages by including smaller files, such as a common footer. File inclusion becomes risky if the site loads an unintended file as part of the page.|Ask where the page gets its pieces and who approved them.
You choose a regional store.|The store loads its approved local footer. Local means the file is already available to that server.
A partner chooses a theme for its shop.|The theme uses a layout the shop already reviewed. It does not let an outside service supply instructions for the page.
65|An app can reveal private information by saying too much in an error, using the wrong sharing setting or returning unnecessary details.|Give each audience only the information they need.
You open a receipt while the service has a problem.|You see a short reference for support. Internal error details stay private.
A visitor opens a staff dashboard.|The site refuses access because the dashboard is for employees.
You look up a public event.|You see the venue and time. The organizer’s private contact information stays out of the reply.
66|Cloud storage is a place to keep files online. A sharing link can give someone temporary access to a single file. A folder setting can affect many files at once.|An expired link cannot take back a file someone already saved.
A team reviews its folder of campaign drafts.|The folder is private. New drafts do not become public simply because they were uploaded.
You share one invoice for ten minutes.|The receipt says the recipient can read one document for 600 seconds. The actual link is kept private.
Your sharing link expires.|The file was downloaded once. The link has stopped working, but that earlier copy may still exist.
67|DNS is the system that points a website name to its service. If a site closes but its name still points to an old service, visitors may end up somewhere unintended.|Removing a website and retiring its address are separate steps.
A company closes its campaign site.|The hosting service is gone, but the address still needs to be removed. This old address is called a dangling record.
The team gets a report about its old events site.|The service pauses publication while it checks who controls the site. Takeover means someone else actually gained control.
68|An app has limits on how much work it can do, how many jobs it can hold and how much money it can spend. Hitting any of these limits can disrupt a service.|A busy app can run short of time, space or money.
You request a year of statistics.|The app uses totals it already worked out for each month. It saves work by avoiding a fresh count of every sale.
You ask a busy supplier for a quote.|The service asks you to wait a minute. It is keeping enough room for work already in progress.
The team checks its text message budget.|It has used 95 percent. The app pauses bulk messages to leave money for essential notices.
69|A feature can work as designed for one person and still cause problems when used repeatedly. Think about an appointment held forever or a reward paid for a refunded order.|Look at the overall effect on customers, inventory and cost.
You hold an appointment slot.|You have five minutes to confirm. The slot goes back to other customers if you leave.
You return a purchase that earned points.|The store removes the reward along with refunding the purchase.
An order changes six times in a short period.|The customer gets one combined update rather than six separate messages.
70|A website may use code supplied by another company. That code can run on the page you are using, so the website needs to know what it does and when it changes.|Knowing the supplier and checking the exact file are two different checks.
A shop reviews a marketing tool on its website.|The tool has limited access to customer information. The report names the team responsible for it.
A browser receives an unexpected version of a chart tool.|The file differs from the approved digital fingerprint. The browser blocks it. This check is called subresource integrity.
The team lists files loaded by one analytics tool.|The first file brought in two more. Those extra files need their own review.
71|Sometimes a website gives away a clue without showing private information directly. A difference in timing or whether a picture loads can reveal something. This is called a side channel.|One slow reply can have many causes. A clue is a reason to ask questions.
A public calendar widget asks for today’s events.|The service uses the same public schedule for everyone. There is no need to consult a private account for this answer.
An app loads a membership badge.|The badge’s site limits where it can be used. This helps prevent other websites from learning who has a membership.
72|A security review starts with a clear question. The team gathers evidence, explains what it found and checks whether the repair worked. VAPT stands for vulnerability assessment and penetration testing. It is one kind of security review.|A useful review ends with evidence that the problem was addressed.
A company moves its payroll service.|The payroll team wants to make sure only the right people can download salary reports.
The team reads the review results.|The website has checks in place. The report says it still needs evidence for reports sent automatically.
The team checks the completed repair.|Both the website and automatic reports now use the same rule for choosing who gets access.
73|Security guides are like reference books. Some describe what a safe app should do. Others help an organization agree on responsibilities or compare results across teams.|Choose a guide that answers the question you actually have.
A developer needs a clear rule for keeping logs private.|The team selects a requirement from ASVS, a list of security requirements for applications, and gives someone responsibility for it.
A supplier needs to know who can receive a sensitive report.|The review agreement names the service owner. PTES is one guide that discusses how to organize an assessment.
Four teams want comparable records.|They agree on a common framework from NIST, a US standards organization. Now they can describe similar responsibilities in the same way.
74|A shopping app has several parts. The client is what you use. A web server receives messages. The backend applies the shop’s rules. A database remembers orders.|A button on your screen starts a process. Different parts of the service finish it.
You open the page showing subscription plans.|The latest list has two plans. An old copy in your browser may still show a third.
You select a plan the shop stopped selling.|The shop’s own system checks the plan and offers a current choice.
Two people try to buy ticket 16.|One booking already exists. The database keeps the same numbered seat from being sold twice.
75|HTML describes what goes on a web page. CSS controls how it looks. JavaScript makes things happen when you interact with the page.|The same words can be displayed, styled or used by a program. Each job has different rules.
Your browser opens a reader’s review.|HTML puts Art & Science into a paragraph. The ampersand appears as a normal character.
A shop loads the design for its checkout page.|The style rule makes the fee bold so people can see it before paying.
The page asks for the words on its payment button.|It gets the label Confirm payment. The program already knows what the button should do.
76|A request header is a short label sent along with a browser’s question. It might say what kind of reply the browser can read or where a visit started.|Headers provide useful context, but a label alone cannot prove someone’s identity.
An app sends details about a new document.|Content-Type explains the format being sent. Accept says what the app wants back. Here both use JSON, a text format for named values.
You follow a link from a shop to its help center.|The help center sees the shop’s main address. This tells it where the visit started, without proving who you are.
A service checks a request carrying proof of sign-in.|The proof was meant for another app. The service refuses it even though the proof was present.
77|Response headers are instructions that come back with the answer. They help a browser decide whether to download a file, keep a copy or follow a different address.|Look at the header name first. It tells you what question the value answers.
You open an expense receipt.|The reply says it is a text file and suggests saving it as expense.txt.
Your browser asks for the French brochure.|The site returns French and tells the cache to keep different languages separate. Vary is the header that gives this instruction.
You create an invoice.|The shop confirms it created invoice 99. The Location header gives the address of the new invoice.
78|A cookie is a small value a browser remembers for a website. The website can set rules about when and where the browser sends it back.|A cookie helps a site recognize a visit. The service still checks which actions are allowed.
You check which websites receive your sign-in cookie.|Only the exact website that set this cookie should receive it. Other sites under the same company name stay separate.
A company puts two apps in different folders on one website.|Separate folders alone do not create separate security boundaries in a browser.
You check the site’s cookie settings.|Secure requires a protected connection. HttpOnly keeps page scripts from reading the cookie. SameSite limits when it travels between sites.
79|Every form needs a few checks. Can the app read the value? Does it make sense? Is this person allowed to use it?|A correctly typed value can still be wrong for the situation.
A shop form gets the word five for quantity.|It asks for a whole number such as 5. The two mean the same to us but are different kinds of data to the app.
You choose hotel dates in the wrong order.|Both dates exist, but leaving before arriving makes no sense. The hotel asks you to correct them.
You select a saved delivery address.|The shop cannot confirm the address belongs to your account. It does not use it.
80|A web page uses special symbols to describe its layout. Encoding lets the page display those symbols as ordinary writing. Decoding turns that representation back into the original text.|Decide whether the browser should show the words or treat them as part of the page design.
An article displays A & B.|The page uses a special spelling for the ampersand so the reader sees one normal symbol.
You add a short biography to your profile.|The app expects plain text. The biography should not be able to change the surrounding page.
An editor opens the article preview.|The app sends the original words. The browser needs to handle them once in the right place to avoid changing their meaning.
81|A fingerprint helps compare two files. A password checker confirms a password without keeping a readable copy. Encryption protects information that someone needs to read again later.|Choose the tool based on whether you need to compare, verify or recover the original information.
A team checks an older download.|It has only an MD5 fingerprint. That older method is no longer reliable enough for approving software.
A newer download is checked against the publisher’s list.|Its SHA-256 fingerprint matches the trusted signed list. That gives the team evidence the file is the expected one.
A team reviews how its site protects passwords.|The site uses a password protection method called Argon2id. Each password also gets its own extra random value, called a salt.
A delivery company stores your address.|It protects the address in a form authorized staff can read when needed. The policy says to keep it for 30 days.
82|A sign-in page needs protection before you type anything. The browser checks the website’s identity and agrees on a private connection first.|The login form and the files that make it work all need protection.
An old kiosk tries to display the login page.|The monitor says its connection software is too old. No password has been sent.
A login site changes its name.|The certificate still identifies a different site. The browser cannot confirm the new name.
Your browser opens the sign-in page.|The site asks for secure connections in future and restricts where the page gets its files.
83|An access token is like a temporary pass that lets one app use another service. A refresh token can help the app get a replacement pass when the first expires.|A temporary pass, the ability to renew it and your original permission can end at different times.
A report stays open past the pass’s expiry time.|The app needs fresh permission before it can continue.
Your app renews its access.|The service says the old renewal pass is retired. This replacement process is called rotation.
You disconnect a calendar integration.|The service says your permission ended and no background work is waiting.
84|The browser, a tool between the browser and the service, and the service itself can each record a different part of one event. A proxy is a tool that sits in the middle.|Choose the record that answers your question. A successful delivery does not tell you what appeared on screen.
Support checks why a page looks unfinished.|The style file arrived, but the browser did not use it. That explains why the page still looks wrong.
Support reads the message passed through a gateway.|Order 42 was accepted for processing. The record ends before the shop finishes the order.
Support checks the order history.|Order 42 entered the queue and billing later failed. Now the earlier acknowledgement makes sense.
85|A service inventory is a list of the apps an organization runs. It should say who owns them, what information they use and which versions customers still depend on.|A useful list explains who can make decisions about each service.
A monthly report keeps running after a department closes.|The report has no current owner. Someone must decide whether it is still needed.
A team checks who looks after supplier details.|The purchasing team is responsible for this private information even though customers can see the products.
The team checks which app versions are still in use.|Older web clients still rely on one version. Removing it too soon could interrupt service.
86|A document can carry information beyond the words you see. Copies already shared may stay around after the original is corrected.|When you publish something, consider hidden details as well as earlier copies.
A company publishes a brochure.|The team removed details such as the names of internal reviewers. These extra file details are called metadata.
The company corrects a newsletter.|The new version is online, but earlier email attachments are still in people’s inboxes.
87|A content management system, or CMS, helps people run a website. The main software, optional extras and site settings each need care.|Updating the main software is just one part of maintaining a site.
The team checks whether the website software still receives fixes.|Support is ending. The report names who will move it to a supported version.
A survey tool is no longer needed.|The team turns it off and removes its permission to read subscriber details.
A site opens to customers.|Detailed error reports are restricted to staff, keeping behind-the-scenes information private.
88|An HTTP method is the action word in a request. GET usually asks to read something. Other methods can ask for changes. A service should apply the same rules wherever it carries out the same action.|Permissions belong to the action being performed, even if two parts of the app offer it.
A team reviews two ways of editing a document.|Both require an editor’s permission. The older screen follows the same rule as the newer one.
A team reviews an old feature that echoed request details.|The feature is off. The report has no evidence that private information was exposed in the past.
89|A website may have staff screens, backup files and lists of documents. These things can reveal information that was never meant for visitors.|A public website can still have private parts.
A customer checks whether they can open the staff console.|The response says no. Only approved staff can use that area.
A team prepares the files for its public website.|The list contains 42 public files and no private backups.
A team checks its events folder.|Visitors cannot browse a list of every filename. The service also checks access to each document.
90|Developers often reuse software packages written by others. A registry is a place that supplies packages. The team needs to know which package it received and who made it.|A familiar name alone does not prove where software came from.
A company builds its app using an internal package.|The record shows it came from the company’s own approved collection.
A library name looks familiar to a developer.|The publisher is unfamiliar. The team holds the update until it confirms the source.
A team reviews a new software release.|The signed build record connects the package to the version the team approved.
91|One service can have several layers of permission. The cloud controls what the app can reach. A gateway decides which service can receive a request. The app checks the individual record.|Getting through the front door does not give someone every file in the building.
An image tool asks what it may work on.|Its job covers images only. It has no reason to access payroll.
A partner connects to a billing service.|The partner may read statements. The service still has to decide whose statements it can read.
The partner requests one statement.|The statement belongs to another company. The billing app refuses access.
92|An account goes through several important steps. Someone registers it, accepts an invitation and may later change a password. Each step needs the right proof.|Owning an email address alone does not give someone a staff role.
You confirm your email address.|The app knows you can receive email there. Staff access is still waiting for approval.
A contractor opens an old invitation.|The invitation expired before anyone accepted it. It can no longer create access.
You ask to change your password.|The app waits for a fresh identity check before making the change.
93|A website can ask whether a visitor is human, slow down repeated requests or ask for stronger proof of identity. These are three different jobs.|Solving a puzzle is not proof that you own an account.
You need an alternative to a picture puzzle.|The site offers another way to complete the human check. This kind of challenge is called a CAPTCHA.
A help service receives more requests than it can accept.|The reply asks you to wait a minute. Temporarily slowing requests is called throttling.
You ask to change where a payment is sent.|The service asks for stronger proof before it approves a sensitive change.
94|Your account history can show past sign-ins and devices that are still signed in. A visit listed in yesterday’s history may already be over.|Look separately at what happened in the past and which devices can still connect.
A sign-in record lists an unfamiliar city.|The browser’s location is only an estimate. That detail alone cannot identify who used it.
You look at your active devices.|Both your home and work browsers are signed in. Two visits can belong to the same person.
You choose to sign out everywhere.|The service says the storefront and support portal both ended their visits. It reports no unfinished sign-outs.
95|Apps remember which steps you have completed. Trouble starts when they use proof from one task to approve a different task. This is sometimes called session puzzling.|An approval should describe exactly what you approved.
You confirm an email address.|The email check is complete, but account recovery is still waiting for its own proof.
You approve a delivery address and later change a payout.|The app asks for a new approval. Your earlier choice covered only the address.
You stop halfway through registration.|A profile exists, but the sign-in steps are incomplete. A profile alone should give no private access.
96|When a service asks you to sign in, it also tells your app what kind of proof it accepts. Basic, Digest, Bearer and NTLM are names for different ways of providing that proof.|A sign-in method describes how you identify yourself. Your permissions decide what you can do next.
An older reports app asks you to sign in.|Basic sends a username and password in a form that is easy to read back. A protected connection is essential.
A team checks an older office device.|It uses Digest. This method answers a question from the server using information both sides know. The team plans to replace it.
You open your calendar.|The app needs a digital pass called a bearer token. Treat it like a ticket someone could use if they had it.
A team reviews its internal website.|It still depends on NTLM, an older Windows sign-in method. The team has scheduled a move to a newer system.
97|Imagine a signed letter. You need to know whose signature you trust and how to check it. An app does much the same when it receives a signed digital pass called a JWT.|The service sets its own rules for checking a pass before it relies on any claims inside it.
A university app reviews its sign-in rules.|The university has agreed on one way to check signatures. A pass cannot choose a different checking method for itself.
The app receives a pass it cannot verify.|The app refuses to trust what the pass says. Being able to read it is not proof that it is genuine.
Two schools give their signing keys the same nickname.|The app looks up the key within the right school’s records. That keeps identical nicknames from causing a mix-up.
98|When you sign in through another website, your browser has to come back to the right app and finish the right sign-in. OAuth helps apps coordinate this handoff.|The return address and the visit that started the handoff both matter.
An app tries to finish signing in at an old address.|The address is no longer approved. The service stops before sending private results to the wrong place.
You start two sign-ins in different tabs.|The app cannot match one reply to its original tab. It stops rather than connect the wrong account.
Your browser finishes signing in.|The app returns you to a simple home address and asks the browser to keep sign-in details out of later visits.
99|Different kinds of digital proof do different jobs. A one-time code completes a handoff. An access token lets an app do specific work. A client secret helps a trusted server identify itself.|Keep each kind of proof with the app or service it was meant for.
You finish signing in through another app.|The one-time code matched the original request and has been used. It cannot approve another visit.
You give a calendar app permission to show meetings.|The app can list them. It has no permission to delete them.
A team builds a sign-in page.|The browser receives the page’s code. The team keeps private sign-in information on the server.
100|A form can accidentally send the same field more than once. If different parts of the app choose different answers, the customer and the business may disagree about the order.|Decide which fields can have several answers and which need just one.
You select standard shipping.|The order records one delivery method. Checkout and the warehouse can now agree.
You choose two departments for a report.|This question allows a list. The app checks both departments and confirms that you may see both.
You rename project 42.|The address tells the app which project to edit. The form supplies only its new title.
101|Apps store information in several places. A database on a server can hold official records. A browser may keep a local copy to help pages load faster or work offline.|A saved copy on your device can be useful even when the service must confirm the current value.
You choose to see recent orders first.|The app turns your choice into an approved sorting rule. An ORM is software that helps the app talk to its database.
You open a membership page after your subscription changes.|The service shows your current plan, replacing an old value the browser remembered.
A team retires an old offline app.|The report records that saved drafts have been removed from Web SQL, an older browser database.
102|Some programs assemble a page from smaller parts. Others calculate an answer using rules. The words a visitor types should stay separate from the instructions those programs follow.|Keep page layouts and calculation rules under the app’s control.
You read a news article.|The site puts the writer’s words in a fixed article layout. Writers supply content without changing how the server builds the page.
You request a travel allowance for two days.|The service chooses the approved travel rule and returns 1,200. You supply the number of days.
103|Email involves several jobs. IMAP helps an app read a mailbox. SMTP helps send mail. Headers are details such as the subject line and sender.|A folder, a delivery address and a subject each have a different purpose.
You open the Returns folder.|The app finds 12 messages in the folder you selected. It keeps the search within that category.
A shop prepares your receipt email.|The service has queued one message for one recipient. It has not confirmed delivery yet.
You save a draft titled March receipt.|The subject stays in a single box. It should never add new instructions about who receives the email.
104|New files can wait in a private holding area while the app checks them. This is called quarantine. A scan can finish, fail or run out of time.|An unfinished safety check is a reason to wait.
A user uploads a small photo file.|It would expand into a very large image. The app stops before it uses too much memory.
You request a link to share your upload.|The file is still in the waiting area. Other people cannot open it yet.
The file scanner runs out of time.|The service says the result is unknown and keeps the file private.
105|A photo can show private details in the picture itself and in extra data saved by the camera. EXIF is a common name for details such as location and capture time.|Think about the original photo, its small previews and the details visible in each copy.
You publish a product photo.|The website removes the saved location from the copy everyone can see.
You open a small preview from a private album.|The site still requires album access. A small image can reveal the same person or place as a large one.
A delivery photo is waiting for approval.|An address is readable on a label in the picture. Removing hidden data would leave those words visible.
106|At checkout, the shop must confirm the price, decide whether a discount applies and connect the money to the right order.|Two orders can cost the same amount. The order number and currency matter too.
You buy two items.|The shop checks its price of 130 rupees each and calculates a total of 260 rupees.
You ask about the welcome reward.|The store remembers you already used it. The reward is available only once.
The shop checks a payment for 500 rupees.|The money matches order 71 and the expected currency. The shop knows which purchase it belongs to.
107|A payment can take time. The bank may send the same update twice, or two parts of a shop may handle it at once. One purchase should still produce one shipment.|Compare what the bank confirmed with what the warehouse actually sent.
You return from the payment page.|The payment company still says pending. The shop waits before sending the order.
The same payment notification arrives again.|The shop recognizes the repeat and creates no new shipments.
Two parts of the store process the same order together.|The order history shows two workers and only one shipment. The shop kept the final action from happening twice.
108|People join a company, change jobs and leave. Provisioning means giving someone the tools and permissions they need. Offboarding includes removing access they no longer need.|A change of role is a reason to remove old permissions as well as add new ones.
A new analyst joins the team.|The account starts with the analyst role and no extra rights from the previous employee.
A buyer moves to the payments team.|The old buying permission is removed as the new payment role is added.
A contractor leaves the company.|The main account is disabled. A separate reporting service still needs attention.
109|A one-time code is a short-lived way to confirm one particular action. A challenge is the request for that proof.|A code should work for the right action, before its deadline and only once.
A text message arrives late.|The code has expired. The service requires a new confirmation.
You confirm your email address.|The app remembers that the email is verified. It still needs a separate approval to change where money goes.
The same confirmation reaches the service twice.|It records a single approval. The first successful use ended the code’s life.
110|Password recovery should help the owner get back in without handing over the whole account to anyone who starts the process.|A password reset should cover one account, one purpose and a short period of time.
You add a new recovery email.|The site lists it as pending. Recovery messages still go only to the confirmed contact.
You open the password reset screen.|You can change the password. You cannot change bank details from that screen.
You finish recovering your account.|Old recovery links are closed and the owner has been notified.
111|MFA means proving who you are in more than one way. For example, you might use a password and a registered device. Changing that device can change who controls the account.|The same sensitive action needs the same protection on the shop and its support portal.
A team reviews a change to employee benefits.|The staff and benefits portals both ask the employee for fresh proof before applying it.
You ask to replace a lost sign-in device.|The change waits until the service can verify you by an approved method.
You use your workplace sign-in to open a sensitive tool.|The tool asks for stronger proof. Signing in elsewhere did not establish everything it needs.
112|SPF is an email rule. It lets a domain owner say which computers may send mail for that domain. The name you see in the From field can be different.|A successful SPF check alone does not confirm the name shown to the reader.
A newsletter arrives from a delivery company.|That company was allowed to send mail for its own domain. The visible sender uses another domain.
A new payroll service sends its first email.|The sender is missing from the approved list. The organization needs to check the change.
Someone forwards a legitimate email.|The sending computer changed, but a trusted digital signature still matches the sender. This helps explain why one check can fail while another passes.
113|TLS protects information while it travels. Older devices, different settings across regions and expired certificates can each stop a secure connection from working.|A replacement certificate helps only after every site that needs it starts using it.
An old reporting device connects to a modern service.|The team records that it still needs older software and plans a replacement.
The company compares the settings in four regions.|Three match its agreed rules. One region still needs an update.
The certificate provider issues a replacement.|Two of the three servers have installed it. The last one still needs work.
114|A format is a pattern for placing words and numbers into a message. Imagine a receipt with blank spaces for the item and price.|A customer’s words belong in a blank space. The app decides how the message is arranged.
You write that a shipment is 90% complete.|The app keeps the percent symbol in your message instead of reading it as a special formatting instruction.
A team translates a message.|The translation expects two values but the app supplies one. The team pauses the release to fix the mismatch.
115|An old link can stop working. It can also start pointing to a website run by someone else. That second problem is easy to miss.|A link that still opens may lead somewhere different from the place you intended.
You follow an old cancellation link.|The site sends you to the new help page. Code 301 means the move is permanent.
A company checks a former partner’s website.|A different owner now controls it. The team removes the link from customer messages.
116|Some services publish a guide to the questions they accept. WSDL describes what a service offers. XSD describes how to arrange the information you send it.|A guide to a service tells you how it works. It does not give permission to see someone’s records.
A shipping company describes its service.|The guide lists parcel tracking. It contains no customer shipment history.
The app asks what belongs in a tracking message.|It needs a parcel number and a status. The format leaves out private staff notes.
A company requests a parcel outside its account.|The message has the right shape, but the parcel belongs to someone else. The service refuses it.
117|SOAP is a structured way for programs to exchange messages. A signature can protect a particular part of the message, much like signing a specific page of a document.|Check which part was signed, who signed it and whether the work has already happened.
A service checks a signed order.|It confirms order 31 is both the order that was signed and the one it used.
A delivery partner sends a signed request.|The signature is genuine. The partner still lacks permission for that action.
A warehouse receives the same signed message again.|The warehouse recognizes the repeat and releases no extra goods.
118|A SOAP message can describe an action in one place and carry the details in another. The service needs them to agree before doing any work.|A service can stop a message if the instructions disagree or the document is too difficult to process safely.
A service compares the action label with the message inside.|They describe different jobs. The service refuses to act until the instructions agree.
A shipment report has many layers of information inside one another.|The reader reaches its limit and stops. Limiting the number of layers helps keep the service available.
119|A service can send a form and several attachments together. MIME describes the separate pieces. MTOM lets a SOAP form point to a file carried alongside it.|Make sure each attachment belongs to the right form and that the whole package can be handled safely.
A claim arrives with two attachment references.|Both point to the same label. The reviewer cannot tell which file belongs where, so the claim waits.
A clinic checks a signed medical summary and a scan.|The summary has passed its check. The attached picture is still waiting, so the clinic holds the file.
An insurance claim includes 42 small files.|Together they are too large to process. The total matters as well as each file.
`.trim()

// Topic card, detection question, routine reply, alert reply and real-world introduction.
const plainTopics=`
Follow a page request from your browser to a website and back.|Did the library get your request, and did it finish the search?|The library found 12 books. Both the website and the service behind it finished their work.|The website got the request, but the book search took too long. The visitor saw an error.|When part of Amazon’s cloud service stopped working, the page used to tell people what had gone wrong also had trouble. An emergency communication tool needs a way to work during an outage.
See how a site recognizes you and what happens when you sign out.|Does the account on the reply belong to the person who signed in?|Account A2 signed in and received its own information.|Account A2 signed in but received a reply for B9. The service said success, even though the names do not match.|GitHub found that two signed-in people could get mixed up in rare circumstances. One person’s browser could be linked to another person’s visit.
Learn how an app keeps your words separate from its instructions.|Did the bookstore read the right records when someone searched for a book?|The bookstore read the product list and found 12 matches.|The bookstore tried to read payment records. The database refused. It returned zero records, so this event shows a blocked read.|The US Federal Trade Commission described how a visitor could read payment card numbers from Guess databases. The case shows why a shop needs to protect both its search function and the data it stores.
Find out who can see a document, change it or approve a payment.|Did viewing a profile accidentally change it?|The app refused a change. The profile stayed the same, as expected.|The app said no to a change, yet the saved profile changed. The team needs to explain the difference.|Facebook found that several mistakes in its profile preview feature could put account access at risk. It temporarily turned off the feature while addressing the problem.
Understand how your browser displays a page and keeps sites apart.|Did the browser run only the code the site expected?|The browser recognized the code and let it run.|The browser stopped unapproved code. That is evidence the rule worked. It does not tell us who added the code.|WordPress fixed a problem in software it uses to handle web pages. A notice about a fix does not tell us whether a particular site was affected in practice.
See how websites handle uploads, downloads and background jobs.|Was the new file checked before other people could open it?|The check finished before the file became available.|People could see the file while the check was still pending. Nobody knows the result yet.|Amazon offers a service that checks new files in online storage and reports its findings. Teams still need to decide when those files can be shared.
Follow a message from one app to another and see what each one may share.|Did the public reply include a private detail?|The reply contains only the public name.|The reply includes an extra private field. Its value is hidden in this example, but the field should have been left out.|Google found that some apps could receive profile details people had shared privately on Google+. Choosing to share with one person did not mean the person wanted an app to receive the information too.
Learn how websites prove their identity and protect information in transit.|Were three different website names checked, or was one name checked three times?|The service checked A, B and C once each.|It checked A three times. The total still says three, but B and C were missed.|Let’s Encrypt reported a mistake in a check used when issuing website certificates. Checking one name several times could leave the other names unchecked.
Read the labels a website sends to tell your browser what it may do.|Will this rule stop unwanted code or only record a warning?|The browser stopped the activity because the rule was switched on.|The site sent a warning-only rule. The browser reported the activity but did not use this rule to stop it.|GitHub described how it changed parts of its website so browsers could follow stricter rules about which code should run.
Understand how everyday design decisions can protect customers.|Was the connection empty before the app handed it to the next job?|There was no reply waiting, so the next job could use the connection.|A reply was still waiting. If the connection is used again too early, the reply could go to the wrong job.|OpenAI traced an outage to a problem with how a software library handled cancelled work. A leftover reply could reach a different request.
Learn how teams agree on what to review and what evidence they need.|Do the reports that were created have a matching activity record?|There are 42 jobs and 42 records. The next question is whether each job has the correct record.|The service created 42 reports but recorded none of them in the expected log. That leaves a gap in the history.|GitHub investigated a problem involving access passes issued to two outside services. The investigation illustrates why companies need to know which partners can access their systems.
Explain a problem clearly and check whether the repair worked.|Did the company get its recent information back when the service restarted?|Four minutes of changes are missing. That is within the company’s 15-minute limit.|The site is back, but 50 minutes of changes are missing. Restoring the site was only part of the job.|GitLab reported losing six hours of some database changes. Other information, including stored code, was unaffected. Teams needed to account for each kind of information separately.
See how shared copies of web pages can affect privacy.|Did a page meant for one person end up in shared storage?|The page stayed out of the shared cache, which is the area for reusable copies.|A private page was saved in a shared area. Further evidence would be needed to say who read it.|Cloudflare describes checking whether a file’s name matches the kind of content a website sends. A mismatch can be a reason to keep that page out of a shared cache.
Learn how browser tabs, stored settings and page updates interact.|What happened when the browser tried to show the summary?|The summary appeared on the page as expected.|The browser rejected a value used to display the summary. A page error can mean a protection worked.|Google explains how browsers can make certain page changes go through an approved process. This helps teams avoid treating ordinary words as active page instructions.
Understand the risks of shared accounts, sign-ins and recovery requests.|Was the team that opened the attachment assigned to this case?|Team A owns the case and opened the attachment.|Team B opened the file. The record shows no permission from Team A. The case owner should check the access history.|Okta reported unauthorized access to customer support files. Reviewing the case records alone missed an important part of the story. File access records supplied more evidence.
See how apps read forms, spreadsheets and text patterns.|Did the new text rule slow down the service?|The older rule handled the work quickly. Only three jobs were waiting.|The same number of requests took much longer. Now 460 jobs are waiting. The timing points to the rule change as something to review.|Cloudflare reported that one rule for checking text used up so much computing power that customers lost service. A small rule can affect a large system.
Find out how files, website settings and retired pages can expose information.|Does a folder marked private actually block public reading?|The folder is marked private and the settings keep it private.|The label says private, but the setting allows public reads. This shows a risk even if nobody has opened the files.|Amazon changed the starting settings for newly created storage folders to make accidental public sharing less likely. Older folders still needed separate attention.
Learn why repeated clicks, outside code and busy services need safeguards.|Did a second attempt create a second purchase?|Two attempts produced one purchase. The shop recognized the repeat.|Two attempts produced two purchases for one intended order. The team needs to check the customer’s account.|Shopify described how it keeps a record of payment requests so it can recognize a repeated attempt and avoid charging for the same purchase twice.
Meet the teams and computer systems behind a website.|If the main service stops, can staff still reach the people they need?|The usual service is down, but the backup contact method works.|Both contact methods are unavailable. Staff may be unable to tell customers what is happening.|Atlassian reported losing important contact information during an outage. Missing contact details made it harder to reach the customers who needed help.
Learn what travels with a web request and why forms check your answers.|How much of the previous page address reached the next website?|The next site received only the website’s main address.|The next site also received the page name and extra details from its address. Those details can contain private information.|Mozilla explained a change to Firefox that usually sends less of the previous page’s address when a person visits another website.
Understand how information is written, checked and kept private.|Did private information get removed before the system saved a log?|The system spotted a private field and removed it before saving the record.|The system spotted the private field but saved it in readable form. The team needs to protect those existing records.|Twitter reported a bug that put readable passwords in an internal activity log before its usual protection happened. Even temporary copies can matter.
Learn which services an app uses and how teams track changes.|Does the software offered to users match the version the team approved?|The team approved version 4.2 and users are offered 4.2.|The team approved 4.2 but the download points to 4.3. The team needs to account for that change.|GitHub described a separate permission for changing which version of a software package a label points to. Publishing a package and choosing its default version are different decisions.
See how small settings affect what a website shares and how it runs.|Why was a file with 30 settings rejected when the limit was 50?|The 30 settings take up 30 rows, so the file fits.|The same settings appear twice. That makes 60 rows and the service refuses the oversized file.|Cloudflare reported an outage after a change in database permissions produced repeated entries in a settings file. The file grew too large for the system reading it.
Follow an account from registration to sign-out and recovery.|Does the public reply tell strangers who has an account?|The two sample users receive the same message. Their account status stays private.|One reply says the account is unknown. The different wording gives away whether an account exists.|OWASP explains why a website should show the same message when anyone asks to reset a password. Even confirming that someone uses the site can give away private information.
Understand the digital passes that apps use to sign you in and share data.|Did the app receive permission to change something it only needs to read?|The app can read the project, which is exactly what it needs.|The app can also change the project. The records show no changes, but the extra permission still matters.|GitHub introduced more precise controls for digital access passes so people could choose a particular account and limit what the pass could do.
See how two parts of a website can read the same information differently.|Do the shop and the payment service agree on the price?|The shop says 80 rupees. The payment record says 8,000 paise. Both mean the same price.|The shop says 80 rupees, but the payment record says 80 paise. That is only 0.80 rupees. The units got mixed up.|Stripe explains how it converts newer replies into the format expected by older apps. Changes in format matter because programs may interpret the same information differently.
Learn how shops check files and avoid sending orders twice.|Did the shop receive two messages or ship two packages?|The same message arrived twice. The shop sent one package.|The same message arrived twice and the shop sent two packages. One purchase should have led to one shipment.|Stripe explains that an automatic payment update can arrive more than once. A shop needs to remember what it already did for an order.
Explore how a service can help you recover an account safely.|Did staff confirm the owner’s identity before replacing a sign-in method?|The identity check finished before the replacement.|The replacement is complete, but the identity check is still pending. The order of those steps matters.|GitHub described a reminder asking people to check their second sign-in method after setting it up. Finding a mistake early can prevent a future lockout.
Learn how companies check email senders, connections and retired links.|Did the email checks confirm the name the reader sees?|A valid signature matched the sender’s domain. That was enough for this message to pass the sender check.|One signature was valid, but it belonged to another domain. Neither available check matched the visible sender.|Google explains how bulk email senders should connect their proof of identity to the domain people see in the From line.
See how services exchange business documents and attachments.|Was the service unreachable, or did it reject an old message format?|The service received a message in the current format and accepted it.|The service answered. It said the sender used a retired format. That is different from the service being offline.|Salesforce publishes dates for retiring older versions of its business messaging service. An older customer app can stop working when its version is retired.
`.trim()
