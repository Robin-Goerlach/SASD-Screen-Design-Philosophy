# RM-18 — consolidation, integrated quality assurance and product transfer

[Deutsch](RM-18-READINESS.de.md) · [Roadmap](../ROADMAP.md) · [Product transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md)

**2026-12-26 · technical/documentary candidate ready for owner review.** Second-phase closeout proposal; Foundation 0.1 and D-32 unchanged. No 1.0, binding standard, product acceptance, research authorization, project rename or new platform component.

## RM-18.01 — preserve scope, lineage and open questions

The original roadmap ends in RM-10; RM-11–RM-17 extend it as working proposals. Define RM-18 as a consolidation rather than another isolated mock or speculative integrated application. Compare three options: (1) merely rerun each example (insufficient at boundaries); (2) build a unified application/receipt service (unjustified without real consumers and service contracts); (3) retain independent examples, compare contracts, repair identified contradictions, establish transfer checklist and assess maturity. Selected (3).

Verified on GitHub before work: main `b9dac4dbbba544e9293a834149238fe97fc1ba5a` (RM-10, PR #11). PRs #12–#18 open against main. Comparison of each head to the RM-17 parent shows behind=0 and the earlier head as merge base. Thus all seven heads are reachable from the RM-18 starting point; they are not seven isolated sets of changes. All 129 parent files locally compared with remote blob hashes with no differences.

| PR | Candidate | Head verified |
|---|---|---|
| [#12](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/12) | RM-10 follow-up/RM-11 | `c9594a65d71db8ffc99be391d36a29837be296e9` |
| [#13](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/13) | RM-12 | `a32dbbfee07574108b72ae52fa8ad6f309c8520b` |
| [#14](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/14) | RM-13 | `88ed7e56a047e6ca5216aaad0ef1ca3c05ea065f` |
| [#15](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/15) | RM-14 | `7c55c9675de05a9dd1d7c6523ca7595396bd500f` |
| [#16](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/16) | RM-15 | `d4bab96c9116c1879020a0cc4168dd078c702bb1` |
| [#17](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/17) | RM-16 | `141ab92855f2e241d16831d323c1788f5b7b3ebc` |
| [#18](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/18) | RM-17 (RM-18 base) | `db11a6db19544e13761716259463bf3ac698d6f0` |

No merge or deletion authorized here. Recommend a single cumulative ancestry-preserving merge after owner review and fresh base/head/check verification; only then verify all older heads reachable in main before closing redundant PRs or deleting branches. Squash/rebase may discard reachability; do not infer safe deletion from content similarity.

### Coverage and phase outcome

| Work | Evidence and preserved output | Remaining limitation |
|---|---|---|
| RM-00 | D: Foundation, initialized bilingual repo, archive, roadmap | Owner wording/SDP-001 remains open; no RM-01 work package in original numbering |
| RM-02 | T: expander, orientation, focus and error route | Actual manual comparison; original missing HTML and earlier test discrepancy resolved in follow-up |
| RM-03 | T: dashboard and task views, scope/return | Discovery/use with real volume; expert-mode benefit |
| RM-04 | T: validation, help, optional suggestions, shared command | Native shortcuts, spoken output, validation timing/acceptance |
| RM-05 | T: conflict, draft recovery, geometry | Actual persistence, authorization, native host and monitor lifecycle |
| RM-06 | D/L/T: evidence register, literature notes, comparison dry run | U evidence and benefit; limited access and scope of sources retained |
| RM-07 | T/N: workspace settings, reset, layout/system colors; pin route not shorter | Real accessibility, configuration cost and acceptance |
| RM-08 | D/L: adaptation alternatives and paper cases | No adaptive implementation or participant result; static baseline |
| RM-09 | D/T: five candidate patterns and transfer review | Product transfer/adoption, maintenance owner |
| RM-10 | D/T: seven gates, D-32, 9/9 regression in follow-up | Native/product, approval and release gates |
| RM-11 | D: A/B/C review depth, eight paper cases, evidence and handover | Real completed product review |
| RM-12 | T: context/identity + RM-18 correction below | Durable reconciliation, actual service/host |
| RM-13 | T: immutable intent, receipt lookup and conditional same-intent replay | Real idempotency and journal contract |
| RM-14 | T: explicit scope, frozen selection, partial results | Durable reconciliation, actual service |
| RM-15 | T: receipt-bound compensation/new revision | Product reversibility rules, authorization and persistence |
| RM-16 | T/N: safe-boundary job, split counts, pause/resume; initial narrow-layout failure corrected | Native job scheduler, process recovery and actual service |
| RM-17 | T: notice lifecycle, acknowledgement separate from clearing | Real delivery/source authority, speech and burden |
| RM-18 | D/T: contract comparison, targeted fix, structural audit and transfer checklist | No shared production integration; still subject to owner/product review |

Original 13 principles, all 74 open tasks (29 SDP, 16 URT, 9 VIS, 10 AUI, 10 RES), nine H-C hypotheses, 32 sources, D-01–D-32 and five candidate patterns remain. Original task wording/status and archive preserved; original primary assignments remain exactly once. Existing negative/inconclusive results are not overwritten. Original research paths URT/VIS/AUI are not implemented or closed; no camera/telemetry, participant data or independent oversight. RM-18 is not a literature refresh; RM-10 source-access limitations still apply.

## RM-18.02 — compare contracts, not stitch mocks together

| Boundary | Reconciled interpretation | Test / transfer safeguard |
|---|---|---|
| Context and scope (RM-12/14) | Changed selection invalidates unconfirmed intent; scope/page are not identity. RM-12 allows read navigation while pending; RM-14 blocks navigation in a batch. Both preserve immutable targets; choose based on actual task and safety, not universal policy. | INT-01/02; TR-02/03/08/09 |
| Unknown outcome (RM-12/13/14/15/16) | Refresh shows current data, not whether original operation caused it. Unknown is neither success nor failure. Quarantine affected target; permit unrelated work only under independent checks. | INT-03–05; TR-04/08/09/12 |
| Replay (RM-13/14/15/16) | RM-13 permits explicit *same* intent only after service grant. The other mocks lack that contract. Do not equate missing journal with permission to resend, or apply generic retry/restart. | INT-06; TR-10/12 |
| Reverse vs cancel (RM-15/16) | Compensation is a new bounded write against original confirmed receipt/current revision. Stop prevents future steps, not past effects. Reactivation in RM-12 is a separately chosen state change, not receipt-bound undo. | INT-07/09; TR-10/11 |
| Notice vs domain/receipt (RM-13/16/17) | Acknowledgement changes attention, not domain state. Current authoritative clearing can remove only that condition, not confer permission, settle a write or resume a job. Compose all relevant gates independently in the product. | INT-08/09; TR-11/12 |
| Progress and outcome (RM-14/16) | Resolved includes confirmed rejection; completed is not synonymous with all-success. Unknown and not-run remain visible, denominator fixed. | INT-10; TR-09/11 |
| Presentation vs authority (RM-05/07/08/12–17) | Store draft/revision/operation separately from view/filter/preferences; static default, no automatic rearrangement or rights change. Test actual host and service contracts, not object identity in process. | TR-03/05/07/12/13 |

**Concrete defect (N then T).** On the exact RM-17 parent, RM-12 archive P-101 with archive inclusion, simulate committed effect with lost response, refresh and reselect: status `uncertain`, yet `canAct=true` and prepare returned reactivation for revision 2. This was inconsistent with later uncertainty contracts; an apparently opposite state change is not proven compensation. Also current null read/write responses dereferenced the response. Correct only RM-12: session-local set of unresolved target IDs, block prepare/confirm regardless of fresh state or another successful action, text status retains affected IDs, tolerate missing response and classify as error/unknown. No unlock protocol invented. Reset discards only test fixtures; never use reset as product reconciliation. Confirmed conflict still follows the prior check; no blanket lock of other targets. The browser injects loss before effect; INT-03 covers before and after effect, and INT-04 null response. Keep historical evidence and distinguish actual negative observed from subsequent passing tests.

No combined live data store, cross-module receipt bridge, durable lock, automated recovery, common operation ID or production authorization introduced. Fixtures use different domains, IDs and revisions even when strings coincide; INT tests compare behavior using separate instances. Product adapters/contracts, race, persistence, security and accessibility testing remain separate. This does not demonstrate that a real composed application is safe.

## RM-18.03 — transfer and review practice

[15-check bilingual template](../templates/PRODUCT-TRANSFER-CHECKLIST.md), aligned with all 13 principles and five patterns, groups applicable evidence before implementation, merge and release. A/B/C depth, explicit PASS/FAIL/OPEN/N/A, source revision, risks, exceptions, negative evidence and responsible owner. No average score, no alternate Approved gate, no adoption by checklist alone.

Priorities unchanged: first PIMS isolated real desktop scenario (search/edit/archive/reconcile), then Workbench competing edit, then suitable small RDS tool; UI Toolkit only after more than one credible consumer. On 2026-12-26 read-only ref check: PIMS main still `9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad`, Toolkit main `4ffc6b02fff11f15fe65b8646bef470471fba58e`. [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) still open at `51f11800cc341ada9cf8b87ea0b76cc933c1a52c`, base `f12e2c038205892107440b4a58bfd41f21214036`; previous failure of its Quality Gates and passing TaskHost check remain historical evidence, no adoption/repair asserted. No new product execution or repo modification.

## RM-18.04 — reproducible verification

Technical commit [28a2a85](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/28a2a85f7a48c21c46a4c5d7b625d95385bec2bf), hosted [run 51982706225](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51982706225), job 160722657124, concluded success. Read actual job log, not just status. Ubuntu runner; Node 24, Playwright 1.62.1, Chromium 151.0.7922.34. Existing workflow extended only by exact RM-18 branch, no schedule or write permission. 23/23 scripts (15 browser, 6 existing model scripts = 103 named tests, 10 new named contract tests and 6 structure tests; 119 named non-browser tests total, no failed scripts). RM-12 browser now 8/8 walkthroughs incl. new scenario at 1,100 and 320 CSS px, prior 6 preserved. Technical, not native assistive or user evidence.

Run from repository root:
```sh
node examples/rm-18/check-integration-model.cjs
node examples/rm-18/check-repository.cjs
# Full suite with installed Playwright 1.62.1 and Chromium (see workflow):
for script in examples/*/check-*.cjs; do
  node --check "$script" && node "$script" || exit 1
done
```

[Integration checks](../examples/rm-18/check-integration-model.cjs) INT-01–10 compare contracts above; [repository audit](../examples/rm-18/check-repository.cjs) AUD-01–06 checks counterpart files, exact original unchecked IDs, roadmap row counts and once-only assignments, original principle/source/hypothesis/pattern/gate/decision IDs and relative inline link path existence. Not a complete Markdown parser, anchor/external URL check, semantic translation review or proof of coverage. Documentation-only follow-up locally rechecks the structure and compares both language versions; hosted run tied to technical commit, not a claim that the later documentation revision received CI.

## RM-18.05 — maturity decision and handover

| RM-10 gate | RM-18 assessment |
|---|---|
| G10-01 | Candidate pass: lineage, exact original IDs, language pairs and archive; main acceptance outstanding. |
| G10-02 | Documentary candidate pass with repaired contradiction, explicit pending/replay/notice boundaries; owner approval outstanding. |
| G10-03 | Conditional: fresh 23/23 synthetic regression and traceable test scope; earlier review/source limits and empirical questions unchanged. |
| G10-04 | OPEN: actual product and native/real assistive technology; blocks 1.0. |
| G10-05 | CONDITIONAL: no study/telemetry; privacy/ethics boundaries maintained, independent oversight absent; separate assessment if research proposed. |
| G10-06 | OPEN: owner review, accepted integrated branch, maintenance owner; no Standard PR #8 adoption. |
| G10-07 | OPEN: explicit decision on status, release and wording; no version/tag change. |

Recommendation: **finish the bounded second-phase technical/documentary work and retain independent informative Foundation 0.1.** Do not declare the research finished or all original tasks completed. Decision D-32 unchanged. Owner may later decide the name/status and product scope; no rename or binding change in RM-18. Do not invent RM-19. Once owner reviews and integrates cumulative PR, the next individual task is an authorized isolated real PIMS desktop/keyboard/assistive walkthrough using TR-08/12/13, fictional data and controllable service faults where supported; record exact revision, environment, actual speech, observed vs expected, failure and disposition. If host or fault injection unavailable leave OPEN rather than fabricate. Stop on wrong target, inaccessible required control or unsafe false success. Then reassess G10-04/06/07 explicitly.

**Integration addendum 2026-12-26:** [PR #19 merge review and cleanup audit](RM-18-MERGE-REVIEW.md) supersedes the pending integration status above, retaining the original candidate record. Full ancestry and identical merge tree verified. No release/standard adoption; actual product/assistive and ownership gates remain open.


**PIMS review addendum 2026-12-26 (proposed disposition):** [Actual product-transfer evidence](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.md) now records all 15 criteria and two reproduced native UI defects. Actual product technical evidence is no longer absent, but the reviewed workflow is not transfer-ready. G10-04 stays OPEN (real assistive technology, keyboard and platform checks and remediation outstanding); G10-06/07 and all other gate/decision statuses unchanged. No approval or normative adoption.
