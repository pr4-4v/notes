<%*
// This section dictates how the daily files are created. This is a template.
// I'd prefer it if you didn't remove this section, but totally up to you.

// Fetch date and time
const now = window.moment();
const year = now.format("YYYY");
const month = now.format("MMM");
const day = now.format("DD");
const today = now.format("DD MM YYYY");

// Paths
const yearFolder = `Tasks/${year}`
const monthFolder = `${yearFolder}/${month}`;
const dayFile = `${monthFolder}/Day ${day}`;

// Folder & File creation
// Year folder
if (!(await tp.file.exists(yearFolder))) {
	await app.vault.createFolder(yearFolder);
}
const yearFile = `${yearFolder}/${year}.md`;
if (!(await tp.file.exists(yearFile))) {
	await app.vault.create(yearFile, `# ${year}\n\n[[Archive.base]]`);
}

// Month folder
if (!(await tp.file.exists(monthFolder))) {
	await app.vault.createFolder(monthFolder);
}
const monthFile = `${monthFolder}/${month}.md`;
if (!(await tp.file.exists(monthFile))) {
	await app.vault.create(monthFile, `# ${month} ${year}\n\n[[${year}]]`);
}
-%>
<%*
// This section dictates how the Notes section gets filled up.
// This code will fill it up with notes written today.
// Feel free to modify or remove it as you see fit.

// Notes list
const files = app.vault.getMarkdownFiles();
const createdToday = files.filter(f => {
	// If the file was created today (include)
	let created = (window.moment(f.stat.ctime).format("DD MM YYYY") === today);
	// If the file's name != this file (exclude)
	created &&= (f.name !== `Day ${day}.md`);
	// If file is under folder Tasks/ (exclude)
	created &&= !f.path.startsWith("Tasks/");
	
	return created;
});
const notesList = createdToday.length > 0
	? createdToday.map(f => `- [[${f.basename}]]`).join("\n")
	: "You wrote nothing today? slacker.";
-%>
<%*
// This section helps you set up tasks based on your calendar.
// Add a calendar to the .env file to proceed, or just remove this script entirely to prevent your calendar events in Day Planner.
// Note: For this code to be possible, I used a modified version of the ICS plugin. It is MIT Licensed. Here's the repo: https://github.com/open-horizon-labs/obsidian-ics
// For the code I wrote, it's in: https://github.com/pr4-4v/obsidian-ics
// Feel free to modify or remove it as you see fit.

let scheduleList = "";
try {
	// Imports
	const icsPlugin = app.plugins.getPlugin('ics');
	const fs = require('fs');
	const path = require('path');
	
	// Fetch calendar source file / link
	const vaultPath = app.vault.adapter.getBasePath();
	const env = path.join(vaultPath, '.env');
	let calendarSource = "";
	
	if (fs.existsSync(env)) {
		// Read the content
		const envContent = fs.readFileSync(env, 'utf-8');
		// Loop through lines
		for (const line of envContent.split('\n')) {
			// If the line is found, write the link to calendarSource
			if (line.startsWith('ICS_SECRET=')) {
				calendarSource = line.split('=')[1].trim();
				break;
			}
		}
	}
	
	// If the plugin and source exist
	if (icsPlugin && calendarSource) {
		let icsData = "";
		
		// Separate fetching for links and source files
		if (calendarSource.startsWith('http://') || calendarSource.startsWith('https://')) {
			try {
				// Fetch
				const response = await requestUrl({ url: calendarSource });
				if (response.status === 200) {
					icsData = response.text;
				} else {
					scheduleList = `[ERROR] Try turning on the internet... Error: ${response.status}`;
				}
			} catch(e) {
				scheduleList = `[ERROR] Network block or invalid URL. Check your URL again, and open an issue if it's not your fault! ${e}`;
			}
		} else {
			const icsPath = path.isAbsolute(calendarSource)
				? calendarSource
				: path.join(vaultPath, calendarSource);
			
			// Read .ics file
			if (fs.existsSync(icsPath)) {
				icsData = fs.readFileSync(icsPath, 'utf-8');
			} else {
				scheduleList = `[ERROR] Provided .ics path doesnt exist: ${calendarSource}`;
			}
		}
		// Parse .ics file
		if (icsData) {
			const events = await icsPlugin.getEventsFromICS(icsData, now.format("YYYY-MM-DD"));
			console.log(events);
			
			// Format and store
			if (events && events.length > 0) {
				// Sort chronologically
				scheduleList = events
					.sort((a, b) => a.utime - b.utime)
					.map(e => `- [ ] ${e.time} - ${e.endTime} ${e.summary}`)
					.join("\n");
			} else {
				scheduleList = "go touch some grass (you're free! for today...)";
			}
		}
	} else {
		scheduleList = `HOW DARE YOU UNINSTALL THE ICS PLUGIN! INSTALL IT!\n# NOW!\nwell it's either that or the .env configuration missing.`;
	}
} catch(e) {
	// Error handling... Yes I let you handle them =P
	scheduleList = `[ERROR] Failed to fetch calendar ${e}.\nCommon fixes: Turn on the internet. If that doesn't work, maybe try understanding the message?\nOn another note, if you encounter an error which isn't your fault, open an issue at [pr4-4v/notes](https://github.com/pr4-4v/notes) thank you!`;
}
-%>
###### [[<%month%>]]
---
## Notes
<%notesList%>

## Tasks
- [ ] Task

## Schedule
<%scheduleList%>