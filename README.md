# Gopa kumar G & Sandra S: Wedding Reception Invitation

An interactive online invitation for the wedding reception of **Gopa kumar G & Sandra S**, in a deep navy, pink lotus and gold theme.

### 🔗 Live site: https://gopakumar-sandra.github.io/gopakumar-sandra-reception/

| | |
|---|---|
| **Date** | Sunday, 31 January 2027 |
| **Time** | 6:30 PM – 9:00 PM |
| **Venue** | Sengappakonar Kalyana Mandapam, Madukkarai Main Road, Sundarapuram, Coimbatore |
| **Hosts** | Mr. K. Gopal & Mrs. Panjali G |

## Screenshots

### Desktop

**Opening screen**

![Opening screen](screenshots/01-opening.jpg)

**The invitation**

![The invitation](screenshots/02-invitation.jpg)

**Invitation card**

![Invitation card](screenshots/03-card.jpg)

**Venue, map and calendar**

![Venue, map and calendar](screenshots/04-venue.jpg)

**RSVP**

![RSVP](screenshots/05-rsvp.jpg)

### On a phone

| The invitation | Venue and calendar |
|---|---|
| <img src="screenshots/06-mobile-invitation.png" width="300" alt="The invitation on a phone"> | <img src="screenshots/07-mobile-venue.png" width="300" alt="Venue and calendar on a phone"> |

## Features

- **Open the invitation** screen with a lotus, soft falling petals and gentle background music (with a Music on/off button).
- **Three languages**: English, தமிழ் and മലയാളം, switchable at any time.
- **Couple, date, time and venue**, with a live **countdown** to the reception.
- **Venue map** with "Get directions", plus **Add to Google Calendar** and **Save to calendar** (`.ics`).
- **Invitation card** that opens full size, and can be saved.
- **RSVP form**: name, guests (1 to 9), message, and two buttons: "Yes, I'll be there" or "Sorry, I can't come". Replies are saved to a private Google Sheet.
- **Send wishes on WhatsApp**: opens a ready-written message to the hosts. It works even without filling the form.
- **Share** button that sends the full invitation message, with the link preview showing the invitation card.
- Works on phones, tablets and desktops.

## Built with

Plain HTML, CSS and JavaScript. No build step and no frameworks.

```
index.html          the page
css/style.css       theme and layout
js/app.js           languages, countdown, RSVP, WhatsApp, share, music
assets/             invitation card, photos, music clip
favicon.*           browser icons
reception.ics       calendar file
```

## Run it on your computer

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
npx serve .
```

## Settings

Everything you may want to change is in the `CONFIG` block at the top of `js/app.js`:

| Setting | What it does |
|---|---|
| `googleForm` | Where RSVPs are sent (a Google Form linked to a Google Sheet) |
| `rsvpEmail` | Optional: also email each RSVP |
| `whatsapp` | WhatsApp number for "Send wishes" (country code, no `+`) |
| `musicSrc`, `musicVolume` | Background music file and its volume |
| `start`, `end` | Reception start and end time (used by the countdown and calendar) |

Texts in all three languages are in the `T` object in the same file.

## Publishing

The site is served by **GitHub Pages** from the `main` branch. To update it, change the files and commit; the site refreshes within a minute or two.

## Note

The background music is a short clip of a commercial song, included for the invitation only. Replace `assets/music.mp3` with your own file if you share the repository widely.
