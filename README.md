# Muhammad Mudassir

Source for the public portfolio at [mmudassir.com](https://mmudassir.com). The site uses HTML, CSS, JavaScript and Canvas. No API keys or dependencies are needed to run the portfolio.

## Local preview

Run `python3 -m http.server 4321 --bind 127.0.0.1 --directory public` from the repository root, then open [localhost:4321](http://localhost:4321). With Node.js and npm installed, `npm run dev` runs the same command.

## Editing

- `public/index.html` contains the page structure, responsive styles, menu and social preview metadata.
- `public/app.js` handles navigation, content, music and ASCII rendering. It also contains the essay and paper links.
- `public/books.js` contains the book list.
- The PNG files in `public/` include the artwork sampled by the renderer and the link preview.
- `public/research/trading-cost-study/` contains the paper, PDF and supporting files.

When changing a versioned script, update its query string in `public/index.html` so visitors load the new version. See [deployment notes](DEPLOY.md) for hosting details.

## Add a book

Edit [public/books.js](public/books.js) and insert a line before the closing bracket. For example, replace the placeholders in this row and leave the trailing comma.

```js
  ["Title", "Author", "https://example.com/book", "finished", 35],
```

The last number selects an ASCII scene. Use 35 for a notebook, 36 for a rocket or 37 for a data center. Keep that number with the book if you reorder the list. The Essays tab is for Muhammad’s own writing. Bump the books.js version in public/index.html when updating the list.
