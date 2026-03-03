# Vijay Travels

## Current State
The app is a travel booking website with a header, 4 booking cards (car, bus, payment, address), and a footer. It uses a deep navy blue design with Framer Motion animations. No dark/light mode toggle, no animated road, no star effects.

## Requested Changes (Diff)

### Add
- Dark / light mode toggle button (light ↔ dark) in the header or below the hero
- Animated road strip with a moving car emoji (CSS keyframe animation) displayed between the hero and cards
- Twinkling star background visible only in dark mode (fixed position, z-index behind content)
- Dark mode color scheme: dark navy/teal backgrounds (#0f2027, #1c2b36), cyan primary (#00c6ff)

### Modify
- App to hold a `isDark` state that toggles a `.dark` class on the root element
- Header / hero area to include the toggle button
- index.css to add dark-mode CSS variables, road animation, car animation, and star/twinkle keyframes

### Remove
- Nothing removed

## Implementation Plan
1. Add `isDark` state to App.tsx with a toggle button
2. Apply `.dark` class to the outermost div when dark mode is active
3. Add dark mode CSS variables in index.css (bg, card, primary, road colors)
4. Add `.road` section component with `::before` dashed line animation and a car emoji with `carMove` keyframe
5. Add `.stars` fixed overlay with `::before` box-shadow star points and `twinkle` animation, only visible in dark mode
6. Place the road strip between the hero band and the cards grid
7. Style the toggle button pill with the primary color
