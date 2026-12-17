# Your engineering portfolio — setup guide

## 1. Install in your existing GitHub repository

1. Keep a backup of your current working website (commit existing work or copy its files outside your repo). Do not remove the hidden `.git` folder.
2. Unzip portfolio-website.zip in Finder. Open the extracted `portfolio-website` folder. Copy its **contents**, not the entire enclosing folder, into your existing local `melissa` repository. Replace same-named HTML, CSS and JS files if prompted. Keep any original assets you added separately. The archive does not contain `.git`.
3. Open your existing repository in VS Code, right-click `index.html` and Open with Live Server. Test Home, Projects, each project, Experience, About, Beyond Engineering and Contact.
4. Save everything, run `git status`, then `git add .`, `git commit -m "Migrate Canva portfolio to multipage website"`, and `git push origin main`. Check GitHub Actions for deployment. Your project URL remains https://themellyg.github.io/melissagonzalez/.

## 2. Edit the pages

Every page is independent HTML. `style.css` is shared; `script.js` handles the carousel and videos. To copy code manually, open any HTML file in the extracted folder in VS Code, press Cmd+A and Cmd+C, and paste it into the matching file in your existing repo. Project pages are in `projects/`. Top-level pages use `assets/images/…`, project pages use `../assets/images/…`. All links are relative, so they work under the GitHub repository path. The nav markup is repeated on each HTML page; if you rename a nav item, change it across all pages.

## 3. Add photos

The extracted images are already named and included. They come from your uploaded PDF and may be less sharp than your originals. Replace a JPG with a better original using the same filename and format to avoid changing code. Or add a new image and edit the `src`, link `href`, `alt` text and caption. All public repository files are public; review drawings, team photos and research content before pushing. No phone number was included. Your personal email and LinkedIn are on Contact; remove email if you prefer not to expose it publicly.

New images to add when available: wax printer prototype, CAD assembly, thermal model geometry, mesh, temperature plot and melt fraction plot, and a photo of the actual robot arm. Three neutral SVG placeholders are used now. For example, add `assets/images/wax-printer.jpg` and replace `wax-printer.svg` with `wax-printer.jpg` in `index.html`, `projects.html`, and `projects/wax-printer.html` (both href and src). Repeat for wax-fea and robot-arm; if a name appears on a slide, update that slide too.

## 4. Add YouTube videos

Open each video in YouTube, copy its share URL, then get the 11-character ID. For `https://www.youtube.com/watch?v=ABCdef12345`, `https://youtu.be/ABCdef12345`, or `https://www.youtube.com/shorts/ABCdef12345`, the example ID is `ABCdef12345`. Replace `REPLACE_ME` in each page's `data-video-id="REPLACE_ME"` with the actual ID, not the whole URL. No video IDs could be extracted from the PDF. The player appears automatically when the ID is valid. Videos must permit embedding and cannot be private. Unlisted is fine, but not private.

Video slots: `projects/robot-car.html` (wall follow, low tower capture), `projects/stirling-engine.html` (conversational programming, Mastercam milling), `projects/robot-arm.html` (Waldo dancing), `projects/wind-up-crab.html` (exploded view).

## 5. Customize the homepage

Open `index.html`, find `class="slide"` to edit or reorder the featured projects. Keep the first slide visible (no `hidden` attribute) and other slides hidden in the source; JavaScript switches them. Change `6000` in `script.js` to change the rotation interval in milliseconds. The carousel has manual navigation, pause and reduced-motion handling.

## 6. Add another project

Duplicate a file in `projects/` and rename it, then change the title, headings, descriptions, images and metrics. Add a card to `projects.html` by copying an existing `<a class="project-card">…</a>` block and changing its link and text. Optionally add a slide to `index.html`.

## 7. Review before publishing

Verify all content, especially current student status and individual contributions to team projects. The existing PDF was used for older project details. The wax printer/FEA and experience pages are starter drafts from prior discussions, not independently verified; add the actual approved data and images. The 154 RPM turbine number is a prediction, not a measured full-scale result. The $690 Van Pelt figure is team revenue, not profit. The Marina reference art is omitted until you add an actual robot photo; the design inspiration remains in the text. Resume download is intentionally not linked until you provide a public-safe PDF. Add newer projects (micro-drone, suspension bridge, balloon payload, etc.) when you have approved content. The site includes no external framework or build step.
