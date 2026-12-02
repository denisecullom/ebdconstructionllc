# ebdconstructionllc.com

Plain HTML site hosted on Netlify from GitHub. Any change pushed to GitHub goes live automatically.

## Leads
The free-consultation form (bottom of every page) uses Netlify Forms.
- In Netlify: Forms > Enable form detection (one time), then redeploy.
- Forms > consultation > Form notifications > add an email notification so each lead is emailed to you.

## Old domain
`_redirects` sends every ebdproperties.com address (including old pages like /quotes.html) to ebdconstructionllc.com.
Add ebdproperties.com as a domain alias in Netlify and point its DNS at Netlify for this to work.

## Photos
All photos in /img were resized and had location data (GPS) removed.
MLS listing photos were left out. Add them only with the listing photographer's permission.

## Analytics
Every page has the Google Analytics tag G-4M8Z6WERS5 (EBD Construction property) just before `</head>`. Copy it into any new page.
Right after it, every page loads `/call-tracking.js`, which shows Google Ads visitors a Google forwarding number so calls get counted. Copy that line into any new page too, and always write the phone number as 404-925-7481 so it can be swapped.
