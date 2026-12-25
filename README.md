# LuaProt OG Dash

Brings the old LuaProt V3 dashboard back. It's a small browser extension that restyles the current dashboard on luaprot.net, so your real data and buttons keep working.

**[Download the latest release](https://github.com/SurgeDid/Luaprot-Old-Dashboard/releases/latest)** for Brave, Chrome, Edge or Firefox

## Features

- **Classic look:** black theme, bordered cards and the old font on every dashboard page
- **Old sidebar:** with the V3 badge, plus your plan badge in the top bar
- **Overview:** stat cards with icons and the old chart colours
- **Hubs:** your hub, script and obfuscation limits at the top, with each hub in its own card
- **Keys:** coloured tags for active, expired, frozen and blacklisted keys
- **Menus and dialogs:** restyled to match

## Install

| Browser | File to download |
|---|---|
| Brave, Chrome, Edge | the `chromium` zip |
| Firefox 140 or newer | the `.xpi` file |

### Brave, Chrome and Edge

1. Download the `chromium` zip from the [latest release](https://github.com/SurgeDid/Luaprot-Old-Dashboard/releases/latest) and extract it
2. Go to `brave://extensions`, `chrome://extensions` or `edge://extensions`
3. Turn on **Developer mode**
4. Click **Load unpacked** and pick the folder that has `manifest.json` in it
5. Refresh your LuaProt tab

Keep the folder where it is, or the extension will stop working.

### Firefox

1. Download the `.xpi` file from the [latest release](https://github.com/SurgeDid/Luaprot-Old-Dashboard/releases/latest)
2. If Firefox doesn't ask to install it, drag the file into a Firefox window
3. Click **Add**
4. Refresh your LuaProt tab

## Update

**Brave, Chrome and Edge:** replace the files in your folder with the new ones, click the reload arrow on the extension's card, then refresh LuaProt.

**Firefox:** install the new `.xpi` over the old one, then refresh LuaProt.

## FAQ

**Is it safe?**
It only runs on luaprot.net and doesn't collect or send any data. The code is all here if you want to check it: `theme.css` does the styling and `theme.js` handles the few things CSS can't.

**How does it get my plan limits?**
It briefly opens LuaProt's own "Hub statistics" window in the background, reads the numbers and closes it.

**Why don't LuaProt's colour themes work?**
This theme overrides most of them. Turn the extension off to use them.

**How do I go back to the new dashboard?**
Turn the extension off and refresh.

**Something looks broken**
LuaProt probably changed its dashboard. [Open an issue](https://github.com/SurgeDid/Luaprot-Old-Dashboard/issues) with a screenshot, and hide your email and any keys first.

## Credits

Made by vasty. Icons from [Lucide](https://lucide.dev).

Unofficial and not affiliated with LuaProt.
