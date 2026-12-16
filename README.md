**Submitted by:** YOUR NAME (YOUR DIRECTORY ID)

**Group Members:** YOUR NAME (YOUR DIRECTORY ID)

**App Description:** A personality quiz that matches users to a Ukrainian city, saves and retrieves quiz results, and displays city information and live weather.

**YouTube Video Link:** REPLACE WITH YOUR YOUTUBE DEMO URL

**APIs:** [Open-Meteo](https://open-meteo.com/en/docs), [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Main_page)

**Contact Email:** YOUR EMAIL

**Deployed App Link:** REPLACE WITH YOUR RENDER URL

## Setup

1. Install Node.js 20 or newer. Run `npm install`.
2. Create a new MongoDB Atlas database user specifically for this project, with read/write access to the project database. Configure Atlas network access for your development machine and Render.
3. Copy `.env.example` to `.env` and replace MONGODB_URI with the new connection string. URL-encode special characters in the password. Never commit `.env`.
4. Run `npm start` and visit http://localhost:3000.
5. Push the project to GitHub, create a Render Web Service, set build command `npm install`, start command `npm start`, and set MONGODB_URI in Render environment variables.
6. Replace all README placeholders and record a YouTube demo showing quiz submission, successful lookup, failed lookup, and live weather. Confirm the API was not used in class or obtain approval.

## Photos

City banners, galleries and supplied landmark photographs are bundled locally. Missing landmark and homepage photographs are requested from Wikipedia with license attribution. Verify permission to publish the supplied photographs before deployment.

## Behavior

Usernames are unique, case-insensitive and trimmed. Duplicate usernames are rejected to avoid overwriting existing results. Quiz matching checks Odesa, Lviv, Kharkiv, then Kyiv; remaining combinations are assigned randomly and saved permanently. This is a playful quiz, not a scientific personality test.

