# Job App Filler

Chrome extension that saves your job-application profile and fills form fields on job application pages. You can use a **floating button** on the page or **Fill in** from the popup.

## How to use

1. **Load the extension** (developer mode)
   - Open `chrome://extensions`
   - Turn on **Developer mode**
   - Click **Load unpacked** and select the `job-app-filler` folder

2. **Save your profile**
   - Click the extension icon to open the popup
   - Fill in your name, email, phone, location, LinkedIn, education, work eligibility, etc.
   - Optionally **upload a resume** (PDF or DOC) so the extension can try to attach it to resume-upload fields
   - Click **Save profile**

3. **Fill applications**
   - **On job sites** (LinkedIn, Indeed, Greenhouse, Lever, Workday, etc.): a **“Fill with Job App Filler”** button appears at the bottom-right when the page looks like a job application. Click it to fill the form and attach your resume if you saved one.
   - **On any other site**: open the extension popup once so the script loads; the same floating button will appear. Or click **Fill in** in the popup.

## Job application detection

The extension shows the floating button when:
- The URL looks like an application (e.g. `/apply`, `application`), or
- The page has a resume/CV file upload field, or
- The page has several typical application fields (e.g. email + phone + name).

On **LinkedIn, Indeed, Greenhouse, Lever, Workday, SmartRecruiters, iCIMS, Glassdoor, ZipRecruiter, Wellfound**, the script loads automatically. On other sites, open the popup once on that tab to load the script and show the button.

## Resume upload

- In the popup, use **Upload resume** to store one PDF or DOC file (saved in the extension’s local storage).
- When you click the floating button or **Fill in**, the extension tries to attach that file to resume/CV file inputs it finds on the page.
- **Note:** Some sites block programmatic file attachment for security. If the resume isn’t attached, use the site’s file picker manually.

## Permissions

- **activeTab** – access only the tab you’re on when you use the extension
- **storage** – save profile (sync) and resume (local)
- **scripting** – inject the fill script when needed
- **content_scripts** on common job-board domains so the floating button can appear there automatically

## Notes

- If **Fill in** fails, refresh the application page and try again.
- Forms inside iframes may not be filled (main frame only).
- For multi-step applications, click the button or **Fill in** on each step.
