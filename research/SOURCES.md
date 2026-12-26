# Source register – research starting points

Version 0.1. The following sources were mentioned as research leads in the discussion. They were not fully examined in their original form for this documentation; URLs, bibliographic metadata and precise claims must be checked before being incorporated into a robust recommendation. No study results are presented as independently validated. Previously mentioned eye-tracking study figures and titles are maintained as unconfirmed research leads in the [subproject](../subprojects/EYE-TRACKING.md).

| ID | Source | Type/intended use |
|---|---|---|
| SRC-001 | [ISO 9241-11:2018](https://www.iso.org/standard/63500.html) | Usability and context of use; check full-text access |
| SRC-002 | [ISO 9241-110:2020](https://www.iso.org/standard/75258.html) | Interaction principles; check full-text access |
| SRC-003 | [ISO 9241-115:2024, official catalog](https://www.iso.org/standard/80773.html) | Public scope for interaction, interface and navigation design checked on 2026-12-18. Full text not reviewed for this iteration. |
| SRC-004 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility of web content; study transferability to desktop |
| SRC-005 | [NN/g Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Practical design heuristics |
| SRC-006 | [NN/g Usability Heuristics for Complex Applications](https://www.nngroup.com/articles/usability-heuristics-complex-applications/) | Complex applications |
| SRC-007 | [Windows Navigation Basics](https://learn.microsoft.com/windows/apps/design/basics/navigation-basics) | Breadcrumbs and navigation |
| SRC-008 | [Windows Commanding Basics](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics) | Command surfaces |
| SRC-009 | [Task interruption – research lead](https://escholarship.org/uc/item/18b4r661) | Interruptions and resumption; verify exact association |
| SRC-010 | [Gajos et al., Predictability and Accuracy](https://www.eecs.harvard.edu/~kgajos/papers/2008/gajos08predictability.shtml) | Adaptive GUI, predictability |
| SRC-011 | [Findlater/Gajos – Adaptive GUI](https://www.eecs.harvard.edu/~kgajos/papers/2009/findlater09design.shtml) | Design and evaluation of adaptive interfaces |
| SRC-012 | [Microsoft Human-AI Interaction Guidelines](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) | Controllable adaptations |
| SRC-013 | [WPF Expander](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/controls/expander) | Technical availability |
| SRC-014 | [WinUI Expander](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander) | Technical availability |
| SRC-015 | [Windows Camera Privacy](https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy) | Camera permissions |
| SRC-016 | [MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) / [W3C Media Capture](https://www.w3.org/TR/mediacapture-streams/) | Browser camera access and limitations |
| SRC-017 | [Microsoft Ambient Light Sensors](https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/ambient-light-sensors) | Alternative to camera |
| SRC-018 | [PubMed 28166901](https://pubmed.ncbi.nlm.nih.gov/28166901/) | Research lead on font, polarity and lighting; verify precise claim |
| SRC-019 | [PubMed 37821751](https://pubmed.ncbi.nlm.nih.gov/37821751/) | Webcam eye tracking; verify study and measurements |
| SRC-020 | [Springer DOI 10.1007/s10209-023-01083-x](https://doi.org/10.1007/s10209-023-01083-x) | Eye tracking and usability research lead; verify exact association |
| SRC-021 | [NN/g Hostile Error Messages](https://www.nngroup.com/articles/hostile-error-messages/) | Supportive error messages |
| SRC-022 | [JMIR 2024/1/e58088](https://www.jmir.org/2024/1/e58088) | Information visualization research lead; verify relevance |

## Sources checked for the proposed 0.2 iteration

The original leads are listed above, with an update on SRC-003. The following entries record the specific material reviewed on 2026-12-18 and how it informs current work.

| ID | Source and type | Finding, limits and relevance |
|---|---|---|
| SRC-023 | [W3C WAI, Breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) · web implementation guidance | Describes ancestor links, a named navigation landmark and current-page semantics. Useful for accessible web implementation. It does not evaluate whether a desktop workflow benefits from a breadcrumb. |
| SRC-024 | [W3C WAI, Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) · web implementation guidance | Describes accessible controls, expanded state and keyboard behavior. Native applications need equivalent toolkit behavior and platform testing. The pattern does not establish adoption or ergonomic benefit. |
| SRC-025 | [Altmann and Trafton (2004), *Task Interruption: Resumption Lag and the Role of Cues*](https://www.interruptions.net/literature/Altmann-CogSci04.pdf) · proceedings study, full text | Four experiments with 96 undergraduates using a simulated allocation task. Resumption was slower than uninterrupted action. Cue availability showed a statistically reliable difference at the eight-second warning in this setup, while the combined test was inconclusive. This supports measuring resumption separately. The task and cue manipulation do not estimate the effect of breadcrumbs, restored drafts or desktop expanders. |
| SRC-026 | [Falcone, Feuer and Wang (2024), *Mobile Survey Design Research — Experiment 27: Breadcrumb Trail*](https://www2.census.gov/library/working-papers/2024/adrm/cbsm/rsm2024-01.pdf) · Census Bureau working paper, full text | A randomized two-group comparison with 37 adults aged 60–81 using an iPhone survey. Two of 19 in the breadcrumb group used the trail. The study found no difference in task success, and the timing comparison excluded the two who used the trail. This supports measuring discovery, success and preference separately. The limited sample and mobile questionnaire restrict transfer to desktop work. |

## Sources checked for RM-06 · Form validation

| ID | Source | Access, method and finding | Limit and relevance |
|---|---|---|---|
| SRC-027 | [Bargas-Avila, Oberholzer, Schmutz, de Vito and Opwis (2007), *Usable error message presentation in the World Wide Web*](https://doi.org/10.1016/j.intcom.2007.01.003), Interacting with Computers 19(3), 330–341 | Abstract checked on 2026-12-19. The authors report two studies with 77 and 90 participants. Feedback after form completion performed better than immediate messages in their comparison. | Full text, exact triggers, sample details and effect estimates remain unreviewed. The exact blur-versus-save comparison in the inspection form remains open. |
| SRC-028 | [Seckler, Heinz, Bargas-Avila, Opwis and Tuch (2014), *Designing Usable Web Forms*](https://doi.org/10.1145/2556288.2557265), CHI 2014 | [Full text in the University of Basel repository](https://edoc.unibas.ch/server/api/core/bitstreams/a4d3ea7f-518a-4ca4-b13a-f799f6781740/content) checked on 2026-12-19. Controlled between-group lab comparison with 65 experienced internet users (32 original, 33 improved) on three newspaper registration forms. Combined guidelines yielded faster completion, fewer submission attempts and higher satisfaction. | The lab study applied a bundle of design changes. The individual effect of timing and transfer to desktop inspection forms remain open. |

## Internal reference points (not scientific evidence)

- [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard), [UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit), [PIMS](https://github.com/Robin-Goerlach/SASD-PIMS), [Workbench](https://github.com/Robin-Goerlach/SASD-Workbench), [Notes](https://github.com/Robin-Goerlach/SASD-Notes), [Personal Desktop Dashboard](https://github.com/Robin-Goerlach/SASD-PersonalDesktopDashboard), [Health Research Notebook](https://github.com/Robin-Goerlach/SASD-Health-Research-Notebook), [Finance Control](https://github.com/Robin-Goerlach/SASD-Finance-Control), [Mail Workbench](https://github.com/Robin-Goerlach/SASD-Mail-Workbench), [SASD Ethics Standard](https://github.com/Robin-Goerlach/SASD-Ethics-Standard-SES).
- Concepts in README files are partly drafts, not validated UI findings. A complete visual review of all projects and websites remains open.

For systematic review, create a separate entry per source using the [literature template](../templates/LITERATURE.md); do not infer universal design rules from a URL or abstract alone.

## Full texts reviewed for RM-08

The [RM-08 evidence table](../guidelines/ADAPTIVE-WORKSPACES.md#3-evidence-from-separate-research-areas) records the primary sources reviewed on 2026-12-22, including the author full text for SRC-010 and the limits of transfer from AUI, VIS and URT.

### RM-10 — stable registration of the previously reviewed RM-08 sources

The following IDs identify four of the five full texts already reviewed on 2026-12-22 in the linked RM-08 table. The fifth is SRC-010. No new reading of original publications was performed for this registration; the method, sample, findings and limits are the prior recorded assessment, not newly verified results.

| ID | Source and previous access | Scope and limitation |
|---|---|---|
| SRC-029 | [Findlater and McGrenere, CHI 2004](https://www.cs.ubc.ca/labs/edapt/papers/findlater2004.pdf), full paper previously reviewed | Split menus, 27 retained participants, fixed menu faster than adaptive in that setup; most preferred manual configuration. Modern assistive workflows and single-suggestion design not tested. |
| SRC-030 | [Findlater and McGrenere, CHI 2008](https://www.cs.ubc.ca/~joanna/papers/CHI2008_Findlater.pdf), full paper previously reviewed | 36 people, desktop/PDA displays and fixed control; higher adaptive accuracy helped especially on smaller displays but awareness of all items declined. Split menus and predefined accuracy limit transfer. |
| SRC-031 | [Smartphones as a Light Measurement Tool, 2017](https://www.mdpi.com/2076-3417/7/6/616), full paper previously reviewed | Three phones and reference meter; sensor and calibration influenced error. No transfer of calibration to arbitrary webcams or workplaces. |
| SRC-032 | [Slim et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11627531/), full paper previously reviewed | Five gaze tasks; 20 of 32 lab participants analyzable for all methods. Limited sensitivity of WebGazer for short/subtle effects; no evidence of control-level search classification. |

Retain RES-002 and RES-003 as open: complete bibliographic records, independent source review, normative full-text access and transfer assessment are not established by assigning identifiers.
