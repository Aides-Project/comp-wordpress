# WordPress for Aides

[简体中文](README.zh-Hans.md)

## Overview

Prepare WordPress drafts and review posts before publication. Keep working notes in the workspace or choose a self-hosted site. Each approval covers one action. A new site draft is never published automatically.

## Features

- **Local drafts** can be created, updated or deleted offline. Copy the text you decide to share into a new site draft.
- **Posts and publication** shows three posts per page. Search by words, status, category ID or author ID. A blank author means the signed-in writer. Check the site and author ID before editing. Keep filters unchanged as you enter the next page number. Recent edits can reorder results.
- **Categories and tags** looks up 20 terms per page. Enter comma-separated IDs in drafts. A new post with no category uses the site default. To update, keep at least one category. Blank tags clear them. Set the featured image ID to 0 to remove it.
- **Media upload** uses a separately chosen source. Enter alt text before checking the file. Check the name and digest, then approve one upload. Keep the media ID for a featured image. Uploaded files may be publicly accessible, including location metadata. A later post failure leaves the upload in the site's media library.
- **Review and schedule** is an optional read-only widget with up to six of your pending or scheduled posts. Choose small, medium (the default) or large to show up to one, three or six posts. The widget editor previews fictional posts offline. Open the posts view for details.

## Getting started

1. Install the compatible package and enable the desired entries in your Area. Local drafts need only a workspace dataset. The site features need a separate connection.
2. In your WordPress profile, generate a dedicated [application password](https://developer.wordpress.org/advanced-administration/security/application-passwords/). In Aides Accounts select WordPress, enter the exact HTTPS site root including any tenant prefix, your WordPress login and this application password. Never enter the primary password. Grant private network access only for a trusted private site.
3. In Area Settings choose that connection and enter your own numeric WordPress user ID. A site administrator can find it in the user edit link under Users. Use one ID per binding. Choose a separate file or folder only for uploads. Verify the returned domain and site time zone.
4. Open a draft, inspect the plain-text preview, then compare your revision with the site copy. If the revision changed, preserve your edits, reload and reconcile manually. Save edits before submitting. Refresh and compare again for each decision. A saved draft can go to review. Only a user with publishing rights may separately schedule or publish a saved draft or pending post.

## Examples

- Ask “Turn these meeting notes into a blog draft.” Review the text before asking for a new site draft. Chat can propose a new plain draft only. In Chinese, try “把会议记录整理成博客草稿。”
- Select a PNG you exported from Canva. Add an accessible description, check the file and approve the upload. Enter its returned ID as the featured image, save the draft and compare. This never grants publishing permission.
- For a New York site, enter `2027-11-07T01:30:00-05:00` for the second occurrence of 01:30. Use seconds and the actual site offset, including `+00:00` for UTC. Allow at least two minutes. Compare again, review the public audience, time and author, then schedule. A receipt marked `future` means scheduled. Verify actual publication later on the site.

## Requirements

Aides 0.8.6 or later with ecosystem services v2, native presentation 4 and matching host capabilities. The self-hosted connection needs HTTPS, matching WordPress and site addresses, a discoverable [REST index](https://developer.wordpress.org/rest-api/using-the-rest-api/discovery/) at `/wp-json/`, standard [posts](https://developer.wordpress.org/rest-api/reference/posts/) and [media](https://developer.wordpress.org/rest-api/reference/media/) endpoints, and edit access. Redirects, custom REST roots and query-only permalinks are unsupported. Hosting, storage, network limits and fees depend on the site. [WordPress.com](docs/wordpress-com.md) is unavailable without an approved confidential exchange service.

Titles and bodies are limited to 512 and 4096 UTF-8 bytes respectively. Use plain text without markup or shortcodes. Other authors, protected posts and complex layouts remain read-only. Long or complex previews can be excerpts. Keep those posts in the site editor. Use up to 20 IDs per taxonomy. Featured images must be your own JPEG or PNG on the same site. Uploads allow a single frame up to 8 MiB, 8192 pixels per edge and 16 million pixels. Use one extension, a simple filename up to 128 UTF-8 bytes and alt text up to 2048 UTF-8 bytes without control characters.

## Permissions

Start with `posts.read`. Add `posts.write` for drafts and review, `posts.publish` for public publication or scheduling and `media.upload` for images. These Aides grants narrow the site user's own rights. Only explicitly selected and approved local-model requests can create drafts from Chat. Site reads, file access, edits and publication remain human-only. No automatic indexing, cloud model, background synchronization or remote deletion.

WordPress core has no atomic revision precondition for these operations. Another editor could save between the final digest check and the write. Avoid simultaneous edits. After a lost reply or partial change, inspect the site, media library and Aides receipts before a new attempt. Never retry automatically. For denial check grants and role. For throttling or outages wait before reloading. Revoke the application password in WordPress and disconnect in Aides to stop access. Removal does not erase site posts, uploads or independent workspace records. Delete unwanted records separately.

## Development

Use Node.js 24.12 or later. Set AIDES_COMPONENT_CLI to the absolute path of cli/index.mts in the [pinned tools checkout](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020). Use the CLI and SDK from that same revision. Only component/ is packaged. For this unreleased source, use a local CLI and SDK supporting connectors/ and widgetPresentation v1 until the pinned tools support both.

~~~sh
node "$AIDES_COMPONENT_CLI" inspect
node "$AIDES_COMPONENT_CLI" validate
node "$AIDES_COMPONENT_CLI" locales
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" publication check
node "$AIDES_COMPONENT_CLI" publication check --version 1.0.0
node "$AIDES_COMPONENT_CLI" package
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Use isolated identities for installation and removal tests. Run EcoN11WordPressTests in the host and exercise every page with normal, empty, denied and error states. Suggested GitHub About text is “Prepare WordPress drafts and review posts before publication.”

## Contributing

Follow the [contribution guide](CONTRIBUTING.md). Include synthetic examples and both language files. Never submit site credentials or private content.

## License

[MIT](LICENSE)
