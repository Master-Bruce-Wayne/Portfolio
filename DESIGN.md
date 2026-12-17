---
name: Sujal Agarwal
description: A software portfolio that moves from a sky scene to a horizontal gallery.
colors:
  orange: "#ff580e"
  sky: "#92c6f5"
  ink: "#080e15"
  paper: "#f5f6f3"
  white: "white"
  copy: "#d1dbe8"
  tech: "#a4bcda"
  night: "#0a1024"
  record: "#d3dcef"
  rule: "#516697"
  blue: "#2145e5"
  lemon: "#ffdf68"
  focus: "#f75b12"
  selection: "#ffb049"
typography:
  name:
    fontFamily: "Orbitron Variable, sans-serif"
    fontWeight: 900
    fontSize: "min(7.2vw, 14svh)"
    lineHeight: 1
    letterSpacing: "-.025em"
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontWeight: 400
    fontSize: "18vw"
    lineHeight: 1
    letterSpacing: "-.025em"
  project:
    fontFamily: "Anton, Impact, sans-serif"
    fontWeight: 400
    fontSize: "9vw"
    lineHeight: 1
    letterSpacing: "-.025em"
  section:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontWeight: 800
    fontSize: "clamp(34px, 3.15vw, 64px)"
    lineHeight: 1.08
    letterSpacing: "-.04em"
  body:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontWeight: 480
    fontSize: "clamp(17px, 1.44vw, 29px)"
    lineHeight: 1.52
    letterSpacing: "-.01em"
  accent:
    fontFamily: "Permanent Marker, cursive"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-.04em"
  action:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontWeight: 760
    letterSpacing: "-.02em"
rounded:
  pill: "100px"
  circle: "50%"
  menu: "18px"
spacing:
  edge: "4vw"
  compact-edge: "5vw"
  content: "7vw"
  links: "1.8em"
components:
  resume:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: ".86em 1.48em"
  project-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: ".86em 1.48em"
  pill-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  navigation:
    typography: "{typography.action}"
    textColor: "{colors.ink}"
    padding: ".55em 0"
  explore:
    rounded: "{rounded.circle}"
    size: "3.65em"
  copy-email:
    rounded: "{rounded.circle}"
    size: "2em"
  achievement:
    backgroundColor: "{colors.night}"
    textColor: "{colors.record}"
    typography: "{typography.body}"
---
# Design System: Sujal Agarwal

## Overview

**Creative North Star: "Through the clouds"**

The name sits in the sky above the helmet. An orange star connects the final letter to the orbital S monogram. A thin ellipse and a single moving dot carry the eye around the helmet.

The gallery slides sideways. Indexra appears on a retro computer and Code-It-Up on an arcade cabinet. Both screens play illustrative examples.

**Key Characteristics**

- Condensed uppercase titles
- Open layouts with large areas of sky or ink
- Circular controls and fine strokes

## Colors

Orange marks the orbiting dot, active timeline year and hovered pills. Use ink on the daylight sky and warm paper. Pair white text with cobalt blue for Indexra and dark ink with tangerine for Code-It-Up. Highlight key results with yellow brush strokes on light surfaces and gold lettering against the night sky.

## Typography

Use one selectable heading in uppercase Orbitron for the name. Leave clear space above the helmet and below the navigation. Use dark navy on amber for text selections throughout the site. Set project titles and years in Anton. Use Bricolage Grotesque for explanations, controls and achievement titles. Reserve Permanent Marker for individual words in headings and the main statement. Limit achievement paragraphs to 51ch.

## Layout

Place the header and footer links at the edge inset and the work and biography at the content inset. On wide screens, project text sits to the left of its device. Leave the edge of the adjacent project in view. Align the years to the left of the timeline and the achievements to the right.

At aspect ratios up to 11:10, stack the name and shade the lower sky behind white copy. At widths up to 760px or ratios up to 4:5, use the compact inset. At widths up to 720px, put each year above its entries and align the timeline to the left.

## Elevation & Depth

Layer the sky, lettering, orbit and astronaut without box shadows. Three illustrated cloud layers cover the entire viewport before the gallery replaces the hero. A paper airplane travels between the layers. The two posters share a horizontal track. Place the devices above the text in portrait layouts and stack the posters in document order for reduced motion.

## Shapes

Pair thin circles and long pills with straight, single-pixel rules. The compact navigation panel has softened corners.

## Components

- Center desktop navigation and draw an underline on hover. Keep the résumé visible beside the compact menu.
- Lift hovered pills by 3px and move their arrows diagonally. Give keyboard focus a 3px orange outline with 5px clearance.
- Fill the outlined exploration and copy controls with ink on hover. Show copy feedback beneath the address.
- Draw a single straight line through the star markers. Fill it in orange as the reader scrolls. Keep every achievement readable with reduced motion.

## Do's and Don'ts

- Do keep project descriptions and links readable independently of the screen illustrations.
- Do preserve visible focus and instant anchor navigation with reduced motion.
- Don't place project copy in raised cards.
- Don't rely on the astronaut animation to reveal navigation.



