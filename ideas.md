# Protocol Drift — Design Ideas

<response>
<probability>0.07</probability>
<idea>

## Approach A: Terminal Brutalism

**Design Movement:** Brutalist Web + Hacker Terminal Aesthetic

**Core Principles:**
1. Raw, undecorated structure — borders are hard lines, not soft shadows
2. Monospace-first typography; proportional type only for headings
3. High-contrast neon-on-black palette with deliberate harshness
4. Content hierarchy through spacing and weight, never decoration

**Color Philosophy:**
- Background: near-black `#0a0c0f`
- Primary accent: acid green `#39ff14` (classic terminal phosphor)
- Secondary accent: amber `#ffb300` for warnings
- Destructive/alert: red `#ff2d55`
- Muted text: `#4a5568`
- Emotional intent: create the feeling of an actual attack terminal — intimidating, purposeful, zero fluff

**Layout Paradigm:**
- Full-width asymmetric split: left 30% sidebar with step navigator, right 70% content pane
- Sidebar has hard left border in accent green
- Content pane uses a "scanline" CSS overlay for CRT texture
- No rounded corners anywhere; all borders are 1px solid

**Signature Elements:**
1. Blinking cursor `_` appended to active section headings
2. Typing animation for code blocks (characters appear sequentially on first view)
3. Horizontal rule replaced with `<!-- ──────────── -->` ASCII dividers

**Interaction Philosophy:**
- Clicking a step "types" the section title before revealing content
- Copy buttons flash green then revert — no toast, just raw visual feedback
- Hover states invert foreground/background (classic terminal selection)

**Animation:**
- Entrance: sections slide in from left with 120ms ease-out, staggered 40ms per item
- Code blocks: character-by-character reveal at ~18ms/char, skippable on click
- All transitions ≤200ms; zero bounce or spring

**Typography System:**
- Headings: `JetBrains Mono` Bold — monospace even for display
- Body: `JetBrains Mono` Regular 14px/1.7
- Code: same font, smaller, with background `#111418`

</idea>
</response>

<response>
<probability>0.08</probability>
<idea>

## Approach B: Redacted Intelligence Dossier

**Design Movement:** Cold War Document Aesthetic + Classified File UI

**Core Principles:**
1. Simulate a declassified intelligence briefing — paper texture, redaction bars, stamps
2. Serif display type for authority; monospace for technical content
3. Muted, desaturated palette punctuated by red "CLASSIFIED" stamps
4. Content is structured like a mission dossier with numbered sections

**Color Philosophy:**
- Background: aged paper `#f5f0e8`
- Text: near-black ink `#1a1a1a`
- Accent: redaction red `#c0392b`
- Secondary: olive drab `#556b2f`
- Emotional intent: make the attacker feel like they are reading a real mission briefing — serious, procedural, slightly ominous

**Layout Paradigm:**
- Single-column document layout, max-width 780px, centered
- Sections separated by thick red horizontal rules
- Left margin gutter with section numbers in large faded type
- Sticky "MISSION STATUS" tracker in top-right corner

**Signature Elements:**
1. Black redaction bars over sensitive placeholder text (animated reveal on hover)
2. Red rubber-stamp overlays on completed sections ("EXECUTED", "CONFIRMED")
3. Paper grain texture via CSS noise filter

**Interaction Philosophy:**
- Completing a step applies a red stamp animation
- Redacted text reveals on hover with a "declassify" tooltip
- Print-friendly layout — the whole guide looks good on paper too

**Animation:**
- Stamp: scale from 1.4 → 1.0 with slight rotation, 180ms ease-out
- Section entrance: fade-in + 4px upward translate, 200ms
- Redaction reveal: clip-path wipe left-to-right, 300ms

**Typography System:**
- Headings: `Playfair Display` Bold — authoritative serif
- Body: `Source Serif 4` Regular 16px/1.8
- Code: `JetBrains Mono` on `#e8e3d8` background

</idea>
</response>

<response>
<probability>0.06</probability>
<idea>

## Approach C: Neon Noir Cyberpunk Dashboard

**Design Movement:** Cyberpunk UI / Synthwave Dashboard

**Core Principles:**
1. Dark glass-morphism panels with neon border glows
2. Asymmetric grid — panels of varying height and width, not uniform cards
3. Color as information: each attack phase has a distinct neon hue
4. Motion is ambient — subtle pulsing glows, scanlines, particle drift

**Color Philosophy:**
- Background: deep navy-black `#070b14`
- Panel surface: `rgba(255,255,255,0.04)` glass
- Phase 1 (Recon): cyan `#00e5ff`
- Phase 2 (Attack surface): magenta `#e040fb`
- Phase 3 (Exploit): amber `#ffab00`
- Phase 4 (Exfil): green `#69ff47`
- Emotional intent: high-energy, cinematic — this is a mission, not a tutorial

**Layout Paradigm:**
- Full-viewport dashboard with a top navigation bar and a main content area
- Content area uses a masonry-style asymmetric grid
- Active phase card expands to fill 60% width; others compress to 20%
- Progress tracker is a horizontal timeline at the top with glowing nodes

**Signature Elements:**
1. Glowing neon border on active card (color matches phase)
2. Ambient particle field in hero section (CSS-only, no canvas)
3. HUD-style corner brackets on code blocks

**Interaction Philosophy:**
- Clicking a phase node triggers a "system boot" sequence for that section
- Code copy triggers a brief neon flash on the entire block
- Scroll-triggered entrance animations for each panel

**Animation:**
- Panel entrance: scale(0.96) → scale(1) + opacity 0→1, 200ms ease-out
- Glow pulse: keyframe animation, 2s infinite, subtle brightness oscillation
- Phase transition: active card expands with 300ms cubic-bezier(0.23,1,0.32,1)

**Typography System:**
- Headings: `Orbitron` Bold — futuristic geometric sans
- Body: `IBM Plex Mono` Regular 14px/1.75
- Labels: `Orbitron` Medium, uppercase, tracked

</idea>
</response>
