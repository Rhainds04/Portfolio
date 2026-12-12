# Project posts

Each project is one `.json` file in this folder, listed in `index.js`.

To add a project:
1. Run the site on your PC (`npx expo start --web`), go to Projects and click **+**.
2. Fill in the form, then click **Download** (or **Copy**).
3. Save the file here as `<id>.json`.
4. Add `require('./<id>.json'),` to the list in `index.js`.
5. Put the project's images in `public/projects/<id>/` (e.g. `cover.png`).

Status: `planned` (shows on the Future page), `in-progress` or `done`.
Dates: `YYYY-MM-DD` (or `YYYY-MM`). Leave `endDate` as `null` if it's not finished.
