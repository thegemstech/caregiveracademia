# Caregiver Academia Butwal

The website uses the Next.js App Router, TypeScript, Tailwind CSS and Lucide React. The design lives in this code. The words, fees, photos, team and menus come from the Gems Tech CMS, in the same way as the Gems Tech website.

## Run locally

Use Node.js 24 and npm. From the project folder, run these commands.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| npm run build, then npm start | The normal site. It runs on a Node.js server and picks up CMS changes in about half a minute |
| npm run build:static | Plain files in `out/` for hosts without Node.js. CMS changes appear only after another build and upload |
| npm test | Checks `out/`. Use `npm test -- http://localhost:3000` to check a running site |
| npm run lint and npm run typecheck | Code checks |
| npm run cms:setup | Fills the CMS with the original wording and photos, once |

## Settings

Set these in the build and hosting environment or in a local `.env.local` file. Rebuild after any change. Only use public values here. The site never needs a CMS password.

| Variable | Default | Purpose |
| --- | --- | --- |
| NEXT_PUBLIC_CMS_WEBSITE_ID | none | This site's number in the CMS. Without it the site shows the wording in `content/` |
| NEXT_PUBLIC_CMS_API_URL | https://api.thegemstech.com/api | CMS address |
| CMS_REFRESH_SECONDS | 30 | Seconds before a visit makes the site check the CMS again. That visitor still gets the saved page at once, and the next visit shows the change |
| NEXT_PUBLIC_SITE_URL | https://butwal.caregiveracademia.com | Origin for canonical links, social images, structured data and sitemap |
| NEXT_PUBLIC_PREVIEW | false | Set to true for a private review build that asks search engines to stay away |
| NEXT_PUBLIC_PUBLISH_GUIDE | false | Shows the draft guide when no CMS is connected |

## Deploy to the server

`npm run deploy` builds the site on your computer, sends it over SSH and runs it in its own Docker container called `caregiver-butwal`. It tries the new version privately first and goes back to the previous one if it does not answer. Your SSH key must already work on the server, and the server needs Docker.

Create a `.env.deploy` file. Git ignores it.

```sh
DEPLOY_HOST=user@server
DEPLOY_SSH_PORT=22
DEPLOY_PORT=5000
```

Search engines are asked to skip this copy. Use `npm run deploy -- --public` once it has its final address. The hosting firewall must allow the chosen port.

## Connect the CMS

1. Create the login at https://cms.thegemstech.com and enter the 6-digit code from the email.
2. Run `npm run cms:setup` and sign in with that login. A CMS superadmin can do both steps at once with `npm run cms:setup -- --new-login`.
3. The script saves the website number in `.env.local`. Set the same number where the site is hosted, then rebuild.

The script adds only what is missing. It never replaces something that is already in the CMS.

## Where to edit in the CMS

| To change | Go to |
| --- | --- |
| Admissions phone, email, address | Theme & Layout |
| Support phone, opening hours, fee year, map and portal links | Pages, Site details |
| Course fee, hours, skills, entry requirements, questions | Posts, category Courses |
| Add or remove a course | Publish or unpublish a post in Courses. The menu, tables and matcher follow |
| Team | Posts, category Team. The first person added is the lead trainer |
| Student guides | Posts, category Guides |
| Page wording | Pages |
| Header menu, Privacy and Terms links | Menu Management |
| Footer links | Footer Management |
| Read contact form messages | Messages |

Writing rules for the editor:

- Heading 1 is the page title. Heading 2 starts a section. Heading 3 starts a question or item inside it.
- Keep the sections of a page in their order. The design places them by position. Extra sections at the end appear below the others.
- In a course, keep the headings Course details, What you’ll practise, Entry requirements and Course questions, and the names before each colon. Write a fee as `180,000` or a range as `85,000–120,000`. An empty fee shows “Ask admissions”.
- `{phone}`, `{support}`, `{email}`, `{address}`, `{hours}`, `{year}`, `{map}` and `{verify}` are filled in by the site.
- In What would you do?, put `[best]` after the right answer. In a guide, `[fees: cna, israel]` shows a fee table.
- Change the address (slug) of a page or course only if the old link may stop working.

If the CMS cannot be reached, or a required detail is missing, visitors keep seeing the last good version of the page.

These parts stay in the code: layout, buttons, the course matcher’s questions and scoring, WhatsApp message templates and the fee planner. CMS screens for Theme Design, Header Management, Sections and SEO Settings do not affect this site. Page and post search titles do.

## Where the code is

| File | Contents |
| --- | --- |
| content | The original wording, used by the setup script and while no CMS is connected |
| lib/cms.ts | Reads the CMS |
| lib/content.ts | Joins CMS or original content into the data every page uses |
| lib/parse.ts and lib/rich.ts | Turn editor text into safe, structured content |
| lib/courses.ts | Reads a course from its post, plus price, link and WhatsApp helpers |
| lib/activities.ts | Reads the care moments and first phrases |
| lib/hours.ts | Open or closed status from the opening hours |
| lib/match.ts | Course matcher questions, ranking and reasons |
| lib/redirects.json | Thirteen old .html paths and their destinations |
| components/site.tsx | Shares courses, contact details and menus with browser components |
| app/globals.css, pages.css and interactive.css | Shared design, responsive rules and motion |

## Speed

`npm run dev` is for editing and is always slower. Judge speed with `npm run build`, then `npm start`. Styles are sent inside each page, fonts and built-in pictures are kept by the browser, and only the short course facts are shared with every page (`brief` in `lib/courses.ts`). Hosts that serve plain files need their own caching rules for `/_next/static`, `/fonts` and `/images`.

## Motion

Photo transitions, the hero, count-up numbers, scroll reveals, the course finder and the care moments are animated in `components/motion.tsx` and the Motion part of `app/interactive.css`. They work with whatever content is in the CMS. Visitors whose device asks for reduced motion get a still site, and browsers without a feature show the finished state.

Team images use the three staff members’ published portraits. Other training, editorial and counselling scenes are generated illustrations. They do not document a particular student, classroom, institution or patient.

## Integrations and privacy

- The admission page displays the selected programme locally. Only the branch parameter goes to the existing [application portal](https://crm.caregiveracademia.com/student-info?branch=Butwal). Applications are submitted there. [Certificate verification](https://crm.caregiveracademia.com/certificate) runs separately.
- The contact form sends the name, phone, optional email, course, topic and message from the visitor’s browser to Messages in the CMS, which also records the IP address and browser. Without a CMS website number only the WhatsApp button shows. The CMS does not send an email when a message arrives.
- The WhatsApp button opens a prefilled draft with the course and topic. The visitor sends it themselves.
- The directory keeps the search term, category, sort and course slugs in the browser tab’s session storage. A comparison URL contains only course slugs. The frontend has no tracking scripts, login or uploaded documents.
- Directions open a Google link. No embedded map loads on a visit. External study and recruitment providers open separately.

- The matcher, care moments and planner run in the page. They do not store or send answers. Phrase audio uses the visitor’s own browser voice and appears only when one is installed. Some browsers use an online voice service.
- Office status follows the usual hours in Nepal time. It does not know about public holidays.

## Before switching the branch domain

Ask the Japanese and Hebrew instructors to approve the First phrases page, and the lead trainer to approve the care moments page.


1. Ask the branch to reconfirm the published 2026 fees and ranges, practical and field hours, entry criteria, materials, language components, certification details and next intake. No start date, available seats, graduate outcomes or credentials have been inferred.
2. Confirm reuse rights for the official logo and three staff portraits and verify names and roles. Replace illustrative photos with approved classroom photographs if available. The campus page uses the visit guide in the brief. A gallery needs consented entrance, lab and workshop photos with approved captions.
3. Confirm the map opens the expected pin on local devices. The supplied Google short link resolved to a search for Caregiver Academia Butwal. Office hours follow the brief and the branch contact page. Check the business listing for consistent closing times.
4. Review the April 2026 policies with the branch. The published policy covers enrolment data and potential cookies. It does not specifically describe the new comparison session storage, the contact form and CMS messages, WhatsApp drafts, Google directions or the separate portal flow. Confirm current refund wording and the separate provider arrangements. No replacement legal language has been invented.
5. Review the draft student guide. Confirm which, if any, programme credentials can be promoted with current evidence. Confirm the two external CRM screens with test accounts supplied by the branch before sending real applications. No test applications, calls or messages were sent.
6. Set canonical origin and preview flags, rebuild, and verify production routing. The server build redirects the old addresses itself. The static build creates a redirect file at each old path and a host-compatible `_redirects` list. Configure equivalent HTTP 301 rules on hosts that ignore this file. Keep `/#courses` and `/#faq`. Check the host’s real HTTP 404 response and submit the public sitemap after launch.

## Reference material

The supplied page-by-page brief controls the page inventory and copy direction. The [branch website](https://butwal.caregiveracademia.com/) supplied its [2026 fee table](https://butwal.caregiveracademia.com/fees.html), [team](https://butwal.caregiveracademia.com/about.html), [contacts](https://butwal.caregiveracademia.com/contact.html), [privacy policy](https://butwal.caregiveracademia.com/privacy.html), [terms](https://butwal.caregiveracademia.com/terms.html) and programme outlines. The exact branch paths for the courses and external partners are recorded in the legacy route map. No testimonial or accreditation badges are displayed.


## Verification of the private build

The build, type check, lint and static export checks passed. Reviewed the 20 routes and the error screen at 360, 390, 768, 1024 and 1440 CSS pixels using responsive browser frames. These were simulated viewports in Chrome. Native-device and assistive-technology tests remain useful before release.

- Home and courses. Switched programme groups, selected two diplomas, compared them, followed a detail link and confirmed the programme carried through to the application summary. Verified the exact portal target. Checked both sorts, empty results, one selection, disabled fourth selection, clear and reset actions, a direct comparison URL and swapping a third option on mobile. Retested filter, sort and selections after dismissing with Escape and reloading.
- Enquiries. Checked the Kaigo fee link, selected the same course and topic in counselling, edited and copied text, and confirmed the support telephone target. Confirmed the official admission and certificate addresses responded. The CRM workflow beyond the links was not exercised.
- Navigation. Inspected desktop and mobile menus, the direct FAQ anchor, search with one and zero results, disclosure controls and fee redirect. Verified the static custom 404 file. The final host controls routing for unknown paths.
