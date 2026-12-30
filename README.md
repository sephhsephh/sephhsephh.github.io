# sephhsephh.github.io

Joseph Elton P. Estilo's developer portfolio: <https://sephhsephh.github.io>. Plain HTML, CSS and JavaScript with no build step. Pushing to the `gh-pages` branch publishes it.

## For AI assistants: updating a project

The owner works on each project in its own AI chat. When they send this link, or ask you to update their portfolio, they want the project you are working on with them updated on this site.

You already know the project, so do the work without asking them to explain it. Update only that project's section. Ask before pushing.

| Project | `id` in `projects.js` |
|---|---|
| Panglaw | `panglaw` |
| Alamat Defense | `alamat-defense` |
| Pets Have Jobs?! | `pets-have-jobs` |
| Pluriox | `pluriox` |
| LuminaAI | `luminaai` |
| Nine Worlds Below | `nine-worlds-below` |

If your project isn't listed, see [Adding a new project](#adding-a-new-project). If you can't tell which project they mean, ask.

### Steps

1. **Get a fresh copy** in a temporary folder, so chats working at the same time don't overwrite each other:
   ```
   git clone --depth 1 https://github.com/sephhsephh/sephhsephh.github.io.git
   ```
   No terminal or push access? Write the finished `projects.js` entry, list the files that go with it, and give both to the owner.
2. **Compare** the project's entry in `projects.js` with the project as it is now: its changelog, commits, docs, trailers and screenshots. Look for new features, numbers that are out of date, and better media.
3. **Edit** that one entry, and the project's card in `index.html` if the card changed too.
4. **Check** it with `node tools/check.mjs --stamp`, and fix every `ERROR`. `--stamp` also updates the `?v=` file versions in `index.html`, so visitors never get the new page with an old saved script.
5. **Preview** it: run `python -m http.server 8765` in the folder, then open `http://localhost:8765/#project-<id>` on a desktop size and a phone size.
6. **Show the owner** what changed, with screenshots if you can, and ask if you may push.
7. **After they say yes**, commit, run `git pull --rebase`, run the check with `--stamp` again (commit `index.html` if it changed), and push to `gh-pages`. It is live in a minute or two. Open the live page and confirm it.

### Rules

- **Only true things.** Take facts and dates from the project itself. Never invent numbers, dates, player counts, awards, quotes or roles. Leave out what you can't confirm.
- **Everything here is public**, including the full git history. Never add keys, tokens, private code, computer file paths, or other people's names or details without permission. Ask before showing unreleased features.
- **Keep personal details out:** no phone number and no street address. Don't mention OJT or a practicum.
- **Leave the rest alone:** other projects, the design, and the code below the project list. If the owner asks for a design change, treat it as a separate request.
- **Use real footage** of the project. No AI-made pictures presented as gameplay. Say so in the caption if a shot was staged or is concept art.
- **Write plainly,** as the owner ("I"), in short sentences. Say what a player or user gets, then how it was built. Skip hype and emoji.
- **Improve, don't pile up.** Replace weaker or outdated items. Around 12 gallery items is plenty.

## What a project can have

Each project is one object in the `PROJECTS` list at the top of `projects.js`. The order below is the order on the page. Empty sections don't show.

```js
{
  id: 'my-game', glyph: '竜', title: 'My Game', meta: 'Short label above the title',
  media: [ /* gallery, see below */ ],
  about: ['One or two short paragraphs, each its own string.'],
  highlights: [['200+', 'pets to hire'], ['10', 'office buildings']],      // optional, up to 4 big numbers
  lists: [['In the game', ['A point', 'Another point']], ['Under the hood', ['A point']]],
  timeline: [                                                              // optional, shown as "Updates"
    { date: '2026-12-19', title: 'Three new buildings', text: 'One or two sentences on what changed.' },
    { date: '2026-11', title: 'First public release', image: 'assets/img/my-game-release.jpg', alt: 'What the picture shows' },
  ],
  facts: [['Platform', 'Roblox'], ['Built with', 'Luau, Blender']],        // side column
  tags: ['Luau', 'Blender'],
  links: [['Play on Roblox', 'https://...']],                              // buttons
}
```

- **Highlights** need a real number or a very short fact.
- **Timeline** entries can be in any order. The page sorts them, shows the newest four and folds the rest. Add milestones a visitor would care about, such as a release, trailer, award or big feature. Don't copy the commit log. Dates are `YYYY-MM-DD` or `YYYY-MM`.
- In text, write an apostrophe as `\'`.

### Gallery

The first item opens first and starts playing if it is a video, so **put the newest trailer first**, then the most striking pictures.

```js
{ youtube: 'SffeyT6IuEU', poster: 'assets/img/my-game.jpg', alt: 'My Game trailer', caption: 'Official trailer' }
{ src: 'assets/img/my-game-boss.jpg', alt: 'What the picture shows', caption: 'Optional line under it' }
{ video: 'assets/video/my-game-clip.mp4', poster: 'assets/img/my-game-clip.jpg', alt: 'What happens in the clip' }
```

- **Trailers and long videos:** upload to YouTube (public or unlisted) and use the 11-character ID from the link. If a trailer isn't on YouTube yet, ask the owner to upload it.
- **Short clips:** MP4 (H.264), under 10 MB.
- **Pictures:** JPG, 16:9, 1280 to 1920 px wide, under 600 KB, with no Studio or editor windows showing.
- **File names:** lowercase, starting with the project name, like `pets-have-jobs-rift.jpg`. Upper and lower case matter online.
- Delete files that nothing uses any more. The check lists them.

Resize a picture (needs Python with Pillow):

```
python -c "import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGB');i.thumbnail((1600,1600));i.save(sys.argv[2],quality=86,optimize=True,progressive=True)" in.png assets/img/my-game-boss.jpg
```

Compress or cut a video on Windows, with nothing to install. Use full paths:

```
powershell -ExecutionPolicy Bypass -File tools/encode-video.ps1 -In "C:\full\path\trailer.mp4" -Out "C:\full\path\cut.mp4" -W 854 -H 480 -Kbps 1200 -Start 42 -Seconds 15
python tools/faststart.py cut.mp4 assets/video/my-game-hover.mp4
```

The second command lets the video start before it has fully downloaded. With ffmpeg, use `-movflags +faststart` instead.

### The project's card

Cards are in `index.html`, in the "Chronicles" section. Find the one with `data-project="<id>"`.

```html
<div class="card-art" data-clip="assets/video/my-game-hover.mp4">
  <span class="card-no" lang="ja">参</span>
  <img src="assets/img/my-game.jpg" alt="What the picture shows" loading="lazy">
</div>
```

- `data-clip` is optional. It plays when someone hovers the card, or when the card is on screen on a phone. Use the best 10 to 16 seconds, 854×480, under 4 MB, with sound. The sound button is added for you.
- If the video has black bars above and below, add `style="--clip-zoom: 1.36"` to crop them.
- A project with no picture has a `<div class="ph" ...>` in place of the `<img>`. Replace it once you have one.
- Keep the card text to one or two sentences, and make sure it agrees with `projects.js`.
- Panglaw is the featured project, so it has its own larger block in the "Legend" section and no hover clip.

### Adding a new project

1. Add an entry to `PROJECTS`, with a unique lowercase `id` and one Japanese character that fits as `glyph`.
2. Copy a card in the "Chronicles" section. Change the text, picture, `data-project`, `aria-label` and the card number (壱 弐 参 肆 伍 陸 漆 捌 玖 拾).
3. Add it to the table at the top of this file.

## For the owner

In the chat where you build the project, send:

> Update this project on my portfolio: https://github.com/sephhsephh/sephhsephh.github.io. Follow its README.

Add anything specific if you like, such as "add the new trailer" or "add this week's update to the timeline".

## Files

| File | What it is |
|---|---|
| `index.html` | The page and the project cards |
| `projects.js` | Project details, then the code that shows them |
| `style.css`, `main.js` | Design, title screen and animations |
| `assets/` | Pictures, videos and the résumé |
| `tools/` | The checker and video helpers |
