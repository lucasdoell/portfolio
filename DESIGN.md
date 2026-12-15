---
version: alpha
name: lucasdoell.me
description: The design system behind Lucas Doell's personal site. Large type on warm paper, small mono labels, and one accent color.
colors:
  day:
    paper: "#f4f1e9"
    ink: "#1f1d1a"
    graphite: "#5e5a53"
    rule: "#dad5c9"
    prussian: "#1e3f8c"
  night:
    sky: "#111318"
    frost: "#e9e7e1"
    dusk: "#8e9099"
    rule: "#262932"
    starlight: "#bcd3ff"
typography:
  display:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 288px
    fontWeight: 500
    lineHeight: 0.82
    letterSpacing: -0.055em
  display-italic:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: 300px
    fontWeight: 300
    lineHeight: 0.867
    letterSpacing: -0.035em
  page-title:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 200px
    fontWeight: 500
    lineHeight: 0.84
    letterSpacing: -0.055em
  link-display:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 96px
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: -0.045em
  section-title:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.035em
  statement:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: 40px
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: -0.01em
  lede:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.005em
  body:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
  small:
    fontFamily: "Switzer, ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
  label:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  none: 0px
  image: 6px
  lightbox: 10px
spacing:
  page-max: 1440px
  gutter: 64px
  label-column: 420px
  column-gap: 64px
  nav-height: 72px
  row: 20px
  block: 28px
  entry: 40px
  section: 120px
  section-lg: 160px
  section-xl: 200px
motion:
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  scrim-fade:
    duration: 220ms
    delay: 0ms
    timingFunction: ease-out
components:
  nav-link:
    textColor: "{colors.day.ink}"
    typography: "{typography.label}"
    height: 44px
  nav-link-current:
    textColor: "{colors.day.prussian}"
  label-link:
    textColor: "{colors.day.ink}"
    typography: "{typography.label}"
    height: 28px
  label-link-accent:
    textColor: "{colors.day.prussian}"
  theme-switch:
    textColor: "{colors.day.graphite}"
    typography: "{typography.label}"
    height: 44px
  skip-link:
    backgroundColor: "{colors.day.ink}"
    textColor: "{colors.day.paper}"
    typography: "{typography.label}"
    padding: 8px
  figure-image:
    rounded: "{rounded.image}"
  lightbox:
    backgroundColor: "rgb(12 14 18 / 0.95)"
    textColor: "{colors.night.frost}"
    rounded: "{rounded.lightbox}"
---

# Design system for lucasdoell.me

This file describes how [lucasdoell.me](https://lucasdoell.me) is designed, in the [DESIGN.md format](https://github.com/google-labs-code/design.md). The tokens above are the values the site uses. They live in [`src/styles/global.css`](https://github.com/lucasdoell/portfolio/blob/main/src/styles/global.css), and the components are in the same repository.

If you are an agent adding a page or a component to this site, follow this file. If you are building something else and like how this looks, you are welcome to borrow from it.

## Overview

The site is a personal site for a software engineer, and it has very little on it: a name, some writing about projects, a work history and a way to get in touch. I wanted the type to carry the page instead of cards, icons or illustrations. So each page has one piece of very large type, and everything else is set small around it.

There are two themes. Day is warm paper with dark ink. Night is a dark blue-black sky, and on the home page the hero sits on a pixel-art night sky that is drawn with WebGPU. Both themes use the same layout, type and spacing. Only the ten colors change.

What stays the same on every page:

- One dominant piece of type per page: the name on the home page, the page title elsewhere.
- Small uppercase mono labels for dates, places, roles and section markers.
- A two-column grid, with labels on the left and content on the right.
- Hairlines between things instead of boxes around them.
- One accent color, used for the link the reader is most likely to want.

## Colors

The palette is two neutrals and one accent in each theme. Neither theme uses pure white or pure black.

### Day

- **Paper** (`colors.day.paper`): the page background. A warm off-white.
- **Ink** (`colors.day.ink`): all primary text, and the strong rule under section heads. Contrast on paper is 14.9:1.
- **Graphite** (`colors.day.graphite`): secondary text and muted labels. 6.1:1 on paper.
- **Rule** (`colors.day.rule`): hairlines between rows and around images. It is a divider, never a text color.
- **Prussian** (`colors.day.prussian`): the accent. 8.7:1 on paper.

### Night

- **Sky** (`colors.night.sky`): the page background.
- **Frost** (`colors.night.frost`): primary text. 15.0:1 on sky.
- **Dusk** (`colors.night.dusk`): secondary text and muted labels. 5.8:1 on sky.
- **Rule** (`colors.night.rule`): hairlines.
- **Starlight** (`colors.night.starlight`): the accent. 12.3:1 on sky.

### How color is used

Components never use these colors by name. They use six roles, defined as CSS custom properties: `--bg`, `--fg`, `--muted`, `--line`, `--line-strong` and `--accent`. The theme decides what each role points to, so a component written with the roles works in both themes without any theme-specific CSS.

The accent marks the current page in the navigation and the one link in a group that leads further into the site, such as "Case study" or "Full history". Links that leave the site stay in the text color. Hovering the large email address turns it the accent color. The accent is not used for backgrounds, borders or body text.

Text selection inverts to the accent color with the background color as text.

## Typography

Three families, each with one job:

- **Switzer** (sans) sets the display type, headings and all body text.
- **Gambetta** (serif) is used in its light italic only, for the last name in the hero and for one-sentence statements.
- **Geist Mono** is used only for small uppercase labels. It never sets body text or code-like decoration.

All three are variable fonts, self-hosted as WOFF2 with `font-display: swap`. Switzer and Gambetta are from Indian Type Foundry, and Geist Mono is from Vercel.

### Hierarchy

Font sizes in the tokens are the sizes at a 1440px-wide window. The large sizes scale with the viewport, so the CSS uses `clamp()`. The ranges are below.

- **Display** (`typography.display`): the first name in the home page hero. `clamp(120px, 20vw, 288px)`.
- **Display italic** (`typography.display-italic`): the last name, set on the line below at 1.042 times the display size so the two lines look the same width.
- **Page title** (`typography.page-title`): the title of the About and Writing pages. `clamp(88px, 13.9vw, 200px)`. Case study covers use a smaller version, `clamp(64px, 11vw, 160px)`.
- **Link display** (`typography.link-display`): the email address in the contact section and the "next case study" link. `clamp(46px, 6.7vw, 96px)`.
- **Section title** (`typography.section-title`): "Work", "Experience" and other section heads. `clamp(40px, 3.9vw, 56px)`.
- **Statement** (`typography.statement`): the one-sentence summary of a project or a decision. `clamp(30px, 2.8vw, 40px)`, with `text-wrap: pretty`.
- **Lede** (`typography.lede`): the introduction in the hero.
- **Body** (`typography.body`): paragraphs, at most 640px wide.
- **Small** (`typography.small`): notes in lists and secondary lines.
- **Label** (`typography.label`): uppercase, letter-spaced mono. The text is written in sentence case in the source and uppercased with CSS.

Large type gets tighter letter-spacing as it gets bigger, from -0.01em on statements to -0.055em on the display size. Labels are the only text with positive letter-spacing.

Times and other changing numbers use tabular figures so they do not shift as they update.

## Layout

The page is a single column up to 1440px wide, with a gutter on each side of `clamp(20px, 4.45vw, 64px)`. The night sky and the case study covers ignore the column and run edge to edge.

Inside the column, most sections use the same two-column grid: a label column up to 420px wide, a gap of `clamp(32px, 4.45vw, 64px)`, and a content column that takes the rest. Labels, dates and facts go on the left. Headings, paragraphs, links and images go on the right. Lists of rows add a third, auto-width column on the right for a date or a tag.

Below 900px the grid becomes one column, with the label above the content. Below 640px the navigation wraps to two rows, with the name and the theme switch on the first and the links on the second.

Vertical spacing is generous and uneven on purpose. Sections are separated by 120px, 160px or 200px, and the space grows toward the end of the page. Inside a section, blocks are 28px apart and rows have 20px of padding. These shrink by about a third on phones.

On a desktop the hero fills the window below the navigation and is never shorter than 680px. Below 900px it is as tall as its content.

The About page has a print stylesheet that turns it into a one-page US Letter résumé: 9.2pt type, navigation and portrait hidden, and the day palette whichever theme is active.

## Elevation & Depth

The site is flat. There are no shadows, no cards and no raised surfaces. Things are separated by space and by 1px hairlines: a strong one in the text color under a section head, and light ones in the rule color between rows.

The only layer above the page is the image lightbox, which covers the whole window with a 95% opaque dark scrim.

## Shapes

Corners are square by default. Screenshots get a 6px radius and a 1px border in the rule color, and the image in the lightbox gets 10px. The portrait is a square-cornered rectangle in a 4:5 ratio.

There are no pills, no rounded buttons and no icons. Arrows are text characters (→ and ↗), and they are hidden from screen readers.

## Motion & Micro-interaction

Very little moves. Links change underline or color on hover with no transition. The lightbox fades in over 220ms while the image scales up from 97%.

The night sky is the one continuous animation. Stars twinkle slowly in steps, the sky shifts slightly with the pointer, and a shooting star crosses now and then. All of that stops when the visitor has asked for reduced motion: the sky still draws, but it holds still. Smooth scrolling to anchors and the lightbox animation are also turned off. If WebGPU is not available, the hero shows a still image of the same sky.

## Voice & Content Strategy

- Copy is in the first person and uses plain sentences. A project is explained by saying what led to it, what was built and why.
- No slogans or taglines. A statement says what the thing is or what was decided.
- Labels are short nouns: "Role", "Stack", "License". Dates are written as "Sep 2026 — Now" in labels and "September 2026" in sentences.
- Numbers are exact when they are stable and rounded down with a plus sign when they are still growing ("2,300+").
- Link text says where the link goes. A link that repeats on a page, such as "Case study", carries the project name for screen readers.

## Components

### Navigation

Three or four label links in a row: the name on the left, the page links in the middle and the theme switch on the right. It is 72px tall on a desktop, with a hairline below. Each link is 44px tall so it is easy to tap. The current page is in the accent color.

### Theme switch

A text button that reads "Day / Night". The active theme is in the text color and the other is muted. Its accessible name includes which theme is on. The choice is saved, and it is applied before the first paint so the page does not flash.

### Label links

Most links on the site are mono labels. They are 16px tall as text, with padding that makes them 28px tall to tap. They underline on hover, with a 1px line 4px below the text. Focus shows a 2px outline in the accent color, 4px away from the element.

### Work entry

The main unit of the home page. The left column has the entry number and project name as the heading, its dates, and a short list of facts as label and value pairs. The right column has a serif statement, a paragraph, the links and sometimes a screenshot. Entries are separated by a hairline.

### Rows

Experience and the "Also" list are rows: a name in medium weight, a muted description and a label on the right. Rows are separated by hairlines, and the list has no outer border.

### Figures

Screenshots have a mono caption below that starts with a figure number ("Fig. 02"). A figure can have a day image and a night image, and the one that matches the theme is shown. Clicking a screenshot opens it in the lightbox. The Escape key, the close button or a click outside the image closes it, and focus returns to the image that opened it.

### Case study pages

A case study is a cover with a large title and a serif tagline, a row of facts, an overview, a list of numbered decisions and sometimes three large figures. The Polaris case study uses Polaris's own pixel-art cover and wordmark. That artwork belongs to Polaris and is not used anywhere else on the site.

### Hero

The home page hero has a label in each top corner, the name in display type at the bottom left, a small portrait with a figure caption and the lede at the right. The clock in the top corner shows the local time in New Jersey.

## Do's and Don'ts

### Do

- **Do** give each page one piece of very large type and set everything else small.
- **Do** use the six color roles (`--bg`, `--fg`, `--muted`, `--line`, `--line-strong`, `--accent`) so a component works in both themes.
- **Do** put labels, dates and facts in the left column and content in the right.
- **Do** separate things with space and 1px hairlines.
- **Do** keep body text at 17px on a 28px line and no wider than 640px.
- **Do** check new work in both themes, at a 390px-wide window, and with reduced motion turned on.
- **Do** keep text contrast at 4.5:1 or better. The muted colors are the lowest the palette goes.

### Don't

- **Don't** add cards, drop shadows, gradients or rounded buttons.
- **Don't** add icons or icon tiles. Use a label.
- **Don't** use pure white or pure black. Use paper, ink, sky and frost.
- **Don't** use the accent for more than a link or two in any one view, and never as a background.
- **Don't** set body text or headings in the mono font. It is for labels.
- **Don't** use Gambetta upright or in bold. It appears in light italic only.
- **Don't** add a third typeface for text, or a second accent color.
- **Don't** animate layout, and don't add motion that keeps running outside the night sky.
