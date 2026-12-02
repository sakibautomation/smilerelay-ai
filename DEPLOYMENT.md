# SmileRelay AI Website

Standalone website for **https://smilerelayai.com** and the SmileRelay AI dental-clinic communication business.

The public demo enquiry form is provided by **Zoho Forms**. Submitted enquiries are emailed to **support@smilerelayai.com**. Do not include patient information in form submissions.

## Publish to GitHub Pages

1. In this repository, go to **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**. Choose **main** and **/(root)**, then save.
3. Wait for the GitHub Pages preview at `https://sakibautomation.github.io/smilerelay-ai/`.
4. In **Pages → Custom domain**, enter **smilerelayai.com** and save.
5. At Hostinger DNS, add the GitHub Pages records shown by GitHub. **Do not delete or modify the Zoho MX, SPF, DKIM, or verification TXT records**; those are required for business email.
6. Enable **Enforce HTTPS** once GitHub issues the certificate.
7. Test the Zoho form on desktop and mobile, and verify that a submission reaches the SmileRelay AI inbox.
8. After the live site is accessible, verify the domain in Google Search Console and submit `https://smilerelayai.com/sitemap.xml`.

The chatbot on the homepage is a scripted demonstration and **does not** book appointments, send real WhatsApp messages or handle clinical issues.


## Floating business assistant

The sitewide widget uses a local, bilingual FAQ by default. It does not transmit chat text, store conversation history across reloads, or collect patient details. Its booking button opens the existing Zoho business enquiry section. The older dental concept demo remains separate.

### Optional real AI activation (not deployed yet)

Use a Cloudflare Workers **Free** account, not a paid plan. Review current Workers AI quotas and provider privacy terms before deploying. Do not add a billing method or upgrade without owner approval. Install Node.js and run from the repository's `chat-worker` directory:

```sh
npx wrangler login
npx wrangler deploy
```

This requires the site owner's authenticated Cloudflare account. The Worker has an AI binding, request size limits, an approximate per-IP rate limit, restricted CORS and no application message logging. CORS is not authentication; verify free-tier quota enforcement before public activation. Copy the resulting HTTPS workers.dev URL. Test from the actual website origin, including Arabic, irrelevant prompts, pricing, rate limits and errors. Confirm the AI provider's handling and retention of chat requests; update privacy.html to disclose Cloudflare AI processing and any applicable consent requirements **before** activation. Set the empty `endpoint` constant in the floating assistant section of script.js to that URL and commit. If unavailable, the widget explicitly falls back to guided FAQ replies. Never embed an API key in public JavaScript. No patient data should be entered.

To disable AI, clear the endpoint constant; the local assistant continues to work. The current deployment is GitHub Pages; adding the Worker files does not itself deploy the Worker.
