# Free order inbox in Google Sheets (5 minutes, ₹0)

Every "Get artist-approved quote" request can land as a row in a Google Sheet.

1. Create a Google Sheet called **Quote requests**.
2. Open **Extensions → Apps Script**, delete the sample code and paste:

```javascript
const SECRET = "change-me-to-a-long-random-string";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Received", "Quote ID", "Name", "Phone", "City", "Size", "Shoe source", "Their shoe", "Tier", "Estimate", "Paints", "Needed by", "Notes", "Design link", "Status"]);
  }
  sh.appendRow([d.receivedAt, d.id, d.name, "'" + d.phone, d.city, d.size, d.source, d.shoe, d.tier, d.estimate, d.paints, d.neededBy, d.notes, d.link, "New"]);
  return ContentService.createTextOutput("ok");
}
```

3. Change `SECRET` to a long random string.
4. **Deploy → New deployment → Web app**. Execute as: *Me*. Who has access: *Anyone*. Copy the web app URL.
5. In Vercel → Project → Settings → Environment Variables add:
   - `QUOTE_WEBHOOK_URL` = the web app URL
   - `QUOTE_WEBHOOK_SECRET` = the same secret
6. Redeploy. Submit a test quote from the studio and check the sheet.
