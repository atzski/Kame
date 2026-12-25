# Getting started with Kame

[← Home](../README.md) · [Download Kame](https://github.com/atzski/ibox/releases/latest)

> Kame was called iBox, and the new version is not out yet. Until then, the download, its menus and its files still say iBox.

This guide walks you through installation and connecting services. **API keys are optional**: they add features, but you can start using Kame without them.

## 1. Install Kame

### Windows

1. Open the [latest release](https://github.com/atzski/ibox/releases/latest).
2. Under **Assets**, download the Windows file ending in `-setup.exe`.
3. Open the file, follow the installer, and launch Kame.
4. Follow the setup wizard to choose your game folders and configure your emulators.

Windows 10 or 11, 64-bit. Kame then offers each new version itself.

### Steam Deck (beta)

In Desktop Mode, open Konsole and run:

```bash
curl -fsSL https://raw.githubusercontent.com/atzski/ibox/main/scripts/install-steamdeck.sh | bash
```

The script installs the latest release in your home folder, without administrator rights and without touching SteamOS, then offers to add Kame to Steam. You can also open [`Installer-iBox.desktop`](https://raw.githubusercontent.com/atzski/ibox/main/scripts/Installer-iBox.desktop), or download the `.AppImage` by hand and mark it as executable.

Kame finds your Steam games, the Epic, GOG and Amazon games installed with Heroic, and your Lutris games. Hosting a Remote Play game, the in-game overlay and stores without a Linux version stay on Windows. To update, repair or uninstall, see [STEAMDECK-INSTALL.md](STEAMDECK-INSTALL.md) (in French).

### Android (alpha)

1. On your device, download the file ending in `_android-arm64.apk` from the [latest release](https://github.com/atzski/ibox/releases/latest) and open it.
2. Allow your browser or file manager to install apps when Android asks, then install.
3. Open Kame and allow access to all files, so it can read your game folders.

It needs Android 7 or newer, a 64-bit (arm64) device and an up-to-date Android System WebView. Android does not let another app install RetroArch cores: download each core once in RetroArch (**Main Menu → Online Updater → Core Downloader**).

### Your games and emulators

Your games remain in their original folders. Kame does not include games, BIOS files or emulators: use your own legally obtained files.

**Need an emulator?** Open the **Consoles** tab, choose a console and select **Install**. Kame downloads the recommended emulator from its official source, checks the file, installs it in your `iBox\Emulators` folder and links it to the console. The console page also tells you if a BIOS, firmware or Windows component is still missing and lets you import your own file; Kame never downloads BIOS files or keys. Emulators you already have are detected and reused.

## 2. What are API keys?

An API key is a personal code that lets Kame connect to a service using your account. You can enter keys during setup, or reopen the wizard later from **Settings → System → Setup wizard**. Choose only the services you want to use.

| Service | What it adds |
| --- | --- |
| Steam Web API | Owned Steam games, including games that are not installed. |
| SteamGridDB | Covers, logos and backgrounds. |
| iiDB | Artwork for consoles and games. |
| RetroAchievements | Retro achievements on game pages. |
| GIPHY | Animated stickers to decorate your collections. |
| ScreenScraper account | Optional: your own quota for finding game manuals. |

**Keep your keys private**, just like passwords. Never include them in screenshots, messages or GitHub issues. If you share one accidentally, revoke or regenerate it on the service’s website, then replace it in Kame.

## 3. Create your keys

### Steam Web API

1. Sign in to Steam, then open the [official Steam API key page](https://steamcommunity.com/dev/apikey).
2. If Steam asks for a domain name, enter `localhost`, accept the terms and submit.
3. Copy the displayed key. In Kame, paste it into **Steam Web API key** and select **Save**.
4. To allow Steam to share your game list, open **Profile → Edit Profile → Privacy Settings** in Steam and set **Game details** to **Public**. This makes those details publicly visible, so change it only if you are comfortable doing so.

If Steam refuses to create a key, follow the instructions on its page: Steam determines account eligibility.

### SteamGridDB

1. Open [SteamGridDB](https://www.steamgriddb.com/) and sign in or create an account.
2. Open [Preferences → API](https://www.steamgriddb.com/profile/preferences/api).
3. Select **Generate API Key** and copy the key.
4. In Kame, paste it into **SteamGridDB key** and select **Save**.

### iiDB

1. Sign in or create an account on [iiSU Accounts](https://accounts.iisu.network/).
2. Copy your **iiDB API key** from your profile. See the official [iiDB getting started page](https://iisu.network/wiki/iidb-developers/getting-started) for details.
3. In Kame, paste it into **iiDB API key** and select **Save**.

### RetroAchievements

1. Create an account or sign in to [RetroAchievements](https://retroachievements.org/).
2. Open your [settings](https://retroachievements.org/settings) and copy your **Web API Key**. This is not your password.
3. In Kame, paste it into **RetroAchievements API key** and select **Save**. Also enter your RetroAchievements username in Kame settings if prompted.
4. To earn achievements while playing, configure RetroAchievements separately in a compatible emulator; adding the key to Kame does not configure your emulator.

### GIPHY

1. Sign in or create an account on [GIPHY Developers](https://developers.giphy.com/).
2. Select **Create an API Key**, choose **API** and copy the key.
3. In Kame, open the home screen, select **Add a decoration** (the sparkle button next to your collections), open the stickers search and paste the key once.

### ScreenScraper account (optional)

Kame finds game manuals on its own (Steam, ScreenScraper, Internet Archive). A free account on [ScreenScraper](https://www.screenscraper.fr/) gives you your own quota, so manuals arrive faster when the service is busy.

1. Create an account on ScreenScraper.
2. In Kame, open **Settings → Manuals → ScreenScraper account** and enter your username and password. The password is checked with ScreenScraper, then stored in the Windows vault.

## 4. Controls

Kame works with a controller, a keyboard or a mouse, and you can switch between them at any time. Up to eight controllers are recognised (P1 to P8).

| Action | Keyboard | Controller | Mouse |
| --- | --- | --- | --- |
| Navigate | Arrow keys | D-pad / left stick | Hover / click |
| Confirm | Enter | A (bottom button; right button on Nintendo layouts) | Click |
| Back | Esc / Backspace | B | Back arrow, top left |
| Switch view (library) | Q / E | L / R | 3D shelf / Covers switch |
| Turn the case around | ← → (viewer focused) | Right stick | Drag |
| Open / close the case | Enter (viewer focused) | A | Double-click or **Open** |
| Zoom | + / − | Triggers | Mouse wheel |
| Quick menu (go anywhere, list of controls) | F1 | Start | — |
| Search | / | Select | Search button |
| Previous / next game (game page) | Q / E | LB / RB | — |
| Turn the manual's pages | ← → | D-pad | Click |

Open a case and click its booklet to read the game's manual. If none was found, **Manual** on the game page offers the versions found, or lets you import any PDF.

Press **R** on the shelf to let Kame pick a game at random.

During a game on Windows, **Alt+X** opens the in-game menu, to take a screenshot for example. The shortcut can be changed in **Settings → System**.

## 5. Consoles and emulators

| Family | Consoles |
| --- | --- |
| Nintendo | NES, Super NES, Nintendo 64, GameCube, Wii, Wii U, Switch, Switch 2, Game Boy, Game Boy Color, Game Boy Advance, DS, 3DS |
| Sony | PlayStation, PlayStation 2, PlayStation 3, PlayStation 4, PlayStation 5, PSP |
| Microsoft | Xbox, Xbox 360, Xbox Series X\|S |
| Sega | Master System, Mega Drive, Game Gear, Saturn, Dreamcast |
| Atari | 2600, Jaguar |
| PC (Windows) | Steam, Epic, GOG, EA, Ubisoft, Xbox / PC Game Pass, Battle.net, Rockstar, Riot and any `.exe` |

Kame can install, link or launch Dolphin, Cemu, Eden, Azahar, melonDS, mGBA, SameBoy, Mesen, Rosalie's Mupen GUI, DuckStation, PCSX2, RPCS3, PPSSPP, Play!, shadPS4, xemu, Xenia Canary, Flycast, Genesis Plus GX, Yabause, Beetle Saturn, Stella, BigPEmu, RetroArch and its cores, among others. PlayStation 4, PlayStation 5 and Xbox Series X|S emulation is experimental: Kame checks that your PC has what those emulators need.

**SmartConfig** suggests settings for one game at a time, from configurations shared on [EmuReady](https://www.emuready.com) and ranked by how close the hardware is to yours. Your previous settings are saved first and come back in one click.

## 6. Remote Play (experimental)

Turn it on in **Settings → Remote Play**. The game runs on your Windows PC; your friends see it in their own Kame and play with their own controller. It needs an iNetbox account, and up to five friends can join.

| Role | What a guest can do |
| --- | --- |
| Spectator | Watch and listen |
| Player | Play with their own controller |
| Collaborator | Also use the keyboard and mouse, after you confirm it |

Compare the security code with your friend before you start. **Ctrl+Alt+Shift+F12** stops everything at once, and locking Windows ends the session. Technical details: [REMOTE-PLAY.md](REMOTE-PLAY.md) (in French).

## 7. Music plugin

[Music in the Box](https://github.com/atzski/music-in-the-box) plays YouTube Music over your games. Install it from **Settings → Plugins**, where its permissions are shown first.

## 8. Troubleshooting

- **Key rejected:** check that you signed in to the correct account, copy the entire key without extra spaces, and try again.
- **Steam games missing:** check the public game details setting, then refresh your library.
- **Missing artwork or achievements:** the service may not have a result for that game. Check the game name and your connection to the service.
- **No manual in the box:** Kame only keeps a manual when it is sure of the edition. Use **Manual** on the game page to pick one of the versions found, import a PDF, or select **Refresh manuals** in **Settings → Manuals**.
- **Need help?** Open an [Kame issue](https://github.com/atzski/ibox/issues) with your version, the steps you followed and the error message. Do not share your keys or personal information.

## 9. Questions

### Windows or my antivirus flags the installer

The installer is not signed with a paid code-signing certificate yet, so Windows SmartScreen and some antivirus programs may warn about it. Every release lists the SHA-256 of its files in `SHA256SUMS.txt`, so you can check your download. Updates are signed, and Kame checks them before installing.

### Is it free? Do I need an account?

It is free and open source, under the MIT licence. No account is required. The optional iNetbox account is only needed for friends, the Community and Remote Play.

### Does it replace my emulators or launchers?

No. Games start through the emulator you choose, or through their own store. An emulator you already use is never replaced without asking.

### Does it work offline?

Yes, once your library is set up. Artwork, manuals, SmartConfig suggestions, updates and iNetbox features need a connection.

### Where is my data?

On your device: `%APPDATA%\app.ibox.desktop` on Windows, `~/.local/share/app.ibox.desktop` on Steam Deck. Dated library backups can be restored from **Settings → Library**. There is no telemetry, and each online source can be turned off in the settings.

### Which languages are available?

English, French, Japanese and Brazilian Portuguese. To add yours, see [TRANSLATING.md](TRANSLATING.md).

---

External websites can change their menus. If a step no longer matches, follow the service’s current instructions and let us know in an issue.
