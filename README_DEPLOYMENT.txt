EEG825 RESULTS - VERCEL HOBBY DEPLOYMENT

THIS PROJECT
- One Vercel project contains the static frontend and the backend API.
- public/ contains index.html, styles.css, and script.js.
- api/result/[matricNo].js is the Node.js serverless endpoint.
- data/results.xlsx is included in the API function bundle; it is NOT in public/.
- The lookup remains matriculation-number-only, matching the original application.
- The API returns only the nine fields displayed by the frontend.

BEFORE DEPLOYING
1. Keep the GitHub repository PRIVATE. The workbook contains identifiable student examination records.
2. Extract this ZIP.
3. Create a private GitHub repository under your personal GitHub account (not a GitHub organisation, for Hobby plan compatibility).
4. Upload the CONTENTS of the EEG825_RESULTS_VERCEL folder to the repository root. Do not upload the enclosing folder as an extra nested level.
5. Confirm that package.json, vercel.json, api/, data/, and public/ are all at the repository root.

IMPORT INTO VERCEL
1. Sign in at https://vercel.com/dashboard.
2. Select Add New -> Project.
3. Import the private GitHub repository.
4. Framework Preset: Other.
5. Root Directory: ./
6. Build Command: leave empty / override and leave empty if Vercel prompts for a build command.
7. Output Directory: public (this is also specified in vercel.json).
8. Install Command: npm install (or leave the default if Vercel detects it).
9. Deploy.

AFTER DEPLOYMENT
1. Open the Vercel-provided HTTPS URL and confirm the EEG825 results page loads.
2. Test a known matriculation number privately using the page.
3. Test an invalid matriculation number and confirm the page reports that no result was found.
4. The API route format is https://YOUR-VERCEL-DOMAIN/api/result/MATRIC_NUMBER.
5. Do not share a real student's result URL or matriculation number in public screenshots or messages.

IMPORTANT PRIVACY NOTE
The user has chosen to retain matriculation-number-only lookup. Therefore, anyone who knows or guesses a matriculation number may request that student's result. The API returns only the nine fields shown on the page, but those fields remain personal examination information. Keep the GitHub repository private and do not move data/results.xlsx into public/.

PLAN NOTE
Vercel Hobby is free and intended for personal, non-commercial use. It has monthly usage limits. Confirm that the use of this student-results application fits Vercel's current Hobby terms and usage limits before deployment. See https://vercel.com/docs/plans/hobby.

TECHNICAL NOTE
The original Express server is converted to a Vercel Node.js Function. Vercel runs the API as a serverless function; it is not a permanently running Express server. The Excel workbook is read from the function bundle and cached in memory for reuse within a warm function instance.
