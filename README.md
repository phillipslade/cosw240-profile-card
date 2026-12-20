# Profile Card Block

A simple WordPress block that allows users to display a person's picture, name, professional title, and short biography in a profile card.

**Author:** Phillip Slade  
**Course:** COSW 240  
**Project Type:** WordPress Block

## Overview

The Profile Card Block allows WordPress editors to add a person's information to a page or post in one organized layout. It could be used to introduce an author, employee, team member, or other individual. Instead of manually creating and styling each profile, editors can use one reusable block.

## Features

- Upload or select a profile picture from the WordPress Media Library.
- Enter and edit a person's name.
- Enter a professional title or position.
- Add a short biography.
- Display the information together in a styled profile card.

## How It Will Work

### For the User

The editor adds the Profile Card block from the WordPress block inserter while editing a page or post. They can upload a picture and enter the person's name, professional title, and biography directly in the block. Once saved, the information appears together in a profile card on the front end of the website.

### Behind the Scenes

- `block.json` defines the block's name, title, category, description, and editor script.
- The PHP plugin file registers the block with WordPress using `register_block_type()` and the `init` action.
- `index.js` controls the block's editing and saved output.
- Block attributes store the name, title, biography, image URL, and image ID.
- `RichText` provides editable text fields in the block editor.
- `MediaUpload` allows editors to select an image from the WordPress Media Library.
- `style.css` controls the profile card's appearance.

## Planned File Structure

```text
cosw240-profile-card/
├── README.md
├── cosw240-profile-card.php
├── block.json
├── index.js
├── index.asset.php
└── style.css
```

## Project Milestones

- [x] Choose a project idea and research WordPress block development.
- [x] Create a GitHub repository and project files.
- [x] Register the block and make it available in the block inserter.
- [x] Add editable text fields and Media Library image selection.
- [x] Style the profile card.
- [x] Test the block in WordPress and verify its front-end display.
- [x] Complete the working alpha version with all planned editor controls.
- [ ] Complete final testing and prepare the project for submission.

## Questions and Challenges

One challenge was learning how to connect the block's editable fields to the information displayed on the front end. I also needed to understand how the WordPress Media Library works with block attributes and how CSS affects the block's appearance in both the editor and on the website.

## Resources

- [WordPress Block Editor Handbook](https://developer.wordpress.org/block-editor/)
- [WordPress Block Metadata](https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/)
- [WordPress RichText Documentation](https://developer.wordpress.org/block-editor/reference-guides/richtext/)
- [WordPress MediaUpload Component](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#mediaupload)

## Current Status

The Profile Card Block is registered and available in the WordPress block inserter. Editors can add the block, select a profile image, enter profile information, and view the saved profile card on the front end.

## Installation

1. Copy the `cosw240-profile-card` folder into the WordPress `wp-content/plugins/` directory.
2. In the WordPress dashboard, navigate to Plugins.
3. Activate the Profile Card Block plugin.
4. Open a page or post and insert the Profile Card block.

## Current File Structure

```text
cosw240-profile-card/
├── .gitignore
├── README.md
├── cosw240-profile-card.php
├── block.json
├── index.js
├── index.asset.php
└── style.css
```

## Testing

- Confirmed that the plugin activates successfully.
- Confirmed that the Profile Card block appears in the block inserter.
- Tested adding profile information and selecting an image.
- Confirmed that the saved profile card displays on the front end.

## Next Milestone

Complete final testing on a clean WordPress installation and prepare the installable plugin ZIP for submission.

## Alpha Status

The alpha version of the Profile Card Block is working on my local WordPress site.

### What Works

- The plugin activates successfully.
- The Profile Card block appears in the block inserter.
- Users can upload or select a profile picture.
- Users can edit the name, professional title, and biography.
- The block saves and displays correctly on the front end.
- Basic CSS styling is applied to the profile card.

### Placeholders and Remaining Work

- The test profile uses sample content and a temporary image.
- Final styling and layout improvements are still planned.

### Known Issues

- No functional issues observed during the latest local test.
- Installation on a second WordPress site has not yet been tested.

### Next Steps

- Refine the profile card styling.
- Test the layout on different screen sizes.
- Complete final testing and prepare the final version for submission.
