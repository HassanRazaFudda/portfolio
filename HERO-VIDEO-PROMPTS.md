# Hero scroll video: version 2 prompts (Google Flow / Veo)

## Version 3: one fresh prompt (use this first)
Flow, Text to Video, Veo Quality, 16:9, 8 seconds, 4 variations, 1080p.
```
Photorealistic 8-second video, one continuous shot, 16:9, locked-off camera on a tripod with only a very slow, smooth push-in at a constant speed. A light-oak desk in a bright, quiet small-business office, seen from a slightly raised three-quarter angle. A silver laptop with no logo stands open on the desk, center-left of the frame, its screen dark and switched off. Around it the desk is cluttered: loose paper order slips, crumpled receipts, yellow and pink sticky notes, an open paper ledger, a calculator and a smartphone lying face-up. A small green plant in a ceramic pot sits on the far left by a window. The right 40 percent of the frame is calm: a plain warm off-white wall and empty desk.
At the start, the laptop screen gently wakes up and glows soft white. Then, one by one, at a slow and steady pace spread evenly across the whole 8 seconds, the papers, receipts and sticky notes lift off the desk, drift through the air in soft curved paths and slide into the laptop screen, where they turn into neat rows and rounded cards on a clean, minimal business dashboard with one small rising line chart in deep green. By the final second the desk is clean and empty except for the laptop, the phone and the plant, and the dashboard is fully built.
The laptop stays in exactly the same position for the whole video and never moves. The same desk, wall and window from the first frame to the last. Soft warm daylight from the left, constant, no flicker. Neutral palette of light oak, paper white, warm grey and one deep green accent. 35mm lens, shallow depth of field, calm, premium and satisfying, like a high-end product film.
No people, no hands, no readable text, no logos, no cuts, no fades, no dissolves, no change of location, no sudden movements, no neon, no blue or purple light.
```

## What went wrong with take 1

- **The ending never arrived.** The camera slid along one long desk. Eight seconds was not enough to reach the laptop, so at about 6.8s Veo dissolved into a different desk. I had to cut the video there, so the laptop, which was the point of the story, is missing.
- **The story was too quiet.** A camera sliding past still objects does not show anything *happening*. Visitors cannot tell what it means.

## The new idea: "Paperwork goes into the software"

The camera starts on a messy desk: paper orders, receipts, sticky notes and a phone full of messages next to a closed laptop. As the visitor scrolls, **the laptop opens, the papers lift off the desk and fly into the screen**, and the screen lights up with a clean, organized dashboard. The desk ends up empty and calm.

In one look, anyone can see that the manual work goes into the software and the mess disappears. Played backward (scrolling up), the papers fly back out, which also looks good.

## Why this version will reach the ending

1. **Both ends are fixed with images first.** You make the start image, then *edit that same image* to make the end image. Both frames then show the same desk, the same light and the same camera position.
2. **Frames to Video** makes Veo travel from your start image to your end image. It has no room to invent a different desk.
3. **The camera barely moves** (a small, slow push-in). Veo spends the 8 seconds on the action, not on travelling.

## Rules for every take

| Rule | Why |
|---|---|
| One shot. No cuts, dissolves or fades. | A cut looks broken when scrubbed. |
| Same desk, light and camera position at the start and the end | This is what went wrong in take 1. |
| The action fills the whole 8 seconds, at a steady pace | Even scroll feel. Nothing should happen all at once in one second. |
| Laptop and papers in the **left 55%** of the 16:9 frame; the right side stays calm | On desktop the headline sits on the right. |
| No people, faces or hands | AI hands warp from frame to frame. |
| No readable text or logos, on paper or on the screen | AI text comes out as gibberish. The dashboard should be simple blocks, lines and a chart shape. |
| Constant warm daylight, no flicker | Flicker is very visible when scrubbing. |
| Avoid robots, glowing orbs, neon, purple or blue light, holograms | These are the "AI website" clichés. |
| Colors: light oak, paper white, warm grey, one deep green accent | Matches the site's off-white background and green accent (#1E5B47). |

## Settings in Flow

- Model: the best **Veo** model you have (Quality, not Fast).
- Mode: **Frames to Video**, with a start frame and an end frame.
- Length: 8 seconds. Download at **1080p** (upscale if offered). Sound is not needed.
- Make **4 variations** and keep the steadiest one.
- Make the desktop version (16:9) first. Only make the mobile version (9:16) once desktop looks right.

---

## Desktop (16:9)

### Step 1: start image
```
Photorealistic photo, 16:9. A light-oak desk in a bright, quiet small-business office, seen from a slightly raised three-quarter angle. In the center-left of the frame, a closed silver laptop with no logo lies flat on the bare desk, in the exact spot where it will later stand open, surrounded by clutter: loose paper order slips, handwritten receipts, yellow sticky notes, an open paper ledger, a calculator, and a smartphone lying face-up with a glowing notification screen (out of focus, no readable text). The right 40 percent of the frame is calm: a plain warm off-white wall and empty desk. Soft warm daylight from a window on the left, gentle shadows. Neutral palette of oak, paper white and warm grey, with one small deep-green plant. 35mm lens, shallow depth of field, premium editorial photography. No people, no hands, no readable text, no logos.
```

### Step 2: end image (edit the start image, do not write a new prompt)
Open the start image in Flow and use **edit image** with this instruction. Editing the same image keeps the desk, the light and the camera identical.
```
Keep the exact same desk, camera angle, lighting, wall, plant and composition. Remove all the papers, receipts, sticky notes, the ledger and the calculator, so the desk is clean and empty. The laptop stays in exactly the same spot but is now open, facing slightly toward the camera, and its screen shows a clean, bright business dashboard made only of simple shapes: a sidebar, a few neat rows, rounded cards and one small rising line chart, in white, warm grey and deep green. The screen is softly lit and slightly out of focus. No readable text, no logos. The phone lies face-down. Everything else stays identical.
```

### Step 3: the video (Frames to Video)
Start frame = step 1. End frame = step 2.
```
One continuous shot with no cuts. The camera pushes in very slowly and smoothly toward the laptop at a constant speed. The laptop lid opens slowly and the screen lights up. One by one, at a steady pace across the whole 8 seconds, the paper slips, receipts and sticky notes gently lift off the desk, float through the air in soft curved paths, and slide into the glowing laptop screen, where they become neat rows and cards on a clean dashboard. The desk gradually becomes clean and calm. Constant warm daylight with no flicker. Calm, premium and satisfying, like a high-end product film. The laptop never moves or slides: it stays in exactly the same spot on the desk and only its lid opens. It is the same laptop from the first frame to the last. No people, no hands, no readable text, no logos, no cuts, no fades, no change of location.
```

### Note: take 2 (fba2058f)
Take 2 was close, but at about 1 second the laptop jumped to a different spot. The prompts above are already updated to fix that, so use them exactly as they are.

### If the papers move too fast or all at once
Add this line at the end of the step 3 prompt:
```
The papers move slowly and are evenly spread over the full duration: a few papers in the first seconds, a few in the middle, the last ones near the end. Nothing happens suddenly.
```

---

## Mobile (9:16)

Repeat the same three steps with these changes:

- **Start image:** use the step 1 prompt, but replace "16:9" with "9:16 vertical", and replace the composition sentences with:
  `The laptop and the clutter sit in the lower half of the frame. The upper 45 percent is a plain warm off-white wall, calm and empty.`
- **End image:** edit the mobile start image with the same step 2 instruction.
- **Video:** the same step 3 prompt.

The headline sits at the top on phones, so the action must stay in the lower half.

---

## Before you send it to me, check:

- [ ] The video goes all the way to the open laptop with the dashboard, with no dissolve.
- [ ] The desk, wall and light look the same at the start and at the end.
- [ ] No text or logo can be read anywhere.
- [ ] Nothing jumps or appears suddenly in any one second.
- [ ] Desktop: the right side is calm. Mobile: the top is calm.

Send me the files and I will turn them into frames for the site. If the mobile version is ready, phones will use it instead of a crop of the desktop video.
