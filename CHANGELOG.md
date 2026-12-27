# Changelog

## Unreleased

### Added

- Preview pending and scheduled posts offline in three widget sizes using fictional titles and dates.

### Upgrade

- Requires Aides 0.8.6 or later. The widget defaults to medium for new placements. Existing permissions and site connections stay unchanged.

## 1.0.0

### Added

- Write local drafts, browse self-hosted posts, compare revisions and check pending or scheduled posts from a widget.
- Select and verify an image before upload. Save drafts, submit for review, schedule and publish in separate steps.
- Use English or Simplified Chinese. Request a new draft from Chat with explicit local-model approval.

### Security

- Bind one HTTPS site, author ID and application password. Require separate grants for drafts, media and public publication. WordPress.com remains unavailable.

### Upgrade

- Requires ecosystem services v2. Configure workspace storage separately from the self-hosted site. Verify author and role permissions before enabling writes.
