# Design system

## Identity

The original logo retains its artwork and colours. Caroline’s palette uses soft lavender for approximately 60% of the visual field, brand purple for 30%, sage for 7% and butter yellow for 3%. Dark plum carries body text. These proportions guide visual emphasis across responsive layouts.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F8F5FC` | Main backgrounds and reading surfaces |
| `--purple` | `#7952A3` | Primary actions, navigation and heading accents |
| `--purple-dark` | `#513372` | Deeper gradient stops and text on sage |
| `--sage` | `#A9BFA8` | Supporting icons, panels and tinted surfaces |
| `--butter` | `#F6DF92` | Small markers, selection and decorative rules |
| `--ink` | `#302638` | Headings and primary text |

## Typography and space

Georgia display headings, sparing italic purple emphasis and Arial/Helvetica body text. Local system fonts avoid remote font requests and uncertain source font licensing. Desktop content is capped at 1280px with generous gutters. Mobile uses 20px gutters, larger practical touch areas and deliberately stacked image/copy sequences. Body copy is generally 14–15px; captions and labels use a smaller secondary scale. No meaning relies on colour alone.

Sections use approximately 80–104px desktop vertical space and 55–64px on phones. Main breakpoints: 1200, 980, 768 and 540px. Course cards change from three to two to one column. The mobile menu becomes a labelled disclosure with Escape support and focus restoration.

## Components and imagery

Buttons distinguish solid primary actions from outlined secondary actions and text navigation. All have visible focus styles. Simple 2–3px card radii retain a professional tone; the larger image corner treatment appears only in editorial imagery. Course illustrations use `contain` so original clinical artwork remains fully visible. Hero and profile images reserve dimensions and use Next Image sizing. Images below the fold load lazily; the hero image is prioritised.

## Interaction and accessibility

Native form controls, labelled required fields, inline error messages, first-error focus and a clearly announced demo result. No submission endpoint, persistence or analytics. Skip link, landmark navigation, single page h1 and descriptive image alternatives. Restrained CSS hover and one viewport reveal; reduced-motion preferences disable transitions and reveal motion. WCAG automated scan results are provided separately. The source-provided portraits and other images are not independently authenticated; owner approval remains a pre-launch content task.
