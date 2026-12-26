# D-33 — Transition to SASD Human Interface Standard (SHIS)

[Deutsch](SHIS-TRANSITION-2026-12-26.de.md) · [Framework](../STANDARD.md) · [Roadmap](../ROADMAP.md)

**Decision of the owner, 2026-12-26:** name and development direction: SASD Human Interface Standard (SHIS), formerly SASD Screen Design Philosophy (SDP). The owner renamed the existing GitHub repository and requested the bilingual content transition with no loss. The framework, initial candidate requirements, profiles and governance below remain **proposals**, not approvals of normative requirements, product changes or release.

## 1. Identity and preservation

| Item | Recorded state |
|---|---|
| Canonical repository | [Robin-Goerlach/SASD-Human-Interface-Standard](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard) |
| Former repository | `Robin-Goerlach/SASD-Screen-Design-Philosophy` (old path redirects; do not reuse it for a new repository) |
| Repository ID | 1501938580, same owner, public, default branch main |
| Preserved main baseline | [2852f1b720b31a29c7690a3f5cb6e00cc0a386a7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/2852f1b720b31a29c7690a3f5cb6e00cc0a386a7), tree `ac6b900b2378edcc2f96ed35c00494f964070c9a` |
| Verification immediately after repository rename | All 21 branch tips and 20 PR numbers/states/head SHAs matched the pre-rename snapshot; main SHA unchanged. No tags/releases, no GitHub Pages; old repo path resolves to same ID. |
| Separate work | [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20), head `4860ec4e49ef12655cf781b4c1e2c4020fdc43a6` at transition preparation; keep open and separate; no merge or deletion authorized here. |

D-33 resolves the name and intention to develop an independent standard. D-01–D-32 remain original records, including D-32's informative status, unresolved approval/evidence and proposed release gates. Earlier statements that the *name or future direction* remained to be chosen are snapshots superseded only in that respect. A name containing “Standard” does not turn old principles into binding requirements; no existing product's Approved baseline, acceptance or release state changes. No change to Foundation version, MIT license, principle meaning, legacy task wording, open statuses, RM numbering, research hypotheses or historic findings.

## 2. Migration policy and document map

| Existing asset | Disposition |
|---|---|
| README, AGENTS, ROADMAP, TODO, CHANGELOG (EN/DE) | Current SHIS identity, links to new framework and candidate register, additive transition planning; previous milestone snapshots and original tasks retained. |
| [PHILOSOPHY](../PHILOSOPHY.md), SDP-P01–SDP-P13 | Original title, text, visual scope and 0.1 status preserved, dated context note only. SDP is the named philosophical foundation inside SHIS. |
| D-01–D-32, RM-01–RM-18, SDP-/URT-/VIS-/AUI-/RES-task IDs, H-C, SRC, SDP-PAT, TR, G10 | No bulk renaming, reinterpretation or closure. New SHIS-T01–SHIS-T04 transition work and SHIS-R-001–SHIS-R-014 candidate IDs are separate namespaces. |
| Research agenda, guidelines, review and transfer templates | Context/active project role and canonical URL updates only, original substantive results preserved; screenshot/browser results not relabeled as native or empirical evidence. |
| Architecture, ethics, archived documents under archive/2026-12-16, historical handover prompts, dated evidence/decision records, old prototypes and their test scripts | Preserve original bytes except the explicit decision-register addendum; historical name, legacy file names and historical absolute URLs are meaningful provenance. New links use canonical URL. Existing `SDP_CHROMIUM_PATH` and workflow label are intentionally preserved for compatibility. |
| [STANDARD](../STANDARD.md), [REQUIREMENTS](../standard/REQUIREMENTS.md), this decision | New bilingual draft root for scope, status, profiles, responsibilities, acceptance, exceptions and transition, with criteria drawn from original evidence; no new dependencies. |
| [check-standard.cjs](../examples/shis-transition/check-standard.cjs) | New structural test (Node built-ins only); existing checks untouched. Targeted workflow's name, branch triggers, permissions and dependency remain unchanged; manual dispatch can run the new script alongside the originals. |

Keep links in dated reports and archives for provenance; within active roadmap/guidance switch the repository segment of pinned links only, preserving commit, PR, run, file path and anchor. The old repository spelling is intentionally retained in this decision, archived filenames, historic texts and IDs. Do not copy all texts to a parallel tree or create a second repository.

## 3. Cross-project references and hard boundaries

The initial check found old URLs in Development Standard [PR #8 desktop profile](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8/files) (including pinned Foundation revision 6f799a1) and PIMS [PR #9 bilingual transfer record](https://github.com/Robin-Goerlach/SASD-PIMS/pull/9/files) (pinned baseline 2852f1b and SHIS PR #20). These are separate unmodified records; historic links rely on the verified old repository-path redirect (not every individual external link was checked). Code search on the three named projects yielded no hits on default branches, which is not evidence that every cross-project reference is absent; the open PR references were directly retrieved. UI Toolkit tree inspected for likely documentation entry points; no complete portfolio-wide link audit claimed. Update active links when those repositories are next changed under separate authorization; keep pinned historical references and version semantics. No modifications to other repositories, Development Standard baseline, toolkit, quality-gate enforcement or PIMS workflow.

If a local clone uses the previous URL, the owner can run:

```sh
git remote set-url origin https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard.git
git remote -v
git fetch origin
```

This changes remote configuration, not commits. The GitHub project description remains its original philosophy wording at preparation; updating GitHub About/description requires a separate settings action (not supported by the current connector). Suggested description: “Research-driven standard project for usable, accessible and reliable human-computer interaction. Preserves the Screen Design Philosophy, develops verifiable requirements and modality-specific profiles; informative guidance until explicitly approved.” No releases, tags, branch deletions, force pushes, redirects to new projects or settings changes in the content migration.

## 4. Verification and limits

Verification is scoped to the pinned source tree and candidate, not product certification or independent approval. See the review PR for the actual resulting remote commit and test report; the exact candidate cannot contain its own final commit ID.

- The source snapshot was fetched at the pinned main revision: **137/137 blobs** verified against individual Git SHA-1 hashes and reconstructed tree SHA `ac6b900b2378edcc2f96ed35c00494f964070c9a`. 46 original English/German pairs. No original file removed.
- The candidate keeps all 74 original unchecked task lines and exactly-once primary assignments; 13 principle rows, 32 original source IDs, 32 original decisions, 9 H-C hypotheses, 5 candidate patterns, 15 TR IDs and seven G10 gates. Original prose in the Foundation remains byte-for-byte after removing the dated annotation. Archived/handover/ethics/architecture, original examples, test scripts, license and workflow remain byte-identical.
- Existing technical baseline: 119/119 non-browser named checks passed locally before migration; the prior hosted 23/23 script result remains historical. This migration adds a structural check for SHIS candidate identifiers, bilingual trace and status. Browser rerun is unavailable locally (Playwright present, Chromium executable missing); no browser, PIMS native, actual assistive or participant result claimed. Existing prototype behaviors unchanged.
- Candidate: **144 files** (137 original, 101 of those byte-identical, 36 updated, 7 new: three complete language pairs and one check script); **0 deletions**. 49 Markdown language pairs, relative paths and approximate GitHub heading anchors with no missing target; original IDs, task/principle wording, primary assignments and old GitHub link suffixes retained. All 24 check scripts syntactically valid; 9 non-browser scripts with **124/124** named checks passed (119 prior + 5 new).
- Reconstructed separate PR #20 locally from identical base: remote and local tree `c12d8fcff1466c1622fae89031ae891a7a9055a6` match. First three-way rehearsal found conflicts in both transfer checklists (addendum at the same location). Deliberately preserved the historic closing lines and inserted SHIS context above. Repeated merge rehearsal clean, 18/18 PR file changes preserved (all nonblank added lines and four new files byte-identical), 124/124 checks passed in combined local state as well. No remote branch changed and PR #20 not merged.
- The candidate and reviewer must not turn a passed structural check into proof of a high-quality interface or product safety. The template's compound rows remain candidate review aids; the new framework proposes explicit subchecks and evidence separation, informed by the still-open critical PIMS review.

## 5. Next decisions

1. Review the bilingual content transition and D-33's precise authority; merge the content PR only after review.
2. Independently review PR #20 and decide minimal, authorized PIMS remediation and actual platform/assistive test boundaries. No new RM used to evade missing evidence.
3. Review each SHIS-R candidate for scope, rigor, review overhead, contradictions, realistic tests and trace; select a desktop/web candidate profile and apply a bounded review without a new obligation.
4. Only after explicit owner acceptance of the exact normative content, transition policy and responsibilities, consider integration with Development Standard, RDS and Quality Gates. G10-01–G10-07 and product-specific release gates remain separate; 1.0, adoption and external compliance are not claimed.
