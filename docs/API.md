# SmartWays website: form API

The website has three forms. Each one sends its data with an HTTP `POST` to an address you choose:

| Form | Page | Variable | Default address |
|---|---|---|---|
| Request a Quote (RFQ) | `/request-a-quote` | `VITE_RFQ_ENDPOINT` | `{VITE_API_BASE_URL}/rfq` |
| Contact | `/contact` | `VITE_CONTACT_ENDPOINT` | `{VITE_API_BASE_URL}/contact` |
| Newsletter | footer, every page | `VITE_NEWSLETTER_ENDPOINT` | `{VITE_API_BASE_URL}/newsletter` |

**While no address is set, the forms go to HubSpot** (SmartWays Group account, portal 7935202):

| Form | HubSpot form | HubSpot contact properties |
|---|---|---|
| RFQ | SmartWays, Request a Quote | email, firstname, lastname, company, phone, industry, message |
| Contact | SmartWays, Contact | email, firstname, lastname, company, phone, message |
| Newsletter | SmartWays, Newsletter | email, plus the consent |

* Everything without its own property goes to `message`, one `Label: value` line per answer.
* Files are not sent to HubSpot: the visitor is asked to email them to the right mailbox.
* **The site's domain must be listed in HubSpot > Settings > Tracking code > Advanced tracking.** Otherwise HubSpot answers "success" but puts the submission in the form's Spam tab ("Unregistered Site Domain").

Setting one of the addresses below replaces HubSpot for that form.

The code is in `src/lib/api.ts`. The questions for each form are in `src/data/forms.ts`.

## 1. Setting the addresses

Set the variables in **Netlify > Site configuration > Environment variables**, then start a new deploy (the values are read when the site is built). For local tests, copy `.env.example` to `.env`.

```
VITE_API_BASE_URL=https://api.example.com/v1
```

or one address per form:

```
VITE_RFQ_ENDPOINT=https://hooks.example.com/smartways/rfq
VITE_CONTACT_ENDPOINT=https://hooks.example.com/smartways/contact
VITE_NEWSLETTER_ENDPOINT=https://hooks.example.com/smartways/newsletter
```

These values are visible in the browser. Do not put a secret key in them: protect the receiving side with CORS, rate limiting and the honeypot described below.

## 2. Request format

* **Without files:** `Content-Type: application/json`, the body is the JSON object described below.
* **With files** (RFQ, and some contact topics): `Content-Type: multipart/form-data` with
  * a `payload` field: the same JSON object, as text;
  * one `files` field per attached file (max. 15 MB per file, checked in the browser).

The site sends `Accept: application/json`, with no cookies and no authentication header.

### Common `meta` block

```json
{
  "form": "rfq",
  "submittedAt": "2026-12-10T13:45:12.345Z",
  "page": "https://smartways-group-test.netlify.app/request-a-quote?category=Pumps%20%26%20Water",
  "language": "fr"
}
```

`language` is the language chosen in the site translator (`en` by default).

### RFQ (`/rfq`)

```json
{
  "meta": { "form": "rfq", "submittedAt": "...", "page": "...", "language": "en" },
  "routing": { "mailbox": "procurement@smartwayscongo.com" },
  "contact": {
    "companyName": "Kamoto Mining",
    "contactName": "Jean Mukendi",
    "businessEmail": "j.mukendi@example.com",
    "phone": "+243 800 000 000"
  },
  "request": {
    "group": "Products & Supply",
    "category": "Pumps & Water",
    "industry": "Mining",
    "deliveryLocation": "Kolwezi",
    "description": "Submersible dewatering pump",
    "quantity": "2",
    "requiredDate": "2027-01-15",
    "technicalStandard": "",
    "comments": "",
    "details": {
      "application": { "label": "Application", "value": "Dewatering" },
      "flowRate": { "label": "Flow rate (m³/h)", "value": "250" },
      "head": { "label": "Total head (m)", "value": "80" },
      "mineSite": { "label": "Mine / site name", "value": "KOV pit" }
    }
  },
  "attachments": ["pump-curve.pdf"]
}
```

* `group`: `Products & Supply`, `Mining Solutions`, `Capabilities` or `General`.
* `category`: the item chosen on the site (e.g. `Pumps & Water`, `Water Management`, `SmartLogistics`), or `General`.
* `details`: the questions specific to that item and that industry. Each key keeps its label, so the data can be shown or emailed without knowing the form.
* Optional fields that were left empty are sent as empty strings (`""`) or left out.

### Contact (`/contact`)

```json
{
  "meta": { "form": "contact", "submittedAt": "...", "page": "...", "language": "en" },
  "routing": { "topic": "mining", "mailbox": "commercial@smartwayscongo.com" },
  "contact": { "name": "Jean Mukendi", "company": "Kamoto Mining", "email": "j.mukendi@example.com", "phone": "+243 800 000 000" },
  "message": "We need a dewatering partner for the rainy season.",
  "details": {
    "mineSite": { "label": "Mine / site name", "value": "KOV pit" },
    "area": { "label": "Area concerned", "value": "Water management" }
  },
  "attachments": []
}
```

Topics (`routing.topic`) and their mailbox:

| topic | Label | Mailbox | Files |
|---|---|---|---|
| `general` | General enquiry | contact@smartwayscongo.com | no |
| `commercial` | Commercial / partnership | commercial@smartwayscongo.com | no |
| `mining` | Mining team | commercial@smartwayscongo.com | no |
| `johannesburg` | Southern Africa Desk | procurement@smartwayscongo.com | no |
| `supplier` | Become a supplier | procurement@smartwayscongo.com | yes |
| `career` | Careers | career@smartwayscongo.com | yes (CV) |
| `finance` | Finance / invoicing | finance@smartwayscongo.com | yes |

A page can open the form on a topic with `/contact?topic=mining`.

### Newsletter (`/newsletter`)

```json
{
  "meta": { "form": "newsletter", "submittedAt": "...", "page": "...", "language": "en" },
  "email": "j.mukendi@example.com",
  "consent": true
}
```

## 3. Expected response

* **Success:** any `2xx` status. Optionally a JSON body with a reference, shown to the visitor:

  ```json
  { "reference": "RFQ-2026-0142" }
  ```

  (`id` is accepted too.)
* **Error:** any other status, optionally with `{ "error": "message" }`. The visitor sees an error and a link to send the same message by email.
* The site stops waiting after 30 seconds.

## 4. Server-side checklist

* **CORS:** allow `POST` and `OPTIONS` from the site's domain (e.g. `https://smartways-group-test.netlify.app` and the final domain), headers `Content-Type` and `Accept`.
* **Honeypot:** the forms contain a hidden `website` field. When a bot fills it in, the site shows "sent" but sends nothing.
* Validate the e-mail address and limit the request size (files: 15 MB each).
* Recommended: forward each request to `routing.mailbox`, store it (CRM, spreadsheet, database) and reply with a `reference`.

## 5. Where the questions are defined

`src/data/forms.ts`:

* `RFQ_PROFILES`: one profile per product category, mining platform and capability: heading, intro, picture, specific questions, upload hint.
* `INDUSTRY_FIELDS`: extra question by industry.
* `CONTACT_TOPICS`: contact topics, mailbox, questions, whether files are allowed.

The links on the site open the right profile: `/request-a-quote?category=Pumps%20%26%20Water&industry=Mining`, `/contact?topic=career`.
