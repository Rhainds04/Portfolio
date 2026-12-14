# Rhino's Portfolio

My personal portfolio: a pixel-art website made with **React Native + Expo** (it runs on the web, on computers and phones).

- **Projects**: a blog of my projects, with progress updates
- **Future**: what I want to build and learn next
- **Rhino Game**: a bullet-hell dodging game inspired by Undertale's fights, made with **Phaser** (keyboard or touch controls)
- **Socials** and **About**

All the pixel art is drawn by me (except a few placeholders).

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install
npx expo start --web
```

Then open http://localhost:8081. To try it on your phone, open `http://<your-computer's-IP>:8081` on the same Wi-Fi.

## Add a project post

Projects are `.json` files in [`data/projects/`](data/projects/README.md). While the site runs on your computer (at `localhost`), the **+** button on the Projects page generates the file for you. Visitors never see that button.

## Folders

| Folder | What's inside |
| --- | --- |
| `app/` | The pages (one file per page) and the HTML around them |
| `Components/` | The code and styles of each page |
| `data/projects/` | The project posts |
| `assets/` | Pixel art, fonts, icons |
| `public/RhinoGameFiles/` | Rhino Game (Phaser): scenes, player, enemies, waves |
| `public/projects/` | Images of the project posts |

## Build the website

```bash
npx expo export --platform web
```

The finished site goes in `dist/`, ready to put online.
