# Weekly guide update

The McPherson University SIWES guide is maintained in `app/resources/mcu-siwes-guide-2027/page.jsx`. Its source-checking procedure is the project skill at `.agents/skills/weekly-siwes-guide-review/SKILL.md`.

## Schedule it in ChatGPT desktop

Open the `silverlink` project in the ChatGPT desktop app, choose **Scheduled** → **New task**, and use the project folder as the task's working directory. Set it to run every Monday at 9:00 AM Africa/Lagos. Use a new worktree so an unattended review does not mix with in-progress edits. Keep the computer powered on and ChatGPT desktop running for the scheduled run.

Use this task instruction:

> `$weekly-siwes-guide-review` Review the Silver Link McPherson University SIWES Placement Guide for this week. Check each listed opportunity against its official employer or ITF source, update statuses and stated deadlines only when directly supported, and add only useful new official SIWES routes. Update the review date only after checking the sources. Preserve the independent-resource disclaimer and safety guidance. Do not apply, contact employers, send email, or publish anything. Work in a new worktree. Summarize status changes, official source links, inaccessible sources, files changed, and anything that needs human confirmation.

Review the first few task runs before relying on the cadence. The task should produce a proposed repository change for review; it should not be treated as an official vacancy feed or as confirmation from McPherson University.

ChatGPT Scheduled tasks created on the web cannot work directly in a local folder. Use the desktop app's project-scoped task for local repository edits. Scheduled tasks also require the computer and app to be available for local work. See [Scheduled tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt) and [Scheduled tasks](https://learn.chatgpt.com/docs/automations?surface=app) for current setup details.
