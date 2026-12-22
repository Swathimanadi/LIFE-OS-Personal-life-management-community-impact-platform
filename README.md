# LifeOS Frontend

LifeOS is a frontend personal life-management and community-impact demo built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open the project through VS Code Live Server or run:

```powershell
cd lifeos_work
py -m http.server 8000
```

Then visit `http://127.0.0.1:8000/index.html`.

## Theme

LifeOS uses `lifeosTheme` in `localStorage` with either `dark` or `light`.

- Dark: emerald nature universe
- Light: blue planetary universe

## Demo account

Registration and login are browser-based frontend demonstrations. Accounts are stored in `lifeosUsers`, hashed password fields are stored locally, and the active account is stored in `lifeosCurrentUser`.

Do not use a real or sensitive password. Production authentication requires secure backend password handling and a database.

## Data

Module data is user-specific and remains in `localStorage` under `lifeos_<module>_<email>`. Community reports and volunteer selections are demonstrations; estimated GreenLife values are not measured environmental results.
