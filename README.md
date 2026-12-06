# Ethan Peterson portfolio

This repository contains the static homepage served by GitHub Pages. The page is `index.html`; its styles, script, photos, and videos are under `assets/`. The `.nojekyll` file makes GitHub Pages publish these files directly. No build command is needed.

## Preview and publish

Open `index.html` locally, or run `python3 -m http.server 8000` here and visit `http://localhost:8000`. Commit the changes and push to the branch configured as the Pages source in the repository settings. This edit has not been pushed.

## Finish the placeholders

- **Overwatch Imaging:** The internship description is based on the supplied retrospective; edit it in `index.html` if you want different emphasis. The logo files remain in `assets/images/` but are not displayed.
- **Internship presentation:** The experience thumbnail links to the Google Slides presentation. Its image is a smaller web copy of `assets/images/internship_retrospective_thumbnail.png`.
- **Projects:** Each `.project-card` has a GitHub profile link as a working fallback. Replace its `.project-card-link` `href` with the project repository URL. Update the title and short description in each card.
- **Project videos:** All three cards now have videos. Their GitHub repository links and short descriptions can still be customized.
- **Contact links:** The Get in Touch icons link to Ethan's GitHub, university email, and LinkedIn.

The custom dot-and-circle cursor appears for mouse users; touch screens retain their normal pointer behavior.

The Girona MOV source was converted to a smaller MP4 for web playback. The original remains outside this repository in `my_stuff/cave_stuff/`.
