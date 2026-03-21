# ChaiTailwind

A lightweight utility-first CSS engine in pure JavaScript. Write `chai-*` class names in HTML — ChaiTailwind scans the DOM at runtime, converts them to inline styles, and removes the original classes. No npm. No config. No build step.

Built for the **ChaiCode HQ Web Dev Cohort 2026** .

> I built this . The parser was the most satisfying part — once `parseClass()` worked cleanly, everything else just fell into place. Hover states were the tricky bit since inline styles can't do `:hover` natively, so I used JS event listeners instead.

---

## Live links

- **Landing page:** https://nawazish2.github.io/chai-tailwind
- **Demo:** https://nawazish2.github.io/chai-tailwind/demo.html

---

## How it works

```
chai-p-4        →  padding: 16px
chai-bg-blue    →  background-color: #3b82f6
chai-hover-bg-red  →  red background on mouseenter
chai-md-p-8     →  padding: 32px when window >= 768px
chai-animate-spin  →  CSS keyframe spin animation
chai-dark-bg-black →  black bg when prefers-color-scheme: dark
```

When the page loads, `chai.js`:

1. Injects keyframes for `animate-*` utilities once into `<head>`
2. Walks every DOM element with `querySelectorAll('*')`
3. For each `chai-*` class — parses it into prop + value, looks it up in the rules map, applies as inline style
4. Hover/focus classes get JS event listeners instead of inline styles
5. Responsive classes get queued and applied based on `window.innerWidth`
6. Dark mode classes check `prefers-color-scheme` before applying
7. All `chai-*` classes are removed after processing

---

## Installation

```html
<!-- 1. Write chai-* classes -->
<div class="chai-p-6 chai-bg-blue chai-text-white chai-rounded-lg chai-hover-bg-indigo chai-transition">
  Hello ChaiTailwind
</div>

<!-- 2. One script tag at end of body -->
<script src="chai.js"></script>
```

---

## Features

### Core utilities
Spacing, colors, typography, borders, layout, sizing, shadows, opacity, overflow, position, z-index, cursor, transforms, aspect ratio, object fit, grid.

### Hover states
```html
<button class="chai-bg-black chai-hover-bg-blue chai-transition">Hover me</button>
```
Uses `mouseenter` / `mouseleave` event listeners — no pseudo-class limitation.

### Focus states
```html
<input class="chai-border chai-focus-ring chai-focus-border-blue chai-outline-none">
```

### Group hover
```html
<div class="chai-group chai-cursor-pointer">
  <div class="chai-group-hover-bg-blue chai-rounded-full">icon</div>
  <p class="chai-group-hover-text-blue">Title changes on parent hover</p>
</div>
```

### Animations
```html
<div class="chai-animate-spin">spinner</div>
<div class="chai-animate-pulse">pulsing</div>
<div class="chai-animate-bounce">bouncing</div>
<div class="chai-animate-ping">ping</div>
<div class="chai-animate-fade-in">fades in</div>
<div class="chai-animate-slide-up">slides up</div>
```

### Responsive
```html
<!-- red on mobile, blue at sm, green at md, purple at lg -->
<div class="chai-bg-red chai-sm-bg-blue chai-md-bg-green chai-lg-bg-purple">
  Responsive
</div>
```
Breakpoints: `sm` 640px · `md` 768px · `lg` 1024px · `xl` 1280px

### Dark mode
```html
<div class="chai-bg-white chai-dark-bg-black chai-dark-text-white">
  Adapts to system theme
</div>
```
Reads `prefers-color-scheme: dark` on load.

### Custom hex colors
```html
<div class="chai-bg-[#ff6347] chai-text-[#ffffff]">Tomato</div>
<div class="chai-bg-[var(--brand-color)]">CSS variable</div>
```

### Transitions
```html
<div class="chai-transition">all properties</div>
<div class="chai-transition-colors">colors only</div>
<div class="chai-duration-300 chai-ease-in-out">custom duration</div>
```

---

## Utility reference

### Spacing
`chai-p-{n}` · `chai-px-{n}` · `chai-py-{n}` · `chai-pt/pb/pl/pr-{n}`  
`chai-m-{n}` · `chai-mx-{n}` · `chai-my-{n}` · `chai-mt/mb/ml/mr-{n}` · `chai-mx-auto`  
`chai-gap-{n}` · `chai-gap-x-{n}` · `chai-gap-y-{n}`

Scale: n × 4px (so `chai-p-4` = `padding: 16px`)

### Colors
`chai-bg-{color}` · `chai-text-{color}` · `chai-border-color-{color}`  
Colors: `red` `blue` `green` `yellow` `orange` `purple` `pink` `gray` `white` `black` `slate` `teal` `cyan` `indigo` `lime` `amber` `rose`  
Custom: `chai-bg-[#hex]` · `chai-bg-[var(--var)]`

### Typography
`chai-text-xs/sm/base/lg/xl/2xl/3xl/4xl`  
`chai-font-bold/semibold/normal/italic/mono`  
`chai-text-center/left/right/justify`  
`chai-uppercase/lowercase/capitalize`  
`chai-underline` · `chai-line-through` · `chai-truncate`  
`chai-tracking-tight/normal/wide/wider`  
`chai-leading-tight/normal/relaxed/loose`  
`chai-line-clamp-{n}`

### Layout
`chai-flex` · `chai-block` · `chai-inline` · `chai-inline-flex` · `chai-grid` · `chai-hidden`  
`chai-flex-col/row/wrap` · `chai-flex-1/auto/none` · `chai-flex-shrink-0` · `chai-flex-grow`  
`chai-items-center/start/end/stretch` · `chai-self-center/start/end`  
`chai-justify-center/between/around/end/start`  
`chai-grid-cols-{n}` · `chai-col-span-{n}`

### Borders
`chai-border` · `chai-border-t/b/l/r` · `chai-border-2/4` · `chai-border-none`  
`chai-rounded-sm/md/lg/xl/2xl/full/none` · `chai-outline-none` · `chai-ring`

### Sizing
`chai-w-{n}` · `chai-w-full/auto/screen`  
`chai-h-{n}` · `chai-h-full/auto/screen`  
`chai-min-w/max-w/min-h/max-h-{n/full/screen}`  
`chai-aspect-square` · `chai-aspect-video`

### Position
`chai-relative/absolute/fixed/sticky/static`  
`chai-inset-0` · `chai-top/bottom/left/right-{n}` · `chai-z-{n}`

### Effects
`chai-shadow-sm/md/lg/xl/none`  
`chai-opacity-{0-100}`  
`chai-overflow-hidden/auto/scroll`  
`chai-overflow-x/y-auto`

### Transitions & animations
`chai-transition` · `chai-transition-colors` · `chai-transition-transform`  
`chai-duration-150/200/300/500` · `chai-ease-in/out/in-out`  
`chai-animate-spin/ping/pulse/bounce/fade-in/slide-up/none`

### Transforms
`chai-scale-{n}` · `chai-rotate-{n}` · `chai-translate-x-{n}` · `chai-translate-y-{n}`

### Misc
`chai-cursor-pointer/default/not-allowed`  
`chai-select-none/text` · `chai-pointer-events-none`  
`chai-object-cover/contain` · `chai-appearance-none` · `chai-resize/resize-none`  
`chai-sr-only` · `chai-not-sr-only`  
`chai-whitespace-nowrap/normal` · `chai-break-words/break-all`

---

## Project structure

```
chai-tailwind/
├── chai.js       — engine: DOM walker, rules map, hover, responsive, dark mode, animations
├── index.html    — landing page
├── demo.html     — full showcase of all features
└── README.md
```

---

## Verification

```js
// open demo.html → Cmd+Option+I → Console

document.querySelectorAll('[style]').length
// returns 268+ — elements styled by chai.js

document.querySelectorAll('[class*="chai-"]').length
// returns 0 — all classes cleaned up after applying
```

---

## Known limitations

- No `:hover` via inline styles — solved with JS event listeners
- No real media queries — solved with `window.innerWidth` checks on resize
- `chai-mx-auto` works (handled as edge case), most `auto` values work too
- Pseudo-elements (`::before`, `::after`) not supported — needs a style tag

---

## Built by

**Nawazish Khan** — B.Tech CSE, IKGPTU  
Web Dev Cohort 2026 — ChaiCode HQ  
GitHub: [@nawazish2](https://github.com/nawazish2)  
Portfolio: [nawazishkhan.in](https://nawazishkhan.in)
