@echo off
SETLOCAL EnableDelayedExpansion

:: Set log file
SET "LOG_FILE=%~dp0nightly.log"

:: Start logging
(
	echo Backup started at %date% %time%
	echo.
	
	:: Prepare directory
	cd /d "D:\College\Notes"
	git config --global --add safe.directory D:/College/Notes
	
	:: Set SSH and login
	set GIT_SSH_COMMAND=ssh -i D:\\.useroot\\.ssh\\id_ed25519_pr4-4v
	git config --local user.name "pr4-4v"
	git config --local user.email "297937084+pr4-4v@users.noreply.github.com"
	
	:: Add and commit
	git checkout nightly
	git add -A --dry-run
	git commit -m "Nightly: %date% %time%"
	
	:: SSH Push to pr4-4v account
	git push -u git@github.com:pr4-4v/notes.git nightly
	
	:: Cleanup
	git checkout main
	
	echo.
	echo Backup completed at %date% %time%
) > "%LOG_FILE%" 2>&1

exit