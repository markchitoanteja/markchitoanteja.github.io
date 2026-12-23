# Kuya Mark Wi-Fi

## Purpose

This project is the public website and a set of local business tools for Kuya Mark Wi-Fi. The homepage presents the business profile, installation gallery, internet plans, technical services, contact channels, and registration information. A browser-only FAQ chatbot answers basic questions using information hardcoded in JavaScript. Separate client-payment, administrative ledger, invoice, and receipt pages are included; the chatbot does not read payment records.

## Run locally

Open `index.html` in a browser, or serve the repository with a local static server. For example:

```powershell
python -m http.server 8000
```

The homepage HTML, styles, and scripts are local. Bootstrap, Bootstrap Icons, jQuery, and Google Fonts are loaded from CDNs.

## Homepage features

- Responsive company profile with a project gallery, internet plans, technical services, contact channels, and registration information.
- In-page FAQ chatbot for basic questions about the owner, location, services, plans, billing, and contact details.
- Chatbot knowledge is hardcoded in [`chatbot.js`](./chatbot.js). It runs in the visitor's browser, sends no messages to a server, and does not use payment records.
- Bootstrap navigation, keyboard-operable chat, and accessible live responses.

The assistant uses simple keyword matching, not an online AI model. It answers from the JavaScript knowledge object; update that object when the corresponding public business details or internet plans change.

## Screenshot

Homepage:

![Kuya Mark Wi-Fi homepage](./screenshots/homepage.png)

Services:

![Kuya Mark Wi-Fi services](./screenshots/services.png)

## Project files

- [`index.html`](./index.html) — company homepage and chat interface.
- [`index-style.css`](./index-style.css) — homepage styles and responsive layouts.
- [`index-script.js`](./index-script.js) — homepage navigation, animations, and certificate viewer.
- [`chatbot.js`](./chatbot.js) — hardcoded company FAQ knowledge and chat behavior.
- `client-payments.html`, `admin-ledger.html`, and `internet-payments.json` — separate payment management tools and data.
- `invoice/` and `gcash-transactions-receipt/` — printable business documents.

## Updating chatbot information

Edit the `companyKnowledge` object near the top of `chatbot.js` to update owner, location, service, plan, billing, registration, or contact information. Keep its published details in sync with the homepage.
