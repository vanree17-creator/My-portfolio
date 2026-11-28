# Clinical Medicine Portfolio

Same system as Evance's portfolio: plain HTML, CSS and JavaScript, nothing to install.
Open `index.html` in a browser to see it.

## Files

| File | What it does | Edit it? |
|------|--------------|----------|
| `contents.js` | **All the text**: name, bio, experience, skills, education, research, links | **Yes, the only file you edit** |
| `assets/` | Photo (`photo.jpg`, already cropped face to chest) and CV | Yes |
| `index.html` | Page structure (8 tabs) | No |
| `main.js` | Puts the text from `contents.js` on the page, typing + tab animations | No |
| `style.css` | Medical colours (white, teal, soft blue) and layout | Only to change the design |

## Tabs

Home (split screen: intro + heartbeat animation left, photo right) · About · Experience (timeline) ·
Skills · Education (with Licences and Memberships) · Research & Outreach (with filter buttons) · Videos (YouTube links or mp4 files) · Contact

## How to fill it in

1. Open `contents.js`. Every text in `[square brackets]` is a placeholder: replace it, keep the quotes `"..."`.
2. Add an item (a job, a certificate, a research project): copy one `{ ... }` block and paste it after a comma.
3. New photo: save a tall (portrait) photo as `assets/photo.jpg`.
4. CV: save it as `assets/CV.pdf`, then set `cv: "assets/CV.pdf"`.
5. Change colours: edit the lines at the top of `style.css` (`--teal`, `--teal-dark`, `--blue`).

**Common mistake:** a missing comma `,` between items, or a deleted quote `"`. If the page goes blank, check the line you just edited.
