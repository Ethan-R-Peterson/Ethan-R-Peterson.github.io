# Ethan Peterson portfolio

This is the source for **https://ethan-r-peterson.github.io/**. The homepage is `index.html` at the repository root. Photos, videos, CSS, and JavaScript are in `assets/`. The site is static, so no build command or Jekyll installation is needed. The `.nojekyll` file tells GitHub Pages to publish the files as they are.

## Preview on your computer

From this repository folder, run:

```sh
python3 -m http.server 8000
```

Open **http://localhost:8000/** in a browser. Press `Ctrl+C` in the terminal to stop the server.

## Publish with GitHub Pages

1. Review your local changes with `git status`. Commit and push the site to this repository's `main` branch:

   ```sh
   git add README.md index.html assets .nojekyll
   git commit -m "Update portfolio site"
   git push origin main
   ```

   This stages the homepage and its supporting files. If you changed other files that should be published, stage them too. If `git status` lists a deletion you did not intend, leave it unstaged. If Git says there is nothing to commit, your current files may already be committed; run `git push origin main`.

2. On GitHub, open the **Ethan-R-Peterson/Ethan-R-Peterson.github.io** repository. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** as the source. Select **main** and **/(root)**, then click **Save**.
4. Watch the repository's **Actions** tab for the Pages deployment to finish. Then open **https://ethan-r-peterson.github.io/**. The first deployment can take a few minutes.

For later edits, commit and push to `main` again. GitHub Pages republishes the site after each successful deployment. If an update does not appear, check the latest Pages run in **Actions** and reload the page after it succeeds.

## Editing the site

- Edit text, links, and sections in `index.html`.
- Change layout and sizing in `assets/css/main.css`; project video previews and the custom mouse cursor are in `assets/js/main.js`.
- Add site images to `assets/images/` and videos to `assets/videos/`, then link them with paths relative to `index.html`, such as `assets/images/photo.jpg`. File names are case sensitive on GitHub Pages.
- The three project cards currently link to Ethan's GitHub profile. Replace each `.project-card-link` URL in `index.html` with its specific project repository URL when ready.

The internship thumbnail opens the Google Slides presentation. The contact icons link to GitHub, `ethpet@umich.edu`, and LinkedIn.
