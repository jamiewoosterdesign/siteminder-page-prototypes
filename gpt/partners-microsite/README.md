# SiteMinder Partners · English prototype

Open `/gpt/` or `/gpt/partners-microsite/` on the prototype host. Serve the repository root over HTTP for local review. Each HTML entry loads the live SiteMinder UI kit, React 18 and the same two local files. No build step or form data collection.

## Design and content decisions

- Use regular weight (400) for all button labels, navigation, filters and action links. Reserve medium and semibold for occasional emphasis outside controls.

- The kit Page uses Product with the Partners switch. PageHero, IconCards, FeatureRow, MediaFrame, Button and SiteFooter come from the kit. Header uses the kit navigation styles with a partner-specific menu. Page-specific work includes the layered photography, route chooser, event image crop, filterable resource cards and Hub band.
- Home and Ways use four original AI-generated photographs in `media/`. Each pairs a transparent foreground with a separately masked hotel scene over the kit’s Waves or Come Together pattern. The people and locations are illustrative. Two original motion elements sit above each hero and remain static under reduced motion. A02 demonstrates distribution on Ways. All other assets resolve through the kit. Photography is illustrative. Confirm approved property photography before treating images as the featured hotel.
- Home uses the text-led Hotel Hirsch proof journey. Shorter copy makes room for the next step. Each pillar links to a filtered view. The report and toolkit have separate actions on the same card.
- Ways passes the chosen route into Apply. Build opens the existing Integrations application. Implement points to Partner Programs sign-up. Refer, Resell and undecided visitors can review current programmes. Confirm those non-technical handoffs with Partner Marketing. No reseller terms, new enquiry form, response time, or support address are assumed.
- The event switches to general listings after 25 February 2027 London time. Replace the event, artwork and cutoff together. The listing supplies dates but no session time.
- Confirm Partner Hub returns signed-out visitors to the course after authentication. Check the toolkit and PDF permissions and confirm publication dates for undated items before launch. All external actions use the current tab. Use the UI kit’s straight right arrow for external destinations and right chevron for internal navigation. Never use text arrows or diagonal arrows.
- For production, source the catalogue, routes and event from the CMS. Preserve the topic and route query parameters and section IDs so visitors can share a selection. English only in this iteration.

## Review paths

| Start | Check |
| --- | --- |
| Ways / Build | Developer Guide and existing application via Apply |
| Home / Insight | Response Gap research and English PDF |
| Home / See upcoming events | Event listing and appointment handoff |
| Home / Strength | Multi Property course with sign-in notice |
| Home / Explore the report and toolkit | Separate report and toolkit links |
| Home / Read the story | Public Hotel Hirsch story |
