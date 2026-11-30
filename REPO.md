# Student GitHub Guide — Animal Genetics and Breeding Studio

This guide explains how to push updates to GitHub and keep your live study companion website running smoothly.

---

## 🌟 The Daily 1-Click Workflow

You do **NOT** need to use the terminal or memorize git commands.

Whenever you finish adding lessons, quiz questions, or notes:
1. Double-click **`1-CLICK-PUSH-TO-GITHUB.bat`** in the project folder.
2. The script will automatically:
   - Generate the SHA-256 site version and stamp the asset URLs.
   - Synchronize your latest changes into the pristine `repo/` mirror.
   - Stage all modified files.
   - Create a timestamped commit.
   - Push to `origin main` at GitHub.
3. Your live site will automatically update within 1–2 minutes!

---

## 📦 What is the `repo/` Folder?

The `repo/` directory is an exact, pristine mirror of your root application.
It contains a copy of the website files, including the generated `version.json`.

Use `repo/` when:
- Uploading files via GitHub web interface drag-and-drop.
- Sharing the website with friends or professors on a USB drive.

---

## Website versions

The one-click uploader and local mirror scripts generate `version.json` automatically. If Pages publishes directly from `main` and you commit with GitHub Desktop, run `node tools/build-version.js` first and include the generated changes in the commit.

For automatic generation on every push to `main`, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. The included workflow generates the version and deploys the resulting site.

Open tabs check the site version on load, focus, reconnect, and every two minutes. When a new version is ready, the app shows an updating notice and reloads the current page. Saved progress, notes, bookmarks, and settings stay in browser storage.
