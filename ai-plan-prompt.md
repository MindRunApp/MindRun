# MindRun AI Plan Generator

Use this prompt with an AI assistant to create a starter plan. Export a full .zip backup before importing: import replaces current app data, and standalone .json plans do not include profile photos. Import from Settings → Privacy & Data → Import Backup.

If you paste your own exported mindrun_backup.json into your prompt, keep every extra field it contains unchanged. Ask the assistant to output raw valid JSON only, with no Markdown fences or commentary.

## Copyable prompt and starter JSON

The JSON below is a safe starter structure. Ask the assistant to fill goals and dailyTasks for your priorities while preserving every other field and its type. Use UUIDv4 strings for IDs. A linked task's linkedMilestoneId must match its parent goal ID; use null when unlinked. Goal dates use epoch milliseconds. The noteTemplates list contains eight reflection starters.

~~~json
{
  "app": "MindRun",
  "backupVersion": 16,
  "exportedAtMillis": 0,
  "goals": [],
  "milestoneCategories": [
    {
      "id": "STUDY",
      "name": "Study",
      "emoji": "📚",
      "isDefault": true
    },
    {
      "id": "FITNESS",
      "name": "Fitness",
      "emoji": "💪",
      "isDefault": true
    },
    {
      "id": "CAREER",
      "name": "Career",
      "emoji": "💼",
      "isDefault": true
    },
    {
      "id": "PERSONAL",
      "name": "Personal",
      "emoji": "🌱",
      "isDefault": true
    },
    {
      "id": "OTHER",
      "name": "Other",
      "emoji": "✨",
      "isDefault": true
    }
  ],
  "dailyTasks": [],
  "todoListEnabled": true,
  "todoOptInPromptShown": true,
  "todoLists": [
    {
      "id": "my_tasks",
      "name": "My Tasks",
      "sortOrder": "MY_ORDER"
    }
  ],
  "todoItems": [],
  "brainDumpItems": [],
  "loggedDates": [],
  "frozenDates": [],
  "streakFreezes": 0,
  "perfectWeekDays": 0,
  "termsAcceptedVersion": 1,
  "uiStyle": "DEFAULT",
  "themeMode": "SYSTEM",
  "themeId": "monochrome",
  "isDarkMode": false,
  "isCustomTheme": false,
  "customPrimaryHex": "#60A5FA",
  "customAccentHex": "#38BDF8",
  "customDarkSurfaceStyle": "CHARCOAL",
  "useMaterialYou": false,
  "privacyScreenEnabled": false,
  "profileName": "",
  "profileAboutMe": "",
  "showProfileAboutMe": true,
  "showProfileDob": true,
  "showProfileZodiac": true,
  "compactNavBar": false,
  "notes": {},
  "noteTemplates": [
    {
      "id": "daily-reflection",
      "title": "Daily Reflection",
      "prompt": "What felt meaningful today? What would I like to carry into tomorrow?"
    },
    {
      "id": "gratitude",
      "title": "Gratitude",
      "prompt": "What are three small things I appreciated today?"
    },
    {
      "id": "wins",
      "title": "Small Wins",
      "prompt": "What did I finish or move forward, even a little?"
    },
    {
      "id": "mind-dump",
      "title": "Clear the Mind",
      "prompt": "What is taking up space in my thoughts? What can wait?"
    },
    {
      "id": "learning",
      "title": "What I Learned",
      "prompt": "What did I learn about myself or my work today?"
    },
    {
      "id": "tomorrow",
      "title": "Plan for Tomorrow",
      "prompt": "What is one useful next step for tomorrow?"
    },
    {
      "id": "energy",
      "title": "Energy Check-In",
      "prompt": "What gave me energy today? What drained it?"
    },
    {
      "id": "kindness",
      "title": "A Note to Myself",
      "prompt": "What would a kind and practical response to today sound like?"
    }
  ],
  "notificationsEnabled": true,
  "reminderEnabled": false,
  "streakReminderEnabled": false,
  "reminderHour": 21,
  "reminderMinute": 0,
  "hapticsEnabled": true,
  "soundEffectsEnabled": true,
  "completionSoundPreset": "SOFT_CHIME",
  "milestoneCelebrationSoundSplit": true,
  "feedbackPromptShown": false,
  "unwindLockEnabled": false,
  "focusAutoDnd": false,
  "focusDurationMinutes": 25,
  "focusIntervalChimeMinutes": 0,
  "ambientNoiseMode": "OFF",
  "ambientNoiseVolume": 0.45,
  "gentleStreakMode": false,
  "oneThingModeEnabled": false,
  "adhdFriendlyMode": false,
  "categoriesMinimized": false,
  "collapsedCategoryIds": [],
  "streakHeaderMinimized": false,
  "settingsMinimalMode": true,
  "tabOrder": [
    "MILESTONES",
    "DAILY_TASKS",
    "TODO_LIST",
    "UNWIND"
  ],
  "defaultStartTab": "MILESTONES",
  "displayMotionMode": "FLUID_120HZ",
  "pageTransitionStyle": "SLIDE",
  "focusByDate": {},
  "subsByDate": {},
  "focusHours": {}
}
~~~

### Goal and task fields

- Each goal has id (UUIDv4), title, days, targetEpochMillis, createdEpochMillis, durationType (DAYS), durationValue, subs (id, title, done), checkIns (object), isAccomplished (false), focusMinutes (0), category (STUDY, FITNESS, CAREER, PERSONAL, or OTHER), activeDays ([1,2,3,4,5,6,7]), isArchived (false), isPaused (false), and totalPausedMillis (0).
- Keep all five category records and emojis shown above; each has isDefault true.
- Each daily task has id (UUIDv4), title, category, subTasks (id, title), completedDates (array), subTaskCompletionsByDate (object), linkedMilestoneId, milestoneBonusPercent (2), and energyLevel (LOW, MEDIUM, or HIGH).

## Prompt to give your assistant

Create a practical starter plan for my goals and routines using the schema and defaults above. Choose a small number of specific milestones and manageable daily tasks based only on the goals I provide. Give every goal, sub-milestone, task, and sub-task a UUIDv4 ID. Use valid epoch milliseconds for goal dates, supported category and energy values, and link tasks only to an existing goal ID. Keep every supplied default and type intact. Do not add fields or invent personal details. Return raw valid JSON only, with no Markdown fences, explanation, or comments.