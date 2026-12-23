# Kuya Mark Wi-Fi

## Purpose

This project is a small web presence for Kuya Mark Wi-Fi. Its homepage introduces the company, explains its internet and Piso Wi-Fi installation services, and provides a simple way to get answers to common questions. The repository also contains separate client-payment and administrative ledger pages; the homepage chatbot does not read or expose payment records.

## Run locally

Open `index.html` in a browser, or serve the repository with a local static server. For example:

```powershell
python -m http.server 8000
```

The homepage uses local HTML, CSS, and JavaScript. Google Fonts are an optional external font source; the page falls back to system fonts if they are unavailable.

## Homepage features

- Responsive company landing page with company overview and service descriptions.
- In-page FAQ chatbot for basic questions about Kuya Mark Wi-Fi and its services.
- Chatbot knowledge is hardcoded in [`chatbot.js`](./chatbot.js). It runs entirely in the visitor's browser, sends no messages to a server, and does not use payment data.
- Accessible navigation, keyboard-operable chat, and reduced-motion support.

The assistant uses simple keyword matching, not an online AI model. It only answers from the information included in its JavaScript knowledge object. Contact details, service locations, and prices are not published or invented.

## Screenshot

Homepage:

![Kuya Mark Wi-Fi homepage](./screenshots/homepage.png)

Services:

![Kuya Mark Wi-Fi services](./screenshots/services.png)

## Project files

- [`index.html`](./index.html) — company homepage and chat interface.
- [`index.css`](./index.css) — homepage styles and responsive layouts.
- [`chatbot.js`](./chatbot.js) — hardcoded company FAQ knowledge and chat behavior.
- `client-payments.html`, `admin-ledger.html`, and related files — separate payment management pages.

## Updating chatbot information

Edit the `companyKnowledge` object near the top of `chatbot.js` to update the owner description, company summary, service details, or contact response. Only add details that the business has confirmed.
