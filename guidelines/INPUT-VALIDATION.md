# Validate inputs and support correction

[Deutsch](INPUT-VALIDATION.de.md)

Working draft for [RM-04](../ROADMAP.md), SDP-020 and SDP-028. The fictional inspection order has a required title, an optional note and a required duration of 15 to 120 whole minutes in an initially collapsed section.

| State | Behavior in the example |
|---|---|
| Field untouched | Identify required fields and allowed ranges in text. |
| First entry in progress | Keep the input intact. Validate on the first save attempt so that a partially typed value such as 1 does not immediately trigger an error. |
| Save blocked | Describe errors in text at each field and in a form-order summary. Focus the summary heading. A recovery link opens a closed section when needed and focuses the field. |
| Error being corrected | Recheck a field with an existing error. Update the reason or clear it, preserving focus and unrelated input. The unsaved state remains visible. |
| Save successful | Announce a distinct saved status after success. The last entered values remain visible. |

For web interfaces, the W3C explanations of [labels and instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html), [error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [error suggestions](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html), and [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) inform the labels, error text, correction instructions and accessible status. The validation timing is a SASD working assumption. Earlier feedback may suit other tasks where it identifies a clear, immediately correctable problem. Color supplements text feedback.

## Help and suggestions for duration

The field displays its required status and allowed range directly. “Hilfe und Vorschlag zur Dauer” opens optional help and a suggestion by keyboard or pointer. The help explains what the duration affects, and the suggestion identifies the “Standardprüfung” example template as its source. Opening it leaves the field unchanged.

- The empty field offers “Use 30 minutes”. If there is a different value, “Replace entry with 30 minutes” states the effect. Opening or closing help preserves a manually entered value.
- Explicit adoption returns focus to the duration field. The selected value remains a draft until save, and unrelated fields are preserved. When the suggestion corrects an existing error, it uses the same validation as manual input.
- Optional help can explain purpose. Information everyone needs to fill out the field belongs alongside it. Show the value and source of consequential suggestions before enabling adoption.

The additional browser pass at 1,100 and 320 CSS pixels opened help by keyboard and confirmed that the field initially stayed blank. Explicit adoption entered 30 and returned focus to Duration. A manual value of 45 survived reopening help and changed only through the named replace action. The note was retained. Spoken screen-reader announcements and usefulness in practice remain open.

## Two ways to save

The save button stays visible and operable by keyboard or pointer. The hint names Ctrl+Enter and Command+Enter. Both shortcuts apply only while focus is inside the form. The button and shortcuts invoke the same submit operation, including validation, error recovery and save status. Plain Enter still inserts a newline in the note. Input composition and key repeats do not trigger an additional save.

The browser check at 1,100 and 320 CSS pixels observed the same error summary after Ctrl+Enter and a pointer click. After correction, Command+Enter succeeded with Chromium's simulated Meta-key signal. The check also covered multiline notes, focus outside the form, and synthetic composition and repeat events. Real operating-system shortcut conflicts and spoken assistive output remain open.

## Technical walkthrough — 2026-12-19

The [HTML mock interface](../examples/rm-04/SASD-RM-04-Eingabevalidierung.html) uses fictional data and shows save state within the session. The [Playwright check](../examples/rm-04/check-validation.cjs) exercises these cases in Chromium at 1,100 and 320 CSS pixels.

- Required fields remain neutral on entry and during first typing. Keyboard navigation reaches the title and note.
- Saving with an empty title and duration 1 shows two errors. The duration link opens its section and moves focus to the field. The existing note is preserved.
- Corrections update errors and keep the unsaved status. Valid input and a successful save are distinguishable. The check covers boundaries 14, 15, 120 and 121 and the fractional value 15.5.

To reproduce, run `node examples/rm-04/check-validation.cjs` from the repository with Playwright and Chromium installed. For a separate Chromium installation, set `SDP_CHROMIUM_PATH` to its executable. The check covers browser state and focus. Spoken screen-reader announcements and actual workload remain untested. H-C06 remains open. The help and suggestion were added to the same mock form and exercised separately.
