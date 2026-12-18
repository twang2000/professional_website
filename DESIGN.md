---
name: Tuan Wang Portfolio
description: A clear engineering portfolio with a playful harbor seal.
colors:
  ground: "#f6f8fc"
  ink: "#09163c"
  muted: "#343b50"
  blue: "#0866cf"
  line: "#ccd5e3"
  soft: "#e8f2ff"
typography:
  display:
    fontFamily: "Sarala, Arial, sans-serif"
    fontSize: "76px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Sarala, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Sarala, Arial, sans-serif"
    fontSize: "27px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Sarala, Arial, sans-serif"
    fontSize: "18px"
    lineHeight: 1.65
  label:
    fontFamily: "Sarala, Arial, sans-serif"
    fontSize: "14px"
    lineHeight: 1.5
rounded:
  button: "8px"
  card: "12px"
  icon: "9px"
  seal-control: "8px"
spacing:
  grid-gap: "24px"
  action-gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "#0756af"
  button-outline:
    backgroundColor: "transparent"
    textColor: "#075ec9"
    rounded: "{rounded.button}"
    padding: "12px 28px"
  button-outline-hover:
    backgroundColor: "#e7f0ff"
  project-card:
    backgroundColor: "#ffffff66"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "22px 26px 24px"
---
# Design System: Tuan Wang Portfolio

## Overview
**Creative North Star: "The Clear Introduction"**

A clear, personal engineering portfolio with a cool near-white ground, deep navy typography, and blue actions. The approved composition gives the name, work, and recruiter actions generous space. A prominent procedural plush seal sits in its own padded hero column, following the user-supplied soft-toy reference. It showcases interaction and animation without obscuring the text or actions.

**Key Characteristics:**
- Clear sans-serif hierarchy and generous whitespace.
- Quiet outlined cards with pale blue icon tiles.
- A playful Three.js coding showcase with a round plush seal.

## Colors
A cool, restrained palette puts navy text and blue actions on a near-white ground.

### Primary
- **Action Blue** (`#0866cf`): filled primary actions and their borders.

### Neutral
- **Cool Paper** (`#f6f8fc`): page ground.
- **Deep Navy** (`#09163c`): headings, navigation, and default text.
- **Slate Text** (`#343b50`): secondary prose, captions, and footer.
- **Quiet Outline** (`#ccd5e3`): card borders and section separators.
- **Ice Blue** (`#e8f2ff`): icon tiles and seal-control hover fill.

Links use `#075ec9`; focus outlines use `#165bc4`. The seal uses near-white plush material, pink cheeks, dark glossy eyes, and pale gray forehead marks, with transparent canvas surroundings.

## Typography
**Display / Body / Label Fonts:** self-hosted Sarala, Arial, sans-serif. Regular and bold weights provide a consistent, approachable voice.

### Hierarchy
- **Display:** 76px bold name, tightening to 68px, 66px, then 55px at the responsive thresholds.
- **Headline:** 44px bold hero statement, reducing to 38px, 40px, then 31px.
- **Title:** 27px bold project titles; general section headings use 36px and the Projects heading uses 40px.
- **Body:** 18px / 1.65 base; hero copy uses 22px / 1.6, reducing to 20px, 21px, and 18px. Card prose uses 18px / 1.5 on desktop.
- **Label:** 16px seal caption and 14px footer; secondary seal instructions and controls use 13px, reducing to 12px.

## Layout
The home surface has a 1440px maximum container with 28px side padding. The header spans the viewport and uses a minimum height of 82px. The desktop hero uses a 1.45fr / 1fr grid with a 48px gap and 48px 20px 56px padding. Its seal column has a 360px canvas and independent padding for the caption and controls. Primary actions use a wrapping flex row with a 16px gap.

Project summaries form three equal columns with a 24px gap. At 900px and below they stack, navigation wraps onto its own row, and the seal moves into normal flow below the actions. At 480px and below the home gutters are 22px. Interior pages have a 1080px container, 40px side padding, and a 76ch prose measure. The 1200px threshold reduces typography and grid gap; the 900px threshold stacks the hero. The mobile canvas is 300px high and the camera adapts to keep the animated silhouette inside its bounds.

## Elevation & Depth
Most depth comes from borders and translucent white card surfaces. Cards do not lift on hover. The procedural seal receives directional and hemisphere lighting, a soft contact shadow, and a fine procedural bump texture.

**Shadow Vocabulary:** `0 4px 14px #1b4a8d1f` appears on filled button hover. The seal uses a soft runtime radial contact shadow whose scale and opacity follow its hop.

## Shapes
Buttons have 8px corners, project cards 12px, icon tiles 9px, and seal controls 8px. Cards and dividers use 1px outlines; primary buttons use 1.5px borders. Line icons are inline SVG with rounded caps and joins. The seal uses one continuous plush head-and-body surface elongated toward the tail, and paired front and rear flippers, glossy eyes, pink cheeks, and stitched smile and whisker curves.

## Components
**Primary action — clear and substantial.** Blue fill, white bold text, 62px minimum desktop height, 12px 28px padding, and an optional outlined SVG icon. Hover darkens to `#0756af` with the ambient shadow.

**Outline action — quiet companion.** Transparent fill, blue border and link-blue text; hover fills with `#e7f0ff`. Mobile hero actions reduce to 52px minimum height.

**Navigation — direct text links.** Navy labels with a 3px transparent bottom border. Hover and current-page state reveal `#1474e2`. The brand stays bold and unadorned.

**Project card — readable work summary.** A pale icon tile precedes a bold title, description, contribution, and bottom-aligned text link. Background is `#ffffff66`; border uses Quiet Outline. The link gains an underline on hover.

**Seal exhibit — a plush coding showcase.** A dedicated responsive hero column with a transparent 360px desktop stage, caption, three 44px-minimum controls, and a How it works link. Drag or arrow keys rotate; Home resets the view; tap, Enter, Space, or Say hello waves; H, double-tap, or Happy hop triggers a decaying bounce with squash and stretch. Reduced motion starts paused and offers static greeting and happy poses. Motion stops offscreen and in hidden tabs. WebGL failure shows readable fallback text and disables all three controls; JavaScript-disabled visitors receive explanatory text.

Links, buttons, and canvas use a 3px `#165bc4` focus outline with 5px offset. Disabled buttons have half opacity and the default cursor. Buttons retain native pressed feedback; the canvas changes from grab to grabbing while active. No form or error-input component exists.

## Do's and Don'ts
### Do:
- **Do** use Sarala with Arial and sans-serif fallbacks.
- **Do** keep blue actions prominent and project summaries readable.
- **Do** provide visible keyboard focus, reduced motion, and a readable 3D fallback.

### Don't:
- **Don’t** place the seal over the title or recruiter actions.
- **Don’t** replace the procedural seal with shipping raster artwork.
- **Don’t** introduce unsupported project claims or simulated product screenshots.

The seal keeps natural width and facial proportions. The original rounded head mesh extends smoothly backward along the nose-to-tail axis into a single continuous body, at two-thirds of the previous body length, ending in paired hind flippers. The lower hemisphere is smoothly compressed into a shallow curved belly, with a continuous transition at its sides and a lowest resting point aligned with the shadow. It is less rounded than the upper hemisphere. A damped spring drives a small rear-body shader wobble on waves, hops, and dragging; the face and lowest resting point stay stable, and pausing or reduced motion disables the wobble. There is no separate torso or neck. A three-quarter camera view makes the body length visible. The stage is 360px high on desktop/tablet,350px on compact desktops, and300px on phones.

The seal stage is a rounded, lightly outlined play box with a pale blue floor. Visitors grab the actual seal mesh, drag in screen space, and release for capped momentum and low-restitution bounces. Gravity settles it onto the bottom; the shadow follows horizontally and fades as it lifts. Pose-aware projected bounds align contacts with the room and preserve hop clearance. Arrow keys move, Shift plus horizontal arrows rotate, and Home/Escape or Reset seal restores its resting position. Pointer capture handles releases outside the canvas, cancellation stops momentum, and paused/reduced motion permits direct placement without inertia.

Play-box rotation includes yaw momentum from horizontal sweeps, grab-point torque for tilt, collision torque, and floor damping that restores a resting angle. Tilt is bounded to keep the plush inside the frame. The squish multiplier is 1.3 for both shader ripple and squash/stretch; paused movement allows direct pose changes without inertia.

The play box has visible beveled side walls (22px) and a shallow floor (55px). Collision planes use projected body/flipper samples per pose, rather than a fixed safety envelope, to align contact with the visible walls and floor as the seal turns. The shadow stays on the floor and fades with lift. Hops retain their clearance.
