# Portfolio Starter Kit for React

This is a React port of [Christian-Y-Wu's Portfolio Starter Kit](https://github.com/Christian-Y-Wu/portfolio-starter-kit). It uses HTML, plain CSS, React, and Vite.

## Run it in VS Code

Open this folder in VS Code and select **Terminal → New Terminal**. Use Node.js 20.19+ or 22.12+.

~~~powershell
npm.cmd install
npm.cmd run dev
~~~

Open the URL shown in the terminal, usually [http://localhost:5173](http://localhost:5173). Press **Ctrl+C** to stop the server. On macOS and Linux, use `npm` in place of `npm.cmd`.

## Personalize it

- Edit `src/config.js` to change your name, photo, sections, projects, and contact details.
- Edit `src/styles.css` to change the design.
- Add or edit credentials under `certificates.items` in `src/config.js`. An optional `url` links to the credential.
- Put images and your PDF résumé in `public/assets`. Refer to them in the config with paths such as `assets/img/yaswanth-kongara.jpg`.
- Set `guide.show` to `false` to hide the setup guide for everyone.
- To enable the contact form, set `contact.form` to `true` and supply your own endpoint in `contact.formAction`.
- Update the metadata in `index.html` and `public/site.webmanifest` before publishing so it reflects your own portfolio.

Build the production site with `npm.cmd run build`. Vite places the result in `dist`.

See [LICENSE](LICENSE) for the original MIT terms.

