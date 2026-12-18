<div align="center">
  <img src="assets/logo.png" alt="MindRun logo" width="112">
  <h1>MindRun</h1>
  <p><strong>Offline goals, habits &amp; deep focus.</strong><br>A lightweight, offline-first personal planner for Android.</p>
  <p><a href="https://mindrun.pages.dev/">Full standalone website</a> · <a href="https://mindrunapp.github.io/MindRun/">GitHub Pages landing page</a> · <a href="https://tally.so/r/OQzeA7">Quick feedback form</a> · <a href="https://github.com/MindRunApp/MindRun/issues/new/choose">GitHub issues</a> · <a href="https://github.com/MindRunApp/MindRun/releases/latest">Download v1.0 APK</a></p>
</div>

MindRun brings milestones, daily tasks, a focus timer and a private journal together in one local-first app. It requests no internet permission and needs no account.

## Download

- **Stable v1.0:** [Latest release](https://github.com/MindRunApp/MindRun/releases/latest)
- **Optional:** if you use the third-party Obtainium app for APK updates, add https://github.com/MindRunApp/MindRun under **Add App → App Source URL**.
- **Install note:** Android may show a standard prompt when installing an APK obtained outside an app store. Verify the checksum and review permissions after installation.

## Screenshots

| Milestones | Daily tasks preview | Unwind journal | Focus timer | Profile preview |
|---|---|---|---|---|
| ![Milestones and progress](assets/mockups/shot-01-milestones.jpeg) | ![Daily tasks preview](assets/mockups/shot-02-daily-routine-preview.jpeg) | ![Unwind journal](assets/mockups/shot-03-unwind-journal.jpeg) | ![Focus timer](assets/mockups/shot-04-focus-timer.jpeg) | ![Profile preview](assets/mockups/shot-05-profile-preview.jpeg) |

Some preview images show upcoming v1.1 additions, including the Daily Routine label and profile banner. v1.0 uses the Daily Tasks label and the feature list below describes this stable release.

## Features in v1.0

- **Milestones & sub-milestones:** sequence steps, filter categories and track visual progress.
- **Daily tasks & streaks:** daily check-ins, streak tracking and Home Screen widgets.
- **Optional to-do list:** classic list style for quick everyday tasks.
- **Focus timer & soundscapes:** timed sessions, synthesized Brown and Pink noise, and optional interval chimes.
- **Unwind journal:** local calendar, daily notes and starter reflection templates.
- **Themes & UI styles:** light/dark modes, color accents, Default Tonal and Crisp Sea layouts.
- **Local backups:** export and restore full .zip backups with media or lightweight .json plans, with safer rollback recovery on .json imports.

## Privacy

- MindRun requests no INTERNET permission. Confirm this under Android App Info → Permissions.
- No accounts, ads or analytics.
- Automatic cloud backup is disabled (allowBackup="false"). Data stays on your device unless you manually export it.
- **Development transparency:** AI tools assisted with coding and copy during development, but the app itself runs 100% offline with zero built-in AI services, zero cloud connections, and no internet permission.
- This binary-only repository contains compiled APK releases, documentation and issue tracking; it has no app source.

## Verify the APK

File: MindRun-v1.0.apk  
Size: **3,044,550 bytes (3.04 MB)**  
SHA-256: **981F6C20EB7A23A7D976131EBA68EE867A8F758DFF48E3D54EB3148497450091**

~~~powershell
Get-FileHash MindRun-v1.0.apk -Algorithm SHA256
~~~

~~~sh
shasum -a 256 MindRun-v1.0.apk   # macOS
sha256sum MindRun-v1.0.apk       # Linux
~~~

## AI starter plan

Use the [MindRun AI Plan Generator prompt](ai-plan-prompt.md) to draft milestones and daily tasks. Export a .zip backup before importing; importing replaces current data, and standalone .json plans do not include profile photos.

## Feedback

Use the [quick feedback form](https://tally.so/r/OQzeA7) for a short note, or [open a GitHub issue](https://github.com/MindRunApp/MindRun/issues/new/choose) to report a problem or suggest a feature.

## Issues

Share a bug or idea using [Bug report](https://github.com/MindRunApp/MindRun/issues/new?template=bug_report.md) or [Feature request](https://github.com/MindRunApp/MindRun/issues/new?template=feature_request.md). Please do not attach personal backup files; they may contain private notes.

