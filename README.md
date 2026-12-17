<h1 align="center">
  <img src="./alien.svg" width="36" alt=""> WebSec Atlas
</h1>

<p align="center">
  <strong>An interactive field guide to website and web API security.</strong><br>
  Follow a request through the logs, interpret an alert and compare your conclusion with a published case.
</p>

<p align="center">
  <a href="https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/"><strong>Live demo</strong></a> &nbsp;·&nbsp;
  <a href="https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#detections">Web cases</a> &nbsp;·&nbsp;
  <a href="https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#checks">Test cases</a> &nbsp;·&nbsp;
  <a href="https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#labs">Playground</a> &nbsp;·&nbsp;
  <a href="#run-locally">Run locally</a>
</p>

![WebSec Atlas pixel art of a developer overlooking a purple city skyline at night](./city.png)

<p align="center">
  <strong>180 lessons</strong> &nbsp; · &nbsp; <strong>497 test cases</strong> &nbsp; · &nbsp; <strong>8 interactive labs</strong> &nbsp; · &nbsp; <strong>159 references</strong>
</p>

## Start with the beginner view

Every note opens in **Beginner** unless you previously chose **Detailed** in that browser. The two views share bookmarks, notes and completion history.

- Read [your first web request](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/0). Open **New to HTTP? Learn the terms** for a quick explanation of the words on the page.
- Choose an example. Read what someone asked for and what the app said back. Expand the HTTP message to connect the explanation to the original example.
- In a detection note, compare **Routine** with **Alert**. Each has a short explanation of what changed.
- Switch to **Detailed** for the full technical explanations and examples. You can change back on any note.

## Read the same request before and after a fix

Open [Web cases and detections](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#detections). Choose **Problem** or **After the fix** in any case. Compare the response status, headers and returned values. Highlights mark the changed response lines. The short explanation points out what changed and what the team can confirm in its records.

| What would a customer notice? | Case | Source |
| --- | --- | --- |
| A search for a lamp includes private information | [Search results](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/133) | [FTC and Guess](https://www.ftc.gov/news-events/news/press-releases/2003/06/guess-settles-ftc-security-charges-third-ftc-case-targets-false-claims-about-information-security) |
| A checkout produces two receipts for one payment | [Payment retry](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/163) | [Shopify Engineering](https://shopify.engineering/building-resilient-graphql-apis-using-idempotency) |
| A recovery page discloses who has an account | [Password recovery](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/175) | [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) |

The sources document incidents, product decisions and guidance. WebSec Atlas created the fictional HTTP messages for these cases. The separate **Published HTTP examples from MDN** section shows selected lines from six documented exchanges. Each excerpt links to its full source.

## Follow a request through the application

The reader has **467 distinct fictional HTTP exchanges**. All 347 concepts have a matching request and response. Each of the 30 detection walkthroughs adds a routine exchange and an alert exchange. The 30 web cases each add two replies to the same everyday request.

1. Open [second-order SQL injection](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/8/7/http). The service returns 202 and a job number. The reading note explains which work is still pending.
2. Select another concept in **HTTP examples**, or search for a route such as **/monthly-reports**. A link icon opens a specific exchange, and **Copy** saves the displayed request and response to your clipboard.
3. In [the database permission walkthrough](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/132), switch between **Routine** and **Alert**. Follow request C2 across the log records and the HTTP response.

The fictional exchanges are static, use an example host and omit authentication details. No requests are sent. Events outside HTTP, including failed TLS handshakes, use a separate illustrative monitoring or audit response. For HTTP semantics and message formatting, see [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) and [RFC 9112](https://www.rfc-editor.org/rfc/rfc9112.html).

## Compare types and examples

Across 30 topics, all 120 core notes now include expandable explanations. The 347 illustrative scenarios are fictional. Open several together to compare their causes and the safeguards that fit each one. Printing a note includes every example.

- [SQL injection](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/8) groups nine terms by how information appears, when a value becomes part of SQL and which part of a statement changes. Search for **second-order SQL** to open the matching panel.
- [Cross-site scripting](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/16) follows a saved project title to explain how stored and DOM-based XSS can overlap.
- [Cache poisoning and deception](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/50) compares the wrong shared response with a private response that should never have been shared.

Use **Compare logs** and **Real-world HTTP case** to continue to the related topic’s detection walkthrough and sourced case. The existing web notes keep their IDs, bookmarks and progress.

## Read an alert in one minute

Open the [detection index](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#detections) or select **Detection** on any topic card. Search by company, topic or log field and filter by the kind of event you want to study.

1. Open [A write during a read-only preview](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/134) under **Access Control**.
2. Choose **Routine**. The policy denies a write and the audit record confirms the profile stayed unchanged.
3. Select **Alert**. The policy still says deny. The audit record now shows a profile change. The highlighted field is the reason to investigate.
4. Review possible explanations, answer the knowledge check and open the [related example from Facebook](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/135).

All log records, labels, timestamps and comparison outcomes are fictional teaching examples. They use a simplified format and do not represent a particular vendor’s logs. The 30 real-world notes link to original incident reports, regulatory announcements, engineering articles or platform documentation.

| Explore another question | Detection | Real-world context |
| --- | --- | --- |
| Did a denied read expose any records? | [Database audit events](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/132) | [FTC and Guess](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/133) |
| What happens to a pending response when work is cancelled? | [Connection cleanup](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/146) | [OpenAI](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/147) |
| Did a payment retry create a second purchase? | [Business effects](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/162) | [Shopify](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/163) |

## Try the payment lab

**A payment provider sends the same confirmation three times. How many orders should ship?**

Open the [payment confirmation lab](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#lab/7) and watch **Fulfillments queued** as you change the controls.

1. Leave **Browser message** set to **Payment successful**. With no verified provider event, the order stays on hold.
2. Set **Provider event** to **Payment captured** and **Delivery attempts** to **Three times**. The service queues one fulfillment.
3. Choose **Amount mismatch**. The provider reports ₹750 for an ₹800 order, so the service holds it for review.

The first decision checks whether the payment is valid. The second makes sure a retry cannot ship the order twice. That second property is called **idempotency**.

[Read the lesson](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#note/107) · [Edit the JSON exercise](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#practice/107)

## Explore the atlas

| If you want to… | Start here |
| --- | --- |
| Learn a concept | Browse [30 topics](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#home), from HTTP fundamentals to web API design. Each topic includes four core notes, one detection walkthrough and one real-world example. Every note has a knowledge check. |
| Practice a decision | Compare the baseline and variation in [120 guided exercises](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#practice). Edit one field, predict the result and run the model locally. |
| Work through a syllabus | Follow [Basics](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#workbook) or [Advanced](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#workbook/advanced) and track 210 study items. |
| Review a security control | Open a [test case](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#checks) to see the expected behavior, evidence to review and a related exercise. |
| Check the underlying guidance | Browse the [reference library](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#resources) for standards, developer documentation and OWASP guidance. |

**Search tip** — Press <kbd>/</kbd>, <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to search across the atlas. Try `JWT`, `CORS` or a case ID such as [API-023](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#checks/API-023).

### Checklist coverage

| Platform | Checks | Selected topics |
| --- | ---: | --- |
| [Web](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#checks/web) | 446 | Authentication, sessions, access control, input handling, payments |
| [API](https://websec-atlas-rfr.relaxedmerit65.chatgpt.site/#checks/api) | 51 | SOAP, XML schemas, message integrity, replay protection, attachments |

Related checks can share a lesson. Checkmarks record study progress. All simulations use fictional data and run in the browser without sending requests to a target application.

## Run locally

Extract the ZIP or clone this repository, then open [`index.html`](./index.html) in a modern browser. Keep the files together. The app uses HTML, CSS and vanilla JavaScript with no build step or package installation.

For a consistent local address, run either command from the folder containing `index.html` with Python 3 installed.

**Windows**

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

**macOS or Linux**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Press <kbd>Ctrl</kbd> + <kbd>C</kbd> in the terminal to stop the server.

> [!TIP]
> Lessons, exercises, artwork and fonts are bundled for offline use. External reading links need internet access. The browser stores progress, bookmarks and personal notes separately for each site address. Use **Progress and settings → Export notes** to save your journal as Markdown before clearing browser data.

## Project guide

| Files | Purpose |
| --- | --- |
| [`index.html`](./index.html) · [`app.js`](./app.js) | Page structure, navigation, search, quizzes and saved progress |
| [`notes.js`](./notes.js) · [`workbook.js`](./workbook.js) · [`supplement.js`](./supplement.js) | Lesson content, study paths and additional web topics |
| [`cases.js`](./cases.js) · [`practice.js`](./practice.js) | Sample inputs, decision rules, comparisons and retests |
| [`labs.js`](./labs.js) | Interactive simulations and controls |
| [`checklist.js`](./checklist.js) · [`checklist.css`](./checklist.css) | Test cases, platform filters and checklist layout |
| [`resources.js`](./resources.js) | Core reference directory |
| [`plain-data.js`](./plain-data.js) · [`plain.js`](./plain.js) · [`plain.css`](./plain.css) | Beginner introductions, examples, takeaways, terms and reading preferences |
| [`exchange-data.js`](./exchange-data.js) · [`exchanges.js`](./exchanges.js) · [`exchanges.css`](./exchanges.css) | HTTP examples, reader, search and display |
| [`guide.js`](./guide.js) · [`guide.css`](./guide.css) | Explanations, fictional examples, defensive guidance, search and print support |
| [`webcases.js`](./webcases.js) · [`webcases.css`](./webcases.css) | Web scenarios, before and after comparisons and published HTTP excerpts |
| [`detections.js`](./detections.js) · [`detections.css`](./detections.css) | Source links, fictional event pairs, case notes, quizzes and index |
| [`verify.cjs`](./verify.cjs) | Optional checks for the lesson order, examples, log pairs and checklist links |
| [`style.css`](./style.css) · [`icons.js`](./icons.js) | Responsive layout, animation and pixel art |

### Verify your copy

From the repository root, run `node verify.cjs` with Node.js 22 or newer. The checks run offline. Node.js is optional for readers.

### Contributing

Found an unclear explanation or a missing case? Open an issue with the lesson title or case ID, the expected behavior and a supporting reference. Use fictional examples and leave private data out of reports.

When adding lessons, preserve existing IDs so bookmarks and progress still resolve. Run both exercise presets, check the linked note and confirm that the new entry appears in search.

---

Built with [Inter](./Inter-OFL.txt) and [Space Grotesk](./SpaceGrotesk-OFL.txt). Both font licenses are included in the repository.

The HTTP excerpts from Mozilla Contributors are credited in each example. The cited MDN pages cover [200](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/200), [201](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/201), [202](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202), [304](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/304), [409](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409) and [503](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/503). The excerpts omit some headers and bodies and are shared under [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/).
