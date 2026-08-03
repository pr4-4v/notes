// This section helps you set up tasks based on your calendar.
// Add a calendar to the .env file to proceed, or just remove this script entirely to prevent your calendar events in Day Planner.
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
		// Back up original calendars
		const originalCalendars = icsPlugin.data.calendars || [];
		
		// Inject .env into plugin dynamically (required to use compiled functions)
		icsPlugin.data.calendars = [{
			icsUrl: calendarSource,
			icsName: "Schedule",
			options: {
				includeEventEndTime: true,
				icsName: false
			}
		}];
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
				scheduleList = `[ERROR] Network block or invalid URL. Check your URL again, and open an issue if it's not your fault!`;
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
			const events = await icsPlugin.parseICS(icsData, now);
			
			// Format and store
			if (events && events.length > 0) {
				// Sort chronologically
				scheduleList = events
					.sort((a, b) => a.utime - b.utime)
					.map(e => `- [ ] ${e.time} ${e.summary}`)
					.join("\n");
			} else {
				scheduleList = "go touch some grass (you're free! for today...)"
			}
		}
	} else {
		scheduleList = `HOW DARE YOU UNINSTALL THE ICS PLUGIN! INSTALL IT!\n# NOW!\nwell it's either that or the .env configuration missing.`;
	}
} catch(e) {
	// Error handling... Yes I let you handle them =P
	scheduleList = `[ERROR] Failed to fetch calendar ${e.message}.\nCommon fixes: Turn on the internet. If that doesn't work, maybe try understanding the message?`
}