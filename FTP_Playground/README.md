# Secure File Transfer Rehearsal (FTP/SFTP Simulator)

Introduction to Web Development, Spring 2027 · LP4 · standalone package v1.1

## Run locally
Extract the ZIP into a folder. Open index.html in Chrome or another modern browser. Keep index.html, style.css and transfer.js together in the same directory. The app is fully local, with no network requests, external libraries, backend, real server, credentials, storage or installation. The server choices and files are fictional.

## Publish to GitHub Pages
Place the three application files together at the root of your chosen Pages repository or together in the same subfolder of an existing Pages site. README.md is for your own reference. Publish the static files, then visit the published directory (or index.html) to confirm the linked stylesheet and script load. Add the resulting public URL to LP4 resources as **Secure File Transfer Rehearsal – Optional Practice**.

## Test the practice
1. Try FTP (legacy); it is rejected. Try SFTP on the unknown fictional server; it is also rejected.
2. Choose SFTP and training.example.test; connect. Select the three local files.
3. Transfer to scratch; open the simulated website and confirm it cannot find index.html in public_html.
4. Transfer to public_html without preserving relative paths; confirm the homepage loads but its image path fails.
5. Enable Preserve relative folder paths and transfer again. Verify all required paths resolve.
6. Reset; confirm the simulation is disconnected and remote files are cleared.
7. Test at mobile width, with keyboard navigation and with your preferred assistive technology. The app is ungraded and must not replace the real SFTP evidence required by Checkpoint 2.

## Version 1.1
The original v1.0 rehearsal logic is preserved. Its shared stylesheet and component styling are now contained in local style.css, and the HTML uses local paths and English (United States). Focus, mobile widths and form control sizing are improved. This is a static browser exercise, not an FTP/SFTP client or a real server. No credentials should be used. See the instructor's live deployment and accessibility checks before student release.

## Offline validation
The packaged HTML and local asset references were checked, and the unchanged JavaScript passed 11 simulated-DOM interaction tests covering connection failures, transfer selection, wrong destination, missing relative paths, successful verification, disconnect and reset. No real browser render or screen-reader session was possible in the build environment. Please complete the live Chrome, mobile-width, keyboard and accessibility checks after extracting and publishing.
