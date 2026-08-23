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
	
	:: Add and commit
	git checkout nightly
	git add -A
	git commit -m "Nightly: %date% %time%"
	
	:: Push and switch branches
	git push -u origin nightly
	:: git checkout main
	
	echo.
	echo Backup completed at %date% %time%
) > "%LOG_FILE%" 2>&1

exit