# Staging legal-readiness controls

This is an engineering remediation record, not a lawyer's clearance of the site.
The lesson educational content, ordering, code examples and diagrams are intended to remain unchanged. The reader supports both old and normalized packed lesson documents. The stage is not the production release.

## Implemented
- Public staging HTTP responses request no search indexing and no referrer forwarding. These headers are not access control.
- The legal page documents browser-local data, Cloudflare delivery, external links, the AI-assisted educational resource and third-party rights; the footer points to it.
- Account panel has a local data deletion control. Legal page can clear site local/session storage.
- Added full SIL OFL 1.1 for Inter, MIT and Apache-2.0 notices for the Rust Edition Guide, exact Apache-2.0 source license for Spring Petclinic and source attributions.
- Removed automatically loaded third-party technology atlas logos, JS bundle and unidentified remote Earth texture. Local monograms, original renderer and public-domain Natural Earth data preserve the layout and mapped learning functionality.

## Owner / counsel review before public release
- Establish a private legal/privacy contact, review all notices and actual hosting-side retention/security settings, and confirm privacy law applicability in target regions.
- Obtain formal GradStudio trademark clearance and review any remaining product marks/visual assets. Existing lesson educational content, first-party design and diagrams are not silently rewritten.
- Confirm the OpenAI export method/account rights, rights to prompts and human contributions, and any residual captured presentation implementation or images. Removing export-specific metadata and UI shell is not a legal license.
- Confirm individual third-party diagrams, paper figures, code adaptations and dataset use; verify exact upstream revisions. The repository cannot prove independent authorship or exhaustive similarity against all published works.
- Review accessibility with keyboard and screen readers and verify meaningful figures have equivalent text. Automated flags are not WCAG certification.
- For private staging, enforce Cloudflare Access or equivalent at the hosting account; noindex does not protect access. Do not enable paid accounts, tracking, or new data collection without renewed assessment.
