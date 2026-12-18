# Research brief: color theory and visual environment measurement

**Status:** independent investigation in a separate conversation; VIS-001–009. The initiator has a calibration idea that is not prejudged here.

## Objective

Investigate how brightness, color, contrast, polarity, font size, ambient light and individual needs affect actual usability. Do not confuse physical measurements, computed contrast values and human perception. Bright sunshine, rain, twilight and pitch-dark night can create different needs; outdoor weather is not a reliable measure of workplace illumination.

| Quantity | Possible source | Limitation |
|---|---|---|
| Illuminance (lux) | Suitable calibrated sensor | Measurement location and geometry matter |
| Relative room brightness | Webcam or light sensor | Auto-exposure can mask changes |
| Luminance (cd/m²) | Photometer or validated measurement method | Not determinable from RGB values alone |
| Computed color contrast | Application color codes | Reflections, display and perception not captured |
| Reflection/color temperature | Calibrated optical measurement | Consider sensor, white balance and reference |
| Perceived contrast | Controlled observations and tasks | Individual differences; no universal value |

## Calibration as an open research question

Monitor brightness, camera auto-exposure, gain, white balance, position, angle and ambient light can change simultaneously. Identical camera pixel values do not imply identical room light. Evaluate reference surfaces, independent comparison sensors, defined settings and measurement uncertainty. Do not promise absolute lux or luminance measurement using an uncalibrated webcam. A useful relative estimate may be sufficient but requires empirical evaluation. The initiator's calibration plan will be discussed in the dedicated conversation.

## Brief periodic webcam light measurement

Technical candidate: after explicit purpose-specific approval and configured interval, open the camera briefly, wait for stabilization, determine a light indicator in memory, close camera, check plausibility of measurement, adjust UI if applicable. Initialization time and exposure stabilization remain measurement questions. One-time consent within SASD does not override operating-system/browser permissions, renewed prompts or visible camera indicators. If another application uses the camera, permission is absent, the computer is locked, or failure or timeout occurs, skip measurement and retain a static view. No recordings, transmissions, face processing, identification or audio for pure light measurement. Prioritize investigation of a suitable existing ambient light sensor. For privacy, see [ethics](../ethics/RESEARCH-ETHICS.md).

## Other context sources

System time/date and voluntarily provided local weather or manually selected location are separate sources. Do not force precise location collection; separate weather service and camera authorization. Give actual illumination, user preferences and an accessible static view greater weight than weather-derived estimates. Sources can contradict each other; fallback and prioritization remain open.

## Investigation plan

First establish measurability, error bounds and repeatability. Then compare different backgrounds, font sizes, contrasts, light/dark polarity and illumination in small tasks. Do not assume dark mode is always better at night or light mode always better during the day. Consider individual visual needs and glare sensitivity, not only red–green color vision deficiencies. Allow separate enabling, disabling and manual configuration of settings; do not require a diagnosis. [Adaptive Interfaces](ADAPTIVE-INTERFACES.md) explores presentation control itself.
