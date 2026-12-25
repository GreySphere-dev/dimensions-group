# Form backend setup (Google Sheet + Apps Script)

The enquiry form on the Contact page posts to a Google Apps Script Web App. Each submission:

1. is saved as a row in a Google Sheet, on an **Enquiries** tab (created automatically). The "Type of enquiry" column says whether it is general, about a venture, a collaboration or media,
2. emails the owner a notification (hit Reply to answer the person directly),
3. emails the person who submitted an automatic confirmation.

## One-time setup (about 10 minutes)

1. Sign in to the Google account that should own the responses (ideally the Dimensions Group account).
2. Create a new Google Sheet, for example "Dimensions Group — Website Enquiries".
3. In the Sheet: **Extensions ▸ Apps Script**.
4. Delete the sample code, paste the whole of `Code.gs`, and save.
5. At the top of `Code.gs`, check `SETTINGS`:
   - `OWNER_EMAIL`: who gets the notifications (leave empty to use the deploying account; separate several with commas).
   - `REPLY_TO`: where replies to the auto-email go (`info@thedimensionsgroup.com`).
   - `SITE_URL`: the live site address, once you know it.
6. Pick `testSetup` in the function dropdown and click **Run**. Approve the permissions (Sheets and Gmail sending). You should see a test row in a new **Enquiries** tab and get both emails. Delete the test row afterwards.
7. **Deploy ▸ New deployment ▸ type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
8. Paste that URL into `assets/js/config.js`:
   ```js
   window.DG_CONFIG = { FORM_ENDPOINT: "https://script.google.com/macros/s/XXXX/exec" };
   ```
9. Open the site, submit one enquiry for each of the four topics, and check the Sheet and both inboxes.

## Updating the script later

After editing `Code.gs`, use **Deploy ▸ Manage deployments ▸ ✏️ Edit ▸ Version: New version ▸ Deploy**. This keeps the same URL. Choosing "New deployment" instead creates a new URL, which you would then have to update in `config.js`.

## Good to know

- **Email limits:** a free Gmail account can send about 100 emails a day through Apps Script; Google Workspace allows about 1,500. Each submission sends 2 emails.
- **Sender address:** emails come from the account that deployed the script, shown with the name "Dimensions Group". Replies to the auto-email go to `REPLY_TO`.
- **Spam:** the form has a hidden honeypot field. Bots that fill it in get a fake "success" and nothing is stored or emailed.
- **Formula safety:** values starting with `= + - @` are stored as plain text, so they can't run as spreadsheet formulas.
- **Personal data (DPDP Act):** the Sheet holds personal data. Share it only with people who need it, and delete rows when someone asks.
- **Opening the `/exec` URL in a browser** should show `{"ok":true,...,"status":"running"}`. That confirms the deployment is live.
