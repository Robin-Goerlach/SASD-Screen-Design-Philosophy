# Repository initialization and bilingual adoption

[Deutsch](REPOSITORY-INITIALIZATION.de.md)

**Date:** 2026-12-18 · **Foundation version:** 0.1 (working draft; no new normative standard)

## Confirmed decisions and scope

The project owner requested the initialization of the empty independent repository `Robin-Goerlach/SASD-Screen-Design-Philosophy` and migration of all previously developed documents, in English and German. Repository metadata reported size zero, but subsequent inspection found an initial commit (68f560912a11fc2ecf5170a19dee12b888e02f35) with a README and MIT LICENSE. The public visibility, default branch main, original commit and byte-identical license are preserved. The initial README remains in Git history; its description is carried into the new overview. This import does not change the existing license or independently authorize research or product modifications.

- D-16: The independent repository is now the canonical destination for SDP's working documentation.
- D-17: English `.md` and complete German `.de.md` parallel editions are the maintenance convention. Both must convey the same substantive information and status.
- D-18: Preserve the original 0.1 working text, archive earlier drafts and the historical continuation prompt; separate historic status from current status. No chat transcripts or personal research data in the repository.

The Foundation remains 0.1 dated 2026-12-16. Repository setup and translation are a documentation migration on 2026-12-18, not a 0.2 feature release or scientific validation.

## Provenance and completeness

- Source archive: SASD-Screen-Design-Philosophy-0.1.zip (18 Markdown files; latest saved version). SHA-256: `faf21c0b6922b88c1587ddbbe52aa3105330a6628db235058c7aebc4737637f3`.
- Ten individually saved working documents were compared byte-for-byte; each matched its counterpart in the ZIP: Foundation, TODO, guidelines, complexity and acceptance, eye tracking, visual environment, adaptive interfaces, presentation architecture, research agenda, screen design review.
- Two standalone earlier documents were compared with the ZIP: the Foundation's substantive differences consist of revised oversight wording and appended links to further documents; the backlog's differences include the independent repository wording, 13 additional tasks and mapping to working documents. Preserve both older German files and their English translations under [archive](../archive/2026-12-16/README.md).
- Preserve the complete dated [continuation prompt](../handover/CONTINUATION-PROMPT-2026-12-16.md), including the historical 404 and PR status, and its original German text. It is not a current status record.
- ZIP and PDF are distribution formats; the editable Markdown texts are the repository's canonical content. The private library retains the original files. The archive is not replaced by a lossy summary.
- The active README and changelog are updated for this migration; retain the [18-file original snapshot](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/9f4981ecdbc0c01340e22a2d07a497b3f1b434b6) in Git history. All other original 0.1 working files remain unchanged, except for explicitly dated repository/language status addenda where applicable.
- No new experimental or literature findings are claimed. No task is marked experimentally complete. The verification counts are 13 distinct principles, 74 distinct backlog tasks, 22 source IDs, 15 original decision IDs and nine complexity hypotheses; compare English/German sequences and check local links.

## Development Standard integration

As of initialization, [PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) is open. It provides informative reminders for desktop projects without changing the Approved normative baseline or release gates. The canonical link is now available. On 2026-12-18, the same PR's feature branch was updated in [commit 51f1180](https://github.com/Robin-Goerlach/SASD-Development-Standard/commit/51f11800cc341ada9cf8b87ea0b76cc933c1a52c). The central desktop profile now links the canonical repository and both language versions pinned to documentation commit [6f799a1](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/6f799a1563ebe137e016ca416c969b3e8a839fbe). The other four PR documents already refer to that profile. The updated profile was read back; PR #8 remains open and unmerged, and no combined status checks were returned. No new mandatory standard was introduced. Actual prompt-package/generator automation, routing tests, catalog/hashes and CI status remain independently verifiable tasks.

SDP-040 is partly addressed by repository creation and bilingual adoption. Keep it open until remaining integration is confirmed. No other research task is closed by this import. The next suggested content iteration is still navigation, orientation and component reduction.

## Remote verification

All 18 original source documents were read back from the original import commit; all 46 Markdown files and the existing MIT LICENSE were read back from the bilingual commit. Every fetched text matched its planned content exactly. Relative Markdown links and all 23 language pairs were checked locally. External research sources and scientific claims were not validated in this migration.
