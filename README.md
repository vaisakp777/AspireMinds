# Aspire Minds website

React + Vite site for Aspire Minds (Smitha Gopan, Cognitive Hypnotic Coach).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

| Route       | File                          |
|-------------|-------------------------------|
| `/`         | `src/pages/Home.jsx`          |
| `/about`    | `src/pages/About.jsx`         |
| `/services` | `src/pages/Curriculum.jsx`    |
| `/events`   | `src/pages/Events.jsx`        |
| `/contact`  | `src/pages/Contact.jsx`       |

Shared colours, fonts, buttons and form styles live in `src/index.css`.
Contact details (email, phone, address, social links) live in `src/data/site.js`.

## Adding or changing an event

Edit `src/data/events.js`. Put the poster in `public/images/events/` and add an
entry to `EVENTS`. The next upcoming event is shown automatically on the home
page, in the top announcement bar and on `/events` with its registration form.
Once an event's date has passed it moves to "Past events" by itself.

## Form emails

The event registration form and the contact form send their submissions to
`aspiremindscoaching@gmail.com` through [FormSubmit](https://formsubmit.co)
(free, no server needed). See `src/lib/sendForm.js`.

**One-time step:** the first time anyone submits a form on the live site,
FormSubmit emails an activation link to aspiremindscoaching@gmail.com. Click
**Activate Form** in that email; that first submission and every one after it
will then arrive in the inbox.
