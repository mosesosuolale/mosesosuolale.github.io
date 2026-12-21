# One-on-One booking setup (free)

This uses a Google Sheet, Google Calendar, Gmail, and a Google Apps Script Web App. There is no paid host and no API key on the public site.

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the default `Code.gs` contents with [`Code.gs`](./Code.gs) from this folder and save.
3. In the Apps Script editor, click **Services +**, add **Google Calendar API**, and keep the identifier `Calendar`. If Google asks, enable the Calendar API for the Cloud project.
4. Click **Deploy → New deployment → Web app**. Set **Execute as** to **Me**, and **Who has access** to **Anyone**. Authorize the Sheet, Calendar, and email prompts, then copy the Web App URL.
5. Paste that URL into `ONE_ON_ONE_WEBHOOK_URL` near the top of `script.js`, commit, and publish the site. Until that URL is pasted, the modal still works and hands the visitor a pre-filled email or WhatsApp message.
