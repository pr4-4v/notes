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
###### [[<%month%>]]
---
## Notes
<%notesList%>

## Tasks
- [ ] Task