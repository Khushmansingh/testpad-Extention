# TestPad Customizer

**TestPad Customizer** is a Chrome Manifest V3 browser extension that lets you personalize the Chitkara TestPad website. It provides a floating settings panel for changing fonts, themes, layout options, borders, and glass effects.

## Features

- Choose from more than 90 Google Fonts
- Apply a curated collection of light, dark, pastel, retro, and developer themes
- Customize content width, sidebar behavior, header behavior, split view, and card spacing
- Hide the footer, breadcrumbs, and banners
- Configure border radius, border width, and glass blur strength
- Save settings automatically in browser local storage
- Open the customizer from the floating gear button or the extension toolbar icon
- Reset all settings to the TestPad defaults

The extension is intended for:

`https://course.testpad.chitkara.edu.in/*`

## Installation

### Load the unpacked extension

1. Download or clone this project.
2. Open Chrome or a Chromium-based browser.
3. Navigate to `chrome://extensions/`.
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select this project folder.
7. Pin **TestPad Customizer** from the browser toolbar if needed.

## Usage

1. Open Chitkara TestPad.
2. Click the floating gear button in the bottom-right area of the page.
3. You can also click the extension icon in the browser toolbar.
4. Use the **General**, **Layout**, and **Themes** tabs.
5. Click **Save & Apply** to save and reload the page with your settings.

To remove customizations, open the panel and click **Reset Defaults**.

## Customizer Options

### General

- Font style
- Border radius
- Border width
- Glass blur strength

### Layout

- Content maximum width
- Sidebar: default, compact, or hidden
- Header: default, sticky, compact, or hidden
- Problem/editor split: default, side-by-side, or stacked
- Card padding
- Hide footer
- Hide breadcrumbs
- Hide banners

### Themes

- TestPad site default
- Preset color themes
- Theme colors for backgrounds, cards, tables, text, buttons, and status indicators

## Project Files

- `manifest.json` - Chrome extension configuration and permissions
- `background.js` - Handles toolbar icon clicks
- `main.js` - Injected customizer UI and TestPad styles
- `icon.png` - Extension icon

## Storage and Privacy

Settings are stored locally in the TestPad page's `localStorage` under:

`testpadPanelSettingsV1`

The extension does not send customization settings to an external service. It loads Font Awesome and selected Google Fonts from public CDNs while the TestPad page is open.
