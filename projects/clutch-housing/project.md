---
title: Clutch Release Button Housing
org: Panther Motorsports · FIU Formula SAE
role:
start: 03/2026
end: 03/2026
category: CAD
skills: CAD, Manufacturing
tags: SolidWorks, Print-in-place mechanism, Design for serviceability, FSAE, PLA
cover: images/01-installed-on-car.jpg
cover alt: Printed button housing clamped to the shifter pipe next to the clutch lever
cover position: center
hover: images/02-cad-render.jpg
model:
model alt:
---

## Summary
A printed housing that holds the electrical team's clutch-release sensor board next to the clutch lever, so the lever presses its button reliably for data acquisition. It has a print-in-place button and a removable backpiece, so the board can be serviced without taking the housing off the car.

## Specs
- Mounting: Over shifter pipe + hose clamp
- Button: Print-in-place, one piece
- Board access: Slide-out, removable back
- Material: PLA
- Built for: Electrical team (DAQ)

## Gallery
- images/01-installed-on-car.jpg | Installed on the shifter pipe next to the clutch lever.
- images/04-lever-pressing-button.jpg | Pulling the lever presses the printed button.
- images/02-cad-render.jpg | SolidWorks model of the housing.
- images/05-cad-backpiece-board-rails.jpg | Removable backpiece with rails the board slides into.
- images/06-cad-transparent-side.jpg | Transparent side view showing the internal layout.
- images/07-design-sketch.jpg | Dimensioned design sketch with detail views (mm).

## Problem
The electrical team built a sensor board with a small button to log when the driver releases the clutch, for data acquisition. They needed a housing that would hold the board next to the clutch lever so the lever presses the button reliably. They told me where it had to go and what it had to do. Every design decision after that was mine.

## Solution
A printed housing that slides over the shifter pipe and is held in place with a hose clamp. When the driver pulls the lever, it presses a printed button on the housing face, which then presses the small button on the board.

## Design Details
- **Hand sketch first:** I started with a dimensioned sketch, with detail views of the button and the board fit, before moving to CAD.
- **Mounting:** I used the same "ring over a pole" idea that worked for my [soap stand](project.html?p=soap-stand). It holds the housing in position and also gave me a fixed reference point for measuring where the button needed to be relative to the lever.
- **Print-in-place button:** I spent most of my time here. The button prints as one piece with the housing and moves freely. Getting it right meant testing a lot of clearances: too tight and the button fused to the housing during printing, too loose and it wobbled. I chose a slightly tight fit that loosens up with use. That way the button stays stable and the press lands accurately on the board's button.
- **Serviceable board mount:** The board slides into rails on a removable backpiece, like a battery cover. When it's closed, the board is held securely. If anything needs to change, the backpiece comes off and the board slides straight out without taking the housing off the car.
- Printed in PLA.

## Result
A clean-fitting, serviceable housing delivered to the electrical team and **installed on the car**. This project took more careful measuring than anything else I've done, because the lever, the printed button and the board's button all had to line up.

## Videos
- videos/03-exploded-view-animation.mp4 | Exploded view: the front button piece and the removable backpiece. | images/03b-exploded-view-still.jpg
- videos/08-lever-motion-phone-clip.mp4 | The lever moving against the housing on the car.

## One-Pager

### Figures
- images/04-lever-pressing-button.jpg
- images/03b-exploded-view-still.jpg
- images/07-design-sketch.jpg
