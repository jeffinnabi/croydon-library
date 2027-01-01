# Croydon Library

Fifty original picture books for ages 5 to 10, in an app made for iPad.

**Open it:** https://jeffinnabi.github.io/croydon-library/

On the iPad: open the link in Safari, tap Share, then Add to Home Screen. After the first visit it works with no internet.

- 17 funny books, 17 magic books, 16 real-life books
- Swipe or tap to turn pages, and see the front and back of every book
- A library card for each reader, with saved books, place-keeping and finish stamps
- Read to me, and three word sizes
- No ads, accounts or tracking. Names and saved books stay on the device.

## Files

- `books/` holds the stories. Each page is a line that describes the picture, followed by the words.
- `js/art.js` draws every character, scene and prop.
- `js/app.js` is the library and the page turning.
- `sw.js` keeps a copy on the device. Its version name must change whenever files change, or iPads keep the old copy.
