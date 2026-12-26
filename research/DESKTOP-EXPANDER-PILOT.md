# Desktop expander pilot

[Deutsch](DESKTOP-EXPANDER-PILOT.de.md)

Protocol proposal · H-C01 · SDP-004, SDP-005, SDP-010–012. Preparing a runnable mock-up and carrying out the pilot are separate steps. Record evidence with the [experiment template](../templates/EXPERIMENT.md).

## Question and setup

Does a “Delivery details” section that opens on demand reduce perceived effort during routine work while people still find a rare field, resume an edit and recover from an error? A uses an always-open section. B uses the same section collapsed at initial entry, with a button to expand or collapse it. Start every case from a fresh draft. Use the same labels, field order, commands, feedback, default keyboard focus, scroll behavior and available height. Content below the section may move or require scrolling as a consequence of the layout. After an interruption, preserve each variant's actual draft, scroll and expansion state.

Build a local mock record editor using synthetic data. Use the same desktop, operating system, window dimensions and input method for both variants within a session and record them. Check both versions before timing, including a narrow window, keyboard-only navigation, screen-reader exposure of state and focus after jumping to an error. Fix prototype defects that would confound the comparison. In both versions, validation shows the same visible message, “Delivery details · 1 error”, with a link to the affected field. In B, start the preflight error check with the section collapsed. Following the link opens the section and takes focus to the field. The initial failed save keeps the draft intact.

## Cases and session order

Use fictional records with the same structure. Include a decoy with the same visible name in another project and identify the target project and record in the task prompt. In X, use Project Alder, ORD-042, quantity 12, reference R-17, invalid delivery code D-00 and replacement D-08. In Y, use Project Birch, ORD-057, quantity 15, reference R-24, invalid code D-00 and replacement D-06. Each case starts with two records of the same visible name, distinct project and record labels and the invalid code preloaded in the target draft. No other validation errors are seeded.

1. Open the specified record from search results. Enter the requested quantity without touching delivery details. Time this routine segment from opening the case to the correct quantity entry. Ask for perceived effort on a 1–5 scale, with 1 very low and 5 very high, before giving the next instruction.
2. Ask the participant to find and read the delivery reference. Give the same task wording in both variants, naming the field without naming the mechanism. Time from the end of the instruction to the correct reference. Log unsuccessful routes and assistance.
3. Interrupt immediately after the reference is read. Hide the editor for 30 seconds and ask the participant to sort a short list of neutral words. Bring back the exact previous editor state. Say “Continue and save.” Measure the time from the restored display to the first correct action on the original draft. After the failed save, give the replacement code without pointing out its location. Time from the end of that instruction until the record is saved with both correct values. Note whether the error and recovery route were found unaided and whether the section was open when the error appeared. End a timed segment after 120 seconds without success and log a timeout, then assist as needed so later observations can still be gathered and marked as assisted.

Start with a self-run to validate timing, instructions and parity. With ethics checks complete, a small exploratory pass can use four voluntary participants who do regular desktop form work. Record familiarity with the domain and with desktop form software separately and in broad categories. Use a short unrelated practice case with shared controls. Assign the four sessions in this order to spread practice and case effects: A–X then B–Y, B–X then A–Y, A–Y then B–X, B–Y then A–X. Use the same interruption length and neutral instructions in every session.

Check the collapsed-error path in a separate, fresh case. The main sequence opens the section to read the reference. On resumption, use the actual state from before the interruption.

## Observations and decision

For each case, record variant, case and order, correct save without help, wrong target, missed error, timeouts, the four times, wrong turns, assistance, input method and perceived effort. Use a stopwatch and record whole seconds. Treat near-ties within manual timing uncertainty as indistinguishable. After both cases ask which version the participant would choose for frequent work, why, and what would make them change their mind. Keep preference and reasons separate from measured time. Use descriptive paired comparisons and report order effects and negative or inconclusive results.

- **Revise B before retesting** if an accessibility check fails, B causes a wrong-target save, or anyone needs help with finding the field or resolving the error in B after succeeding unaided in A. Confirm the failure in the test setup before attributing it to the layout.
- **Keep B as a candidate for another test** if all four complete B unaided and without critical errors, at least three rate the routine work at least one effort point lower in B, and none is more than 10 seconds slower in B than A on any of finding the reference, resuming, or recovering from the error. A preference against B, even with faster times, calls for recording the reasons. If two or more prefer A for the same reason, revise B before another test.
- **Otherwise** keep the always-open layout as the working baseline and record what needs a better comparison. The effort and time cutoffs are provisional choices for this pilot. The sample, practice effects, synthetic task and hand timing limit transfer to long-term and production use.

## Privacy and next step

Use synthetic records, a local stopwatch and minimal coded notes. Before any sessions with people, complete the [ethics review](../ethics/RESEARCH-ETHICS.md), explain consent and immediate stop, agree access and deletion dates, and keep notes private. Use aggregate findings in the public repository. The pilot requires no camera, audio, screen recordings or background logging. Start with the technical dry run in case X. Follow it with a manual walkthrough of the same case in each variant.

## Technical dry run — 2026-12-18

A local German-language HTML mock editor implements synthetic cases X and Y. Both variants have the same fields. A keeps them visible and B opens the details on demand. The draft belongs to the current tab session. The project path scopes the search to that project. “Back to search” restores the search term, results and focus on the previously opened order. The title and saved state identify the project and work context. Trigger the interruption with the “Probelauf unterbrechen” button or Alt+Shift+P.

- **Verified:** A–X, B–X, B–Y and A–Y passed with Node.js 24.24.0 and jsdom 31.3.0. Checks covered same-name results, order identity, independent drafts, both navigation paths, return after a simulated 30 seconds, draft/focus/scroll restoration, corrected saves and a fresh initial state. In B, the error message was visible outside the closed section. Following it opened the details and focused the delivery code. Labels, ARIA state and associations were checked in the DOM.
- **Revised:** Resuming from the pause returns focus to the last focused editor element. A separate fresh case checks error recovery with collapsed details. In the main sequence, reading the reference has already opened the section.
- **Pending:** The execution environment did not permit opening the local file in a real browser. A manual walkthrough at matching window sizes, narrow layout, keyboard navigation and announcements with a real screen reader, and a stopwatch rehearsal remain open. No human timings, workload ratings or preferences were collected. DOM events and simulated times do not establish usability or transfer to native desktop toolkits.

Tested file reference: [SASD-RM-02-Mustereditor.html](../examples/rm-02/SASD-RM-02-Mustereditor.html), SHA-256 `97dafc02799ea37b5eaf8c9512fa0d4f017e17fcb55de27440c6835a31c40df7`.


**Addendum 2026-12-26:** [RM-10 follow-up](RM-10-FOLLOWUP-2026-12-26.md): portable script restored; corrected Chromium run X/A, X/B and Y/A, Y/B successful. Native AX and focus check replaces role selector; actual assistive/manual review and participant study remain open.
