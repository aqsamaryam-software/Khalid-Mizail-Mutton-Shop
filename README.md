# Khalid Mizail Mutton Shop

A lightweight static HTML, CSS, and JavaScript version of the shop website. It has no build step or server dependency and can be edited directly in GitHub.

## Files

- `index.html` — home page
- `menu.html` — products and prices
- `gallery.html` — photo gallery
- `contact.html` — shop details and WhatsApp order form
- `style.css` — all colors, layout, and responsive styling
- `script.js` — opens WhatsApp with the contact form details

## Preview locally

Open `index.html` in a browser, or run a local static server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)`, then save.
4. GitHub Pages will publish the site at `https://aqsamaryam-software.github.io/Khalid-Mizail-Mutton-Shop-Website-Static/`.

To change the appearance, edit `style.css`. To change page content, edit the corresponding `.html` file. Product photos currently load from Unsplash and therefore need an internet connection.

The contact form is static: it opens WhatsApp with the entered details. The visitor must review and send the message in WhatsApp.
