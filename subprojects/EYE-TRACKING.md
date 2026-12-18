# Research brief: cross-application eye tracking

**Status:** open subproject, separate project conversation planned. **Working name:** SASD Usability Research Toolkit (URT), not decided. **Backlog:** URT-001–017 in [TODO](../TODO.md).

## Objectives and non-objectives

Voluntarily measure across applications how people orient themselves in visual interfaces, which areas are viewed and whether design variants support work. The user starts measurement; applications may request a visibly approved session. The tool may run in the background during that session but must never observe covertly. The subject is the interface, not the person's quality or performance. No emotion recognition or employee assessment.

## Feasibility and measurement uncertainty

Candidates: ordinary webcam, optionally two cameras; later appropriate reference hardware if necessary. At a 60 cm viewing distance, an angle of 1.4° gives a calculated lateral deviation of 60 cm × tan(1.4°) ≈ 1.47 cm. This is geometry, not an actual measurement of our own. Such an error could potentially distinguish coarse regions but not reliably distinguish small neighboring controls. A second camera might improve capture of head pose and geometry, but does not guarantee more accurate gaze direction. Investigate calibration, synchronization, resolution, frame rate, glasses, lighting, distance, drift, freedom of movement and measurement uncertainty. Use independent test points, repetitions and error distributions rather than only a mean. Do not classify small targets when data quality is inadequate.

**Unconfirmed research leads** preserved from the discussion: “Webcam Eye Tracking Close to Laboratory Standards” (2024, claimed 1.4° accuracy and 1.1° precision); “Webcams as Windows to the Mind?” (2024); “Systematic Performance Evaluation of WebGazer” (2026); “Webcams Can Be Used to Study Eye Movements During Reading” (2026). Verify titles, publication status, association, measurement conditions and figures before citation; do not adopt them as established research findings. See [source register](../research/SOURCES.md).

## Technical candidate, not an agreed design

Webcam → face/eye landmarks (no identification) → calibrated gaze model → estimated screen coordinates plus quality and timestamps. Separate optional mouse and window events, active screen region, task markers and voluntarily supplied domain context information. Synchronized local measurements → heatmap, gaze paths, region-based statistics and measurement uncertainty.

Evaluate Python, OpenCV, NumPy and an appropriate landmark model as candidates. One monitor and one camera as a small technical starting point; then compare multiple monitors and cameras. Assess platform constraints (Windows, Linux including Wayland, macOS) and permissions; do not bypass OS safeguards. A target application need not be modified; optional semantic measurement points in SASD applications may come later. No continuous screen recording or keyboard-content recording. Avoid sensitive window titles.

## Core question: searching or purposeful work?

Gaze shifts and long dwell time alone prove neither searching nor excessive strain. Alternatives: reading, comparing, domain reasoning, interruption, uncertainty or a brief look away. For a first study, use known tasks with defined target regions and capture start, first gaze at target, first action, completion and errors. Voluntarily ask users after a task about reasons for observed delays. Allow multiple plausible explanations and do not classify uncertain segments.

Possible measures: Time to First Fixation, Dwell Time, Fixation Duration/Count, Scan Path Length, Revisit Count, Time to First Click, Fixation-to-Click Time, Task Completion Time/Success, Navigation Effort, Mouse Travel Distance, Error Rate, Calibration Error, Tracking Confidence. Which metrics are reliably obtainable from a normal camera remains open. Measurement software itself can affect behavior; document outages and measurement gaps.

## Comparative applications and experiments

PIMS, Workbench, FRITZ!Box, LibreOffice, Visual Studio, GIMP, Total Commander, Thunderbird and web applications are ideas for later comparisons, not previously studied programs. Control differences in task, practice and context. For initial A/B experiments, use identical functionality and data in two interfaces (e.g. breadcrumbs or expanders). Without eye tracking, timing, observation and feedback remain valuable.

## Provisional development path

Technical proof of feasibility → calibration and independent validation → quality metrics → synchronization of optional events → local sessions → analysis → small controlled comparisons → optional semantic app integration. The sequence previously discussed from 0.1–1.0 is a proposal, not an obligation. No extensive software development before feasibility is demonstrated. Apply [research ethics](../ethics/RESEARCH-ETHICS.md) before experiments with people.

## Handover questions for the separate conversation

What hardware and reference measurements? What target sizes on the monitor? Which single- and dual-camera geometries? How can search behavior be operationalized and validated? Which raw data are actually necessary? What are acceptable error bounds, stop criteria, operating platforms and initial comparison tasks? Feed back all results using URT IDs.
