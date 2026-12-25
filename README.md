# LuaProt OG Dash

Brings the old LuaProt V3 dashboard back. It restyles the current dashboard on luaprot.net, so your real data and buttons keep working. Use it as a browser extension or a Tampermonkey script.

**[Download the extension](https://github.com/SurgeDid/Luaprot-Old-Dashboard/releases/latest)** or **[install the Tampermonkey script](https://github.com/SurgeDid/Luaprot-Old-Dashboard/raw/main/luaprot-og-dash.user.js)**

## Features

- **Classic look:** black theme, bordered cards and the old font on every dashboard page
- **Old sidebar:** with the V3 badge, plus your plan badge in the top bar
- **Overview:** stat cards with icons and the old chart colours
- **Hubs:** your hub, script and obfuscation limits at the top, with each hub in its own card
- **Keys:** coloured tags for active, expired, frozen and blacklisted keys
- **Menus and dialogs:** restyled to match

## Install

Pick one. Don't use the extension and the script at the same time.

| Browser | What to get |
|---|---|
| Brave, Chrome, Edge | the `chromium` zip |
| Firefox 140 or newer | the `.xpi` file |
| Any browser with Tampermonkey | the `.user.js` script |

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

### Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net)
2. [Click here to install the script](https://github.com/SurgeDid/Luaprot-Old-Dashboard/raw/main/luaprot-og-dash.user.js)
3. Click **Install**
4. Refresh your LuaProt tab

If nothing changes in Brave, Chrome or Edge, right-click the Tampermonkey icon, choose **Manage extension** and turn on **Allow User Scripts**. On older versions, turn on **Developer mode** instead.

## Update

**Brave, Chrome and Edge:** replace the files in your folder with the new ones, click the reload arrow on the extension's card, then refresh LuaProt.

**Firefox:** install the new `.xpi` over the old one, then refresh LuaProt.

**Tampermonkey:** click the install link again and choose **Update**, then refresh LuaProt.

## FAQ

**Is it safe?**
It only runs on luaprot.net and doesn't collect or send any data. The code is all here if you want to check it: `theme.css` does the styling and `theme.js` handles the few things CSS can't. The Tampermonkey script is those two files in one.

**How does it get my plan limits?**
It briefly opens LuaProt's own "Hub statistics" window in the background, reads the numbers and closes it.

**Why don't LuaProt's colour themes work?**
This theme overrides most of them. Turn it off to use them.

**How do I go back to the new dashboard?**
Turn the extension or script off and refresh.

**Something looks broken**
LuaProt probably changed its dashboard. [Open an issue](https://github.com/SurgeDid/Luaprot-Old-Dashboard/issues) with a screenshot, and hide your email and any keys first.

## Credits

Made by vasty. Icons from [Lucide](https://lucide.dev).

Unofficial and not affiliated with LuaProt.
