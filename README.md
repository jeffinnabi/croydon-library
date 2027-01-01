# Croydon Library

One hundred and seventeen original books for ages 5 to 10, in an app made for iPad.

**Open it:** https://jeffinnabi.github.io/croydon-library/

On the iPad: open the link in Safari, tap Share, then Add to Home Screen. After the first visit it works with no internet.

- Stories: funny, magic, spooky and real-life books, chapter books, and novels with no pictures
- True Books: animals, space and Earth, amazing people and American history, each with a quiz
- Spooky books show a scare level from 1 to 3
- Swipe or tap to turn pages, and see the front and back of every book
- A library card for each reader, with saved books, place-keeping and finish stamps
- Read to me, and three word sizes
- No ads, accounts or tracking. Names and saved books stay on the device.

## Files

- `books/` holds the stories. Each page is a line that describes the picture, followed by the words.
- `js/draw.js` draws every character, scene and prop.
- `js/facts.js` adds the animals, planets, maps and landmarks for the true books.
- `js/library.js` is the library and the page turning.
- `sw.js` keeps a copy on the device. Run `tools/build.py` after any change: it redraws the covers and stamps a new version, so iPads pick up the update.
