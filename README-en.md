# Time tracking dashboard

A solution to the Frontend Mentor Time tracking dashboard challenge. This responsive dashboard presents time spent on six activities and lets users view daily, weekly and monthly statistics.

[Versi?n en espa?ol](./README.md) ? [Live site](https://jesusaid.github.io/Time-tracking-dashboard/) ? [Repository](https://github.com/JesuSaid/Time-tracking-dashboard)

## Features

- Jeremy Robson's profile and six activities, Work, Play, Study, Exercise, Social and Self Care.
- Exclusive selection between Daily, Weekly and Monthly. Daily is the initial period.
- Current and previous hours for each activity, with Yesterday, Last Week and Last Month labels.
- Zero-hour values and consistent singular/plural formatting with `1hr` and `hrs`.
- One column on mobile, two activity columns on tablet and three beside a vertical profile on desktop.
- Hover, selection and visible keyboard focus states.

The three-dot buttons have accessible names and are prepared for a future extension. They currently do not open a menu or perform an action.

## Actual screenshots

Screenshots of the local implementation, captured in Chrome. The selected periods demonstrate all three views. Reloading the page restores Daily.

### Desktop ? Daily ? 1440 ? 1024

![Desktop dashboard with the profile on the left and six activities showing Daily statistics](./assets/images/dashboard-desktop-daily.png)

### Mobile ? Weekly ? 375 px wide

A full-page screenshot showing all six activities in one column.

![Full mobile dashboard with Weekly selected](./assets/images/dashboard-mobile-weekly.png)

### Tablet ? Monthly ? 768 px wide

![Tablet dashboard with Monthly selected and activities in two columns](./assets/images/dashboard-tablet-monthly.png)

## Built with

- Semantic HTML, hierarchical headings, lists and native buttons.
- CSS custom properties, Grid, Flexbox, BEM classes and logical properties.
- A mobile-first workflow with `min-width` media queries.
- Vanilla JavaScript for events, data attributes and DOM updates.
- Locally hosted Rubik in weights 300, 400 and 500 with `font-display: swap`.
- Git for related development milestones and GitHub Pages for hosting.

The application requires no dependencies, frameworks or build step.

## Running locally

Clone the repository and open `index.html` in your browser. You can also use your editor's Live Server extension for automatic reloads.

```sh
git clone https://github.com/JesuSaid/Time-tracking-dashboard.git
cd Time-tracking-dashboard
```

Resources use relative paths. The current implementation does not request `data.json` through `fetch`, so a server is not required to load the statistics.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Profile, controls, six cards and statistics for all three periods |
| `styles.css` | Tokens, components, interaction states and responsive layout |
| `fonts.css` | Local Rubik font declarations |
| `script.js` | Period selection, visibility and accessible selection state |
| `data.json` | Original data used to verify the figures in the HTML |
| `assets/images/` | Avatar, icons, favicon and actual screenshots |
| `assets/Rubik/` | Font files |
| `design/` | Original visual references |

## Decisions and lessons learned

### Structure and data

Each card contains three statistics blocks identified with `data-timeframe`. Only the selected period's block remains visible. This approach provides practice connecting HTML and JavaScript while preserving the card structure.

Figures and their labels are written in HTML. `data.json` provides verification data and is not read at runtime. Changes to the original data therefore also require updating the HTML.

### A shared function

Buttons are selected with `querySelectorAll`, and each event reads its period from `dataset.timeframe`. The `updateStatistics` function loops through the blocks and updates their `hidden` property. It then updates `aria-pressed` so only one button represents the active selection.

The same function handles all three periods and six activities. Controls are preserved during updates, keeping keyboard focus in place.

### Decoration and content

Each activity combines a decorative banner with a content surface. The container uses `position: relative` and reserves space above the content through `padding-block-start`. The banner uses absolute positioning with `inset: 0`, while the content remains in normal flow and paints above it.

This helped explain how padding moves in-flow content while absolute decoration occupies the container from its edges. Category icons are decorative background images.

### Responsive layout and the box model

The mobile layout expands at `40rem` and `68.75rem`, equivalent to 640 and 1100 px with a 16 px root size. Cards use `minmax(0, 1fr)` and allow text to fit without rigid container heights.

The project provided practice with Grid for layout, Flexbox for alignment, rem units, unitless line heights and reusable spacing, radius, color and typography tokens. It also demonstrated how `box-sizing: border-box` includes the border within the avatar's size.

### Interaction and accessibility

Controls declare `type="button"`, retain native keyboard behavior and display an outline through `:focus-visible`. The active period uses `aria-pressed` alongside visual differentiation.

The avatar has empty alternative text because the adjacent text identifies the person. Decorative banners are excluded with `aria-hidden`. Options buttons have activity-specific accessible names.

Contrast review led to changing ?Report for? to white. Inactive period contrast remains a known limitation documented below.

### Development milestones

Development progressed through HTML, typography, mobile presentation, tablet, desktop and interaction. English commit messages group related changes. Reviewing diffs, resources and behavior before committing helped identify errors while keeping independent changes separate.

## Testing and limitations

The local implementation was reviewed in Chrome using temporary verification tools. These tools are not project dependencies.

| Check | Result |
| --- | --- |
| Six activities across three periods | All 36 current and previous values match `data.json` |
| Zero, singular/plural and previous-period labels | Correct |
| Repeated selections and returning to other periods | Data and `aria-pressed` stay synchronized |
| Tab, Shift+Tab, Enter and Space | Correct traversal and activation with visible focus |
| Widths of 320, 375, 768 and 1440 px | No horizontal overflow in the tests |
| Breakpoint boundaries at 639/640 and 1099/1100 px | Correct layout transitions |
| 1440 ? 400 px window and actual 200%/400% browser zoom | Beginning and end remain reachable by scrolling |
| HTML-Validate recommended rules | 0 errors and 0 warnings |
| CSS and JavaScript syntax | No errors detected |
| Rendered fonts and local resources | Rubik 300/400/500 and resources loaded correctly |
| Console and `git diff --check` during review | No errors or whitespace issues |

**Known limitations**

- Inactive period controls retain an approximate contrast ratio of 3.79:1 against their background. The axe-core review flags this against a 4.5:1 target for that text. The ?Report for? correction is already applied.
- Automated checks and keyboard testing do not replace screen reader testing. A real screen reader test has not been performed.
- Small visual differences remain compared with the JPG references, including avatar size and mobile card height.
- Tests and screenshots cover the local version. The public site should be checked again after publishing these changes.

## Future development

The agreed extension is a per-activity options menu with a ?View details? action for inspecting current and previous hours across Daily, Weekly and Monthly using `data.json`.

Before implementation, its presentation needs to be defined and opening, closing, keyboard navigation, accessible state and focus management checked. The original challenge does not specify this menu's actions.

## AI collaboration

I developed the HTML, CSS and JavaScript with ChatGPT/Codex providing guidance. The collaboration included milestone planning, concept explanations, code reviews, commit suggestions and functional, responsive and accessibility checks.

AI also drafted these README files and captured actual screenshots of the implementation. The documentation describes the final implementation and identifies future work and outstanding verification.

## Author and credits

Developed by [JesuSaid](https://github.com/JesuSaid). Challenge design and assets by [Frontend Mentor](https://www.frontendmentor.io). Project references are available in `design/`, and the original palette is documented in [style-guide.md](./style-guide.md).
