# Optional workspace density and quick access

[Deutsch](WORKSPACE-PREFERENCES.de.md)

Technical work package for [RM-07](../ROADMAP.md), AUI-001, AUI-004 and AUI-010. The prototype provides two independent, user-controlled preferences to investigate H-C09. The standard view is ready to use on the first visit.

| Action | Behavior |
|---|---|
| Preview Compact | Tighten list spacing in the selected workspace. Record, filter, commands, labels, keyboard order and available actions stay the same. Preserve the active input and visible focus. |
| Remember density | Store the selected density only for the current workspace. Show success or a clear persistence error. A preview stays temporary until the user chooses to remember it. |
| Restore Standard | Restore standard spacing and clear only the current workspace's saved density. Keep the current record, filter, draft and other workspace preferences. |
| Open a saved view after a format change | Interpret a supported version 1 compact flag as the corresponding current choice. Write version 2 only when explicitly remembered. Use Standard for unknown or unreadable preferences. Keep unknown data until the user explicitly saves or resets. |

Choose a density that keeps controls legible and operable. The example changes only list spacing. Text size, button size and keyboard access stay available independently. Workspace preferences affect presentation. Permissions and domain data remain separate. Compare the cost of discovering, changing and undoing the preference with the benefit in a repeated real task before adopting it in a product.

## Optional quick access

No action is pinned on first use. The quick-access section lets users pin and unpin the review command for the selected workspace. The standard command stays in its usual location and performs the same action. Pinning and unpinning change only the preference. Keyboard focus stays on the preference button. The record, filter, note, work status and density are preserved.

The browser stores the selection per workspace. Resetting density preserves the pinned action. The prototype ignores an unknown stored command until the user makes a new selection. If storage fails, the interface reports that the change applies until the next load.

## Keyboard comparison for H-C09

Each run starts from the focused draft note on the same unmarked fictional order. The [Playwright check](../examples/rm-07/check-workspace-density.cjs) uses forward Tab navigation and verifies identical review feedback on all three paths.

| Path from the focused note | Tab presses | Enter presses |
| --- | ---: | ---: |
| Standard command | 1 | 1 |
| First use of quick access, including pinning | 3 | 2 |
| Use of the saved pin after reload | 3 | 1 |

The pinned command takes two extra Tab presses from the note even after setup. That result applies to this layout and starting point. The browser check also verifies that the named quick-access region exposes the button only while it is pinned.

Chromium exposes “Schnellzugriff” as a named region with a level-two heading. After pinning, its command appears as “Auftrag zur Prüfung markieren (Schnellzugriff)”. The standard command retains “Auftrag zur Prüfung markieren”. The extra text identifies the route in a list of buttons that omits surrounding context. Both buttons invoke the same action.

The automated check inspects Chromium's accessibility tree at 320 and 1,100 CSS pixels. It confirms the two button names, focus on the pin control after pinning, the absence of the shortcut after unpinning, and that both feedback elements are polite, atomic status regions. Actual screen-reader navigation and speech output remain to be checked.

### Manual walkthrough for a later pilot

1. Open a fresh browser session with browser storage available and standard density. In workspace “Prüfung”, type the same fictional note for each run. Ask the person to mark the order using the standard command in one condition and via quick access in the other. Let them first find the controls unaided. Vary condition order across participants with a fresh session per condition and record which came first.
2. In the quick-access condition, reload after the first mark and enter the same note again before using the saved pin. Then unpin and verify that the action remains available through the standard control. Record separately whether the person could discover, set up, reuse and remove the pin, what help they needed and whether it disrupted their task.
3. With the participant's usual assistive technology where applicable, find “Schnellzugriff” using region or heading navigation. After pinning, check whether the screen reader exposes both button names in its list of controls and whether the shortcut is reachable from the heading. On an unmarked order, activate the shortcut and check for the confirmation from the order section. Unpin and check whether focus remains on the settings button, the removal feedback is announced and the shortcut disappears from the controls list. Record the browser, assistive technology and input method with the observation.

The pilot is pending. Apply the [provisional ethics review](../ethics/RESEARCH-ETHICS.md) before involving people and keep personal observations out of the public repository. Evaluate acceptance, discovery and accessibility separately from the Tab counts.

## RM-07 work package outcome

The prototype uses a stable core: workspace and order identification, the standard review command and its effect, and the draft and filter for the current order. List spacing and the optional second route belong to the configurable presentation. Preferences are stored independently per workspace in the local browser. Restore Standard clears density only. Unpin clears quick access only. Both operations preserve in-page work. Product implementations must keep authorization, safety-critical controls and domain state independent of presentation settings.

| Compared choice | Observed in the prototype | Disposition |
| --- | --- | --- |
| Standard density, standard command | Usable on first open. One Tab from the note to the command. | Use as the prototype baseline. |
| Compact density, standard command | Shorter list rows with the same records, text size, command and keyboard order. Preview and reset are reversible. | Retain as an optional view. A denser list may help with overview; individual benefit remains open. |
| Pinned command, either density | Same review action. Three Tabs from the note after setup. Discoverability from other starting points is still open. | Keep as a comparison variant. This position offers no sequential keyboard saving and provides no basis for enabling the pin by default. |

Favorites beyond the demonstrated pin, saved filter views, workspace rearrangement and task-specific expert depth remain product-dependent candidates. Choose a candidate when a recurring task supplies an observable problem and a fixed default is available for comparison. The prototype uses no context signals or learning.

| Restoration and compatibility case | Expected behavior, reproduced in Chromium |
| --- | --- |
| Preview, remember, reload | Reload restores the explicitly saved density. Temporary preview changes stay within the page session. |
| Switch workspace; reset density or unpin | The active workspace gets its own preferences. The independent or other workspace setting and the draft remain intact. |
| Known older density format | Read version 1 and write version 2 on explicit save. |
| Unknown or malformed stored data | Load the default or omit the unknown pin. Preserve the stored value until an explicit save or reset for that preference. |
| Storage unavailable; writes or removals fail | Give feedback. Current-page changes remain usable. If removal failed, a saved preference may appear again on reload. |
| 200% root text size with forced colors | At 320 and 1,100 CSS pixels, both density modes fit horizontally. The standard action and pin are keyboard operable and the standard command retains a focus outline. |

The browser check initially reproduced horizontal overflow at 320 CSS pixels with 200% root text size. Wrapping long text and bounding padding and button widths resolved it in the rerun. Forced colors and text sizing were browser emulations. They provide targeted technical evidence for AUI-004 and AUI-010. Product transfer, actual assistive technology and H-C09 acceptance require separate evidence.

For RM-08, carry forward the stable default, manual override and scoped reset as design inputs. The first design comparison can contrast a fixed view with a predictable, reversible suggestion while keeping command positions stable. Reuse the RM-07 focus, fallback and continuity checks. Any behavior-based or environment-based prototype follows the authorization and evidence gates in the [roadmap](../ROADMAP.md#rm-08--adaptive-interfaces-and-integration-of-optional-research-08).

## Technical walkthrough — 2026-12-19

The [local HTML prototype](../examples/rm-07/SASD-RM-07-Darstellungsdichte.html) uses two fictional workspaces and stores density and quick access separately in browser storage. The note lives in the current page session. The [Playwright check](../examples/rm-07/check-workspace-density.cjs) passed in Chromium at 1,100 and 320 CSS pixels. It checked the default, keyboard preview, reload before and after confirmation, separate workspace scopes, reset with an unsaved note and filter, version 1 and unknown versions, unavailable storage, and stable command size and focus.

To repeat with Playwright and Chromium installed, run `node examples/rm-07/check-workspace-density.cjs`. Optionally set `SDP_CHROMIUM_PATH` to the Chromium executable. The check confirms the explicit behavior in the fixture. The effect on acceptance, real accessibility needs and setup effort remains open. Test those outcomes in context before offering more settings.
