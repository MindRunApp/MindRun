# MindRun v1.1 — Stable

MindRun v1.1 is a 100% offline Android planner with zero `INTERNET` permission. APK size is 3.11 MB.

## What’s New

- **Milestones Grid View & Organization:** Switch between List, 3×3, and 4×4 grid layouts, with an optional 6×6 grid in Settings. Minimize individual or all milestones, group by category when desired, and hide category badges. Category grouping is off by default.
- **Priority System:** Set optional High, Medium, and Low priorities, sort by priority, and customize priority colors across Milestones, Daily Routine, and To-Do List.
- **Overhauled Drag-and-Drop Reordering:** Rebuilt hold-to-drag reordering across Lists, Milestones Grid View, and Reorder Milestones.
- **Minimal Streak Mode & Scoping:** The streak box appears on Milestones by default. Configure its scope in Settings with a smart start-page prompt. The Minimal Streak Mode pill logs today’s streak first when tapped. Earn one Streak Shield every 14 streak days.
- **Daily Routine Upgrades:** Rename subtasks inline, expand or minimize all in Default Tonal and Crisp Sea, and use the slimmer optional completion bar. Expand and collapse animations are faster.
- **To-Do & Itinerary Improvements:** Set task colors in the standard To-Do view. Date and Time have separate sections and clear buttons. Metadata badges wrap to fit, and dragging Itinerary tasks syncs same-day reminder times.
- **Unwind Notes:** The notes editor now has Undo and Redo. The calendar and search bar layout is cleaner.
- **Settings, Navigation & Polish:** Minimal Settings is the default, with Profile first under General. The Minimal Bottom Navigation Bar is easier to reach. Crisp Sea shows sub-milestones with inline tick and X buttons. Dialogs are wider and responsive, typography and empty states are refined, and Archive and Trophy Room are separate. Trophy Room appears exclusively at the bottom-start of Milestones.

## Bug Fixes & Privacy

- **Itinerary Reminders:** Fixed edits silently clearing reminders set on a different date.
- **Focus and Reminder Fixes:** Added Android 12+ exact alarm support (SCHEDULE_EXACT_ALARM) with a fallback for To-Do and Focus Timer reminders. Fixed switching Focus Timer goals while paused.
- **Photo and Backup Changes:** Migrated EXIF handling to androidx.exifinterface and added Android 12+ dataExtractionRules alongside allowBackup="false".
- **Settings and Backup Fixes:** Fixed the keyboard opening automatically in Settings, orphaned Daily Routine links after deleting a single milestone, and the risk of an ANR during the onStop() flush. JSON backup parsing now skips malformed or blank-title entries.
- **Feedback and Updates:** Feedback links and emails now include version 1.1. Settings → About includes a Check for updates row.

## Verification & Checksums

- File: `MindRun-v1.1.apk`
- Size: 3,258,717 bytes (3.11 MB)
- SHA-256: `f066f97e3825efe79bd949021bb7ec0d63421d6cf73dfec11cb18fa9572eb162`
- Cloud backup is disabled with `allowBackup="false"` and Android 12+ `dataExtractionRules`.

## Upgrade Note

Export a local .zip backup in Settings → Privacy & Data before updating from v1.0.

---

## Previous release · MindRun v1.0 — Stable

The first stable release of MindRun brings offline-first planning and focus tools together in a lightweight Android app.

## Included

- Milestones with sequential sub-milestones, categories and progress tracking
- Daily tasks, streaks and Home Screen widgets
- Optional classic to-do list
- Focus timer with synthesized Brown and Pink noise and optional interval chimes
- Unwind journal with local calendar and reflection templates
- Light and dark themes, color accents, and Default Tonal or Crisp Sea layouts
- Local .zip backups with media and .json plan export/import with safer rollback recovery

MindRun requests no internet permission. No account is required. Automatic cloud backup is disabled.

## APK verification

- File: MindRun-v1.0.apk
- Size: 3,044,550 bytes (3.04 MB)
- SHA-256: 981F6C20EB7A23A7D976131EBA68EE867A8F758DFF48E3D54EB3148497450091

## Updating from beta

Beta users can install this release over their current version if it was signed with the same key. Export a .zip backup first.