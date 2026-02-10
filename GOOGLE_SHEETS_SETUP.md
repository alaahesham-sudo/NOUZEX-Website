# Google Sheets Integration Setup

This guide will help you set up Google Sheets integration for the Contact and Careers forms.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "NOUZEX Website Submissions"

## Step 2: Set Up the Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. Delete any default code in the editor
3. Copy the entire contents of `GOOGLE_APPS_SCRIPT.js` from this project
4. Paste it into the Apps Script editor
5. Click **Save** (💾) and give your project a name (e.g., "NOUZEX Form Handler")

## Step 3: Deploy as Web App

1. Click on **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
3. Configure the deployment:
   - **Description**: "NOUZEX Form Handler v1"
   - **Execute as**: "Me" (your email)
   - **Who has access**: "Anyone" (this is required for the API to work)
4. Click **Deploy**
5. **IMPORTANT**: Copy the **Web App URL** that appears - you'll need this for the next step
6. Click **Done**

## Step 4: Authorize the Script

1. The first time you run it, you'll need to authorize it
2. Click **Authorize access**
3. Choose your Google account
4. Click **Advanced** → **Go to [Project Name] (unsafe)** (this is safe, it's your own script)
5. Click **Allow**

## Step 5: Configure Your Next.js App

1. Create a `.env.local` file in the root of your project (if it doesn't exist)
2. Add the following line:
   ```
   GOOGLE_SCRIPT_URL=YOUR_WEB_APP_URL_HERE
   ```
   Replace `YOUR_WEB_APP_URL_HERE` with the Web App URL you copied in Step 3

3. Restart your Next.js development server for the changes to take effect

## Step 6: Test the Forms

1. Test the Contact form at `/contact`
2. Test the Careers form at `/careers`
3. Check your Google Sheet - you should see new rows being added with:
   - **Contact sheet**: Timestamp, Name, Email, Company, Phone, Country, How did you hear about us, Department, Service/Reason, Message
   - **Career sheet**: Timestamp, Name, Email, Phone, Job Title, Experience, Country, How did you hear about us, Resume/CV Link, Cover Letter

## Troubleshooting

### Forms not submitting?
- Check that `GOOGLE_SCRIPT_URL` is set correctly in `.env.local`
- Make sure the Web App is deployed and set to "Anyone" access
- Check the browser console for errors
- Check the Apps Script execution log: **Executions** in the Apps Script editor

### Data not appearing in sheets?
- The script will automatically create sheets named "Contact" and "Career" if they don't exist
- Make sure the script has permission to edit the spreadsheet
- Check the Apps Script execution log for errors

### Timezone issues?
- The script uses Cairo time (UTC+2) for timestamps
- You can modify the `getCairoTime()` function in the script if you need a different timezone

## Notes

- The script automatically creates the sheets with proper headers if they don't exist
- All timestamps are in Cairo time (UTC+2)
- The script handles both Contact and Career form submissions
- Make sure to keep your Web App URL secure and don't commit it to version control
