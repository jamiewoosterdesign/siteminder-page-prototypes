# SiteMinder Partners · English prototype

Open `/gpt/` or `/gpt/partners-microsite/` on the prototype host. Serve the repository root over HTTP for local review. Each HTML entry loads the live SiteMinder UI kit, React 18 and the same two local files. No build step or form data collection.

## Design and content decisions

- Use regular weight (400) for all button labels, navigation, filters and action links. Reserve medium and semibold for occasional emphasis outside controls.

- The kit Page uses the Partners theme and its default hero title wash. PageHero, IconCards, FeatureRow, MediaFrame, Button and SiteFooter come from the kit. Header uses the kit navigation styles with a partner-specific menu. Page-specific work includes the layered photography, route chooser, event image crop, filterable resource cards and Hub band.
- Home and Ways use four original AI-generated photographs in `media/`. Each pairs a transparent foreground with a separately masked hotel scene over the kit’s Waves or Come Together pattern. The people and locations are illustrative. Two original motion elements sit above each hero and remain static under reduced motion. A02 demonstrates distribution on Ways. Partner logos and navigation icons use the kit. The supplied Partners badge and the report cover are local assets. Photography is illustrative. Confirm approved property photography before treating images as the featured hotel.
- All four pages share the dismissible dashboard announcement. Change its id for a new announcement. Home remembers a visit in local storage to show a dismissible snackbar at the bottom of the viewport on subsequent loads. Closing the snackbar hides it for the session. The header wordmarks and announcement icons are direct Figma exports in `media/`. The site works without storage.
- Home uses the kit’s LogoTile marquee and Reach, Strength, Visibility and Insight pictographs. Resources uses SubNav for events, webinars, the latest content and library filters. Apply reuses the route summaries as guidance below the radio pills.
- Home uses the text-led Hotel Hirsch proof journey. Shorter copy makes room for the next step. Each pillar links to a filtered view. The report and toolkit have separate actions on the same card.
- Ways preselects Build, Implement, Refer or Resell in the Partners FormCard on Apply / Contact. Visitors can change their selection or choose “Not sure yet”. Integration applications and Partner Hub remain separate direct links.
- This prototype validates fields locally and previews a confirmation without transmitting or saving any enquiry details. Use sample data. Before launch, confirm the receiving team, processing destination, required fields, privacy wording and routing. Only show a live confirmation after a successful submission.
- The hero cards use the 10px rise and 350ms entrance from [Animation Master H02](https://sm-animation-master.vercel.app/#h02), staggered by 200ms in a 32-second cycle. The title wash is scoped to hero headings. Reduced motion keeps hero graphics static.
- The [Changing Traveller Report 2027 artwork](https://www.figma.com/design/9Mz8oSF0yAhKCRb5nPzJKq/Changing-Traveller-Report?node-id=14205-494) is the Figma social banner, exported at 1.5x for Home and Resources.
- [FITUR](https://www.ifema.es/en/fitur/faqs) and [ITB Berlin](https://www.itb.com/en/besuchen) are industry calendar entries. Only the featured London event promotes SiteMinder participation. Dates expire at local midnight after the final day.
- The featured event switches to general listings after 25 February 2027 London time. Replace the event, artwork and cutoff together. The listing supplies dates but no session time.
- Confirm Partner Hub returns signed-out visitors to the course after authentication. Check the toolkit and PDF permissions and confirm publication dates for undated items before launch. All external actions use the current tab. Use the UI kit’s straight right arrow for external destinations and right chevron for internal navigation. Never use text arrows or diagonal arrows.
- For production, source the catalogue, routes and event from the CMS. Preserve the topic and route query parameters and section IDs so visitors can share a selection. English only in this iteration.

## Review paths

| Start | Check |
| --- | --- |
| Ways / Each route | Matching editable selection on Apply, validation and confirmation preview |
| Apply / Contact | Not sure yet, Integrations application and Partner Hub |
| Home / Insight | Response Gap research and English PDF |
| Home / See upcoming events | Event listing and appointment handoff |
| Home / Strength | Multi Property course with sign-in notice |
| Home / Explore the report and toolkit | Separate report and toolkit links |
| Home / Read the story | Public Hotel Hirsch story |
