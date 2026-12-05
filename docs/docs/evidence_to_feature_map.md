# Evidence-to-feature map

**Version:** 0.1 · **Status:** design rationale for the development branch  
**Purpose:** show how selected public guidance informs practical product choices. This is not a compliance assessment, endorsement, certification or validation claim.

## Sources reviewed

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): NIST describes AI RMF 1.0 as voluntary and reports that the framework is being revised. The [Generative AI Profile (NIST AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) is a companion resource published in July 2024.
- [UNESCO Recommendation on the Ethics of Artificial Intelligence](https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence): adopted in 2021; addresses proportionality, privacy, inclusion, safety, human oversight and accountability.
- [OECD AI Principles](https://oecd.ai/en/ai-principles): adopted in 2019 and revised in 2024 to address developments including generative AI, privacy, safety and information integrity.
- [IASC Operational Guidance on Data Responsibility in Humanitarian Action](https://interagencystandingcommittee.org/operational-response/iasc-operational-guidance-data-responsibility-humanitarian-action): the IASC guidance was revised in April 2023. OCHA's [revised data-responsibility guidance](https://centre.humdata.org/revised-ocha-data-responsibility-guidelines/) explains how OCHA implements the IASC guidance; it is OCHA-specific.
- [Core Humanitarian Standard 2024](https://handbook.corehumanitarianstandard.org/en/chs/2024): includes meaningful participation, safe and ethical data management, feedback, learning, partner support and responsible resources.
- [ICRC Handbook on Data Protection in Humanitarian Action](https://www.icrc.org/en/data-protection-humanitarian-action-handbook): sector-specific guidance on protecting personal data as part of protecting people, dignity and safety.

## How the sources inform the product

| Product feature | Practical design choice | Source relationship | Limit |
| --- | --- | --- | --- |
| Workflow and intervention planner | Ask what work needs improvement, then compare process, templates, existing tools, controlled AI, staff skills and deferral. | NIST risk management is lifecycle-oriented; UNESCO calls for proportionate methods appropriate to context. | The choices are a product design, not a framework-prescribed ranking. |
| Governance gates | Missing or uncertain input permissions, tool approval or human sign-off keeps recommendations at synthetic-data testing. | Informed by risk management, accountability, privacy and do-no-harm principles in NIST, UNESCO, IASC guidance and ICRC guidance. | These three gates are conservative product rules. They are not a complete risk review and do not authorize live use when passed. |
| Human verification and stopping | Require a named reviewer, defined evaluation and a stop/review decision before a controlled test. | UNESCO locates ultimate responsibility with people and legal entities; NIST includes ongoing evaluation and management. | Human review alone cannot make an unsafe workflow safe. |
| Privacy-preserving interaction | Do not request personal or beneficiary details; process selections in the browser; explain report-sharing risks. | Informed by humanitarian data-responsibility and data-protection guidance from IASC/OCHA and ICRC. | Technical behavior must be rechecked before release; this document is not a security audit. |
| Community feedback workflow | Offer community feedback as a workflow to examine and call attention to participation, response and source verification. | CHS 2024 emphasizes meaningful participation, safe feedback and learning from feedback. | Selecting this workflow does not establish that a process is participatory or accountable. |
| Bilingual and operating-context choices | Provide English and Arabic content and make resource context an unscored planning input. | UNESCO addresses multilingualism, accessibility, inclusion and disadvantaged groups. | Translation quality and accessibility need practitioner and user review. |
| Enabling support brief | Surface requests for protected staff time, appropriate funding and technical/data-protection review. | CHS 2024 emphasizes capacity, resources, partnership and equitable support; NIST/OECD identify human capacity as an enabling area. | Suggested asks are generated planning prompts, not a funding eligibility decision. |

## Product rules and assumptions

1. The assessment is an indicative self-assessment. Scores are dimension-level evidence prompts, not a maturity ranking, audit or certificate.
2. “Not sure” means the capability is unverified for planning. It does not prove the capability is absent.
3. A favourable profile cannot override a failed governance gate.
4. Process changes and non-AI options remain available when AI is deferred or excluded.
5. Limited financial or technical resources do not imply limited organisational competence. Resource context is not scored.
6. The product does not claim that consulting these sources establishes compliance with law, policy, a humanitarian standard or any framework.
7. The product's thresholds, questions, translations and recommendations remain unvalidated. They require practitioner review, accessibility testing and evaluation in relevant contexts before stronger claims are made.

## Evidence still needed

- Confirm the applicable versions and local legal and organisational requirements for each real deployment context.
- Review question wording and recommendations with small and large organisations, Arabic and English practitioners, safeguarding/data-protection specialists and people affected by programme decisions.
- Test whether the governance gates, unknown-answer behavior and workflow choices are understood as intended.
- Evaluate accessibility, assistive-technology support, mobile behavior, Arabic RTL rendering and print outputs.
- Revise this mapping when source guidance or product behavior changes.
