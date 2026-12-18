# Turning on online booking (Google Calendar)

The booking page at `/book` is built. Until the three values below are set, it shows
"Online booking is being switched on, please call us" instead of times, so nobody can
book into a calendar that is not connected.

How it works: the site reads your calendar to see which times are free, and when a customer
books it adds an event to your calendar (with their name, phone, email and notes). The customer
gets an "Add to Google Calendar" button on the confirmation screen.

## One-time setup (about 10 minutes)

1. Go to https://console.cloud.google.com and create a project (any name).
2. In that project: **APIs & Services > Library**, search "Google Calendar API", click **Enable**.
3. **APIs & Services > Credentials > Create credentials > Service account**. Give it any name, click through, then **Done**.
4. Open the new service account > **Keys > Add key > Create new key > JSON**. A file downloads. Keep it private.
5. Open Google Calendar (calendar.google.com) as the salon's account.
   Settings for the calendar you want bookings on > **Share with specific people** > add the
   service account's email (the `client_email` in the JSON file) with permission **Make changes to events**.
6. On the same settings page, copy the **Calendar ID** (for the main calendar it is your Gmail address).
7. Set three environment variables, from the JSON file and step 6:

   | Variable | Value |
   |---|---|
   | `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `client_email` from the JSON |
   | `GOOGLE_PRIVATE_KEY` | `private_key` from the JSON, in quotes, keeping the `\n` characters |
   | `GOOGLE_CALENDAR_ID` | the Calendar ID from step 6 |

   - Locally: copy `.env.example` to `.env.local` and fill it in.
   - On your host (Vercel etc.): add them in the project's Environment Variables settings.

Never commit `.env.local` or the JSON file. `.gitignore` already excludes `.env*.local`.

## Things you can adjust (lib/site.js)

- `bookable`: the services shown in booking and how long each takes. **The durations are guesses. Please correct them.**
- `booking`: slot spacing (30 min), minimum notice (2 hours) and how far ahead people can book (60 days).
- `hours`: booking times only fall inside opening hours.
- `promo`: the December offer. Set it to `null` after the offer ends to remove it everywhere.

Anything already on the calendar (any event, not just bookings) blocks that time, so you can
add your own breaks or days off there.
