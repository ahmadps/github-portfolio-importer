<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Keep the homepage headline visible in server-rendered HTML; scope fonts to the routes that use them and lazy-load below-the-fold work images with sizes matching their grid columns, to avoid delaying the first screen.
- Mount FloatingWhatsApp outside homepage sections and use profile.whatsapp, so it stays fixed while scrolling and shares the existing contact destination.
- Portfolio imported from github.com/ahmadps/portfolio (Next.js); keep its look (raw Tailwind colors, dark-mode toggle) rather than design tokens, to stay faithful to the original.
- Portfolio enhancements (bento services, tech marquee, motion scroll animations, WhatsApp button) use raw Tailwind colors like the rest of the page; animations respect reduced motion.
- Keep portfolio translations in the shared dictionary and use LanguageProvider across sections; initialize English on every page load and keep language changes in session state to avoid regional or saved-choice overrides.
- Keep the homepage skills strip in SkillsMarquee with two identical groups scrolling automatically in one continuous loop that pauses on hover, and reduced-motion support; omit playback buttons to keep the strip uncluttered.

- Keep GreetingBubble beside the hero headline without a panel or controls; its multilingual introduction cycles continuously through the greetings, starting in the selected language, so it never settles on one word. Reduced motion shows only the translated greeting.
