# Optional workspace density and quick access

[Deutsch](WORKSPACE-PREFERENCES.de.md)

First design slice for [RM-07](../ROADMAP.md), AUI-001, AUI-004 and AUI-010. The prototype provides two independent, user-controlled preferences to investigate H-C09. The standard view is ready to use on the first visit.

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

For a later H-C09 comparison, use the standard command and then complete the same review task after independently pinning the command. Assess discovery, setup effort, repeated use and removal in the relevant workflow. The technical check covers keyboard focus, switching workspaces, reloading and use without available storage.

## Technical walkthrough — 2026-12-19

The [local HTML prototype](../examples/rm-07/SASD-RM-07-Darstellungsdichte.html) uses two fictional workspaces and stores density and quick access separately in browser storage. The note lives in the current page session. The [Playwright check](../examples/rm-07/check-workspace-density.cjs) passed in Chromium at 1,100 and 320 CSS pixels. It checked the default, keyboard preview, reload before and after confirmation, separate workspace scopes, reset with an unsaved note and filter, version 1 and unknown versions, unavailable storage, and stable command size and focus.

To repeat with Playwright and Chromium installed, run `node examples/rm-07/check-workspace-density.cjs`. Optionally set `SDP_CHROMIUM_PATH` to the Chromium executable. The check confirms the explicit behavior in the fixture. The effect on acceptance, real accessibility needs and setup effort remains open. Test those outcomes in context before offering more settings.
