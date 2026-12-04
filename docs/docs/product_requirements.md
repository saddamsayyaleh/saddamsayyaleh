# Product requirements — AI Readiness & Action Lab

**Development version:** 0.2 candidate · **Branch:** `ai-lab-product-development`  
**Audience:** humanitarian and international development practitioners, including small and resource-constrained organisations.

## Product promise

Help a team identify a workflow worth improving, compare practical non-AI and AI options, see prerequisites and evidence gaps, and leave with a usable next-step plan. The product does not certify readiness, approve procurement or replace safeguarding, legal, security or data-protection review.

## Primary journey

1. **Understand the purpose and limits.** The opening page explains that the product is a self-assessment and that Ali's reporting scenario is constructed.
2. **Assess current evidence.** Answer 12 statements across processes, data, people, governance, technology and implementation. “Not sure” is a valid answer and remains visible as an evidence gap.
3. **Choose a workflow.** Select one of programme reporting, translation/localisation, community feedback, knowledge management, or proposal/administrative work.
4. **Compare a first intervention.** Choose process redesign, templates/standards, an existing digital tool, a controlled AI-assisted step, staff skills, or deferral.
5. **Add operating context.** Optionally note a small team/resource-constrained context, established systems/specialist support, or uncertainty. This input is unscored.
6. **Review decision gates.** Missing or uncertain input permissions, tool/data-term approval, or human sign-off blocks live operational AI recommendations; synthetic testing remains the ceiling.
7. **Use the output.** Review capability gaps, workflow-specific advice, a sequenced roadmap and role-based support requests. Download a local JSON file or print/save the report as PDF.

## Functional requirements and current status

| Requirement | Current branch behavior | Status |
| --- | --- | --- |
| Bilingual English/Arabic interface | Existing language switch; new workflow choices, roadmap, support brief and print control are localized. | Implemented; language quality needs practitioner review. |
| Evidence-focused readiness assessment | 12 answers; unknown is distinct from absent; dimension-level scores only. | Implemented; unvalidated. |
| Governance overrides | Three explicit gates override any points; passing gates permits a review step only. | Implemented and covered by model tests. |
| Workflow-specific decision support | Workflow and intervention choice generate a practical recommendation; includes explicit deferral and non-AI options. | Implemented; requires user comprehension testing. |
| Fair operating context | Optional resource context shapes the wording and is excluded from scoring. | Implemented; requires context testing. |
| Actionable outputs | Gate-aware action sequence, capability actions, support requests and workflow/context selections are visible and included in JSON. | Implemented; recommendations are planning prompts. |
| Human-readable report | Print view isolates the assessment report and supports the browser's print/save-to-PDF function. | Implemented in source; visual output still needs manual review. |
| Local processing | No new backend, AI API or analytics; answers remain in page memory until the user chooses a local JSON download. | Preserved in current source; must be rechecked before release. |
| Synthetic learning module | Ali's constructed scenario remains separate from the organisational assessment and keeps illustrative values labelled. | Preserved. |

## Acceptance checks

- Unknown, zero or partial answers at any governance gate keep the outcome at synthetic-data testing.
- Passing all gates does not say a live pilot is approved; independent review is still required.
- Process, template, existing-tool, training and deferral options remain available when AI is blocked.
- The resource context does not change readiness scores.
- Reports identify the selected workflow, intervention, support context, answers, gates and recommended actions.
- The assessment report can be downloaded locally as JSON and sent to the browser's print dialog.
- No personal, beneficiary, case-file or sensitive organisational information is requested.

## Current verification

- Seven model tests cover incomplete and unknown answers, gate overrides, review-only outcomes, non-AI improvements, automated-approval rejection, constructed scenario calculations and invalid choices.
- Four UI contract tests check workflow controls and labels, non-AI choices, bilingual strings, embedded script syntax and report exports.
- Latest test run: **11 passed, 0 failed** using Node's built-in test runner.
- The local file preview could not be opened in the in-app browser because its URL policy rejects local-file URLs. No browser visual inspection is claimed.

## Release blockers and next validation

- Inspect the real assessment flow and print output in a supported staging preview.
- Test mobile layout, keyboard-only use, screen-reader names and focus order, Arabic RTL display, contrast, browser compatibility and print pagination.
- Ask humanitarian practitioners, small organisations, Arabic editors and data-protection/safeguarding specialists to review the language and decision rules.
- Confirm privacy behavior and every external link in the release build.
- Continuity update: reconcile the supplied target with the personal product record before writing. No Drive document was changed during this development pass.
- Obtain founder review of the preview before any production deployment.

Do not label this release independently validated, field-proven or certified. Production deployment and merging into `main` remain separate approval steps.
