# La Belle Vie — UI Fixes

An unofficial Chrome extension that works around some UI issues on [La Belle Vie](https://www.labellevie.com/):

- keeps search results open when a blank area is clicked;
- makes <kbd>Escape</kbd> close only an open product modal.

> This is an independent personal project. It is not affiliated with, endorsed by, or supported by La Belle Vie.

## Privacy and permissions

The extension runs only on `https://www.labellevie.com/*`. It does not request additional permissions, collect data, store personal information, or send network requests.

## Install from a GitHub Release

1. Download the ZIP attached to the latest [GitHub Release](../../releases).
2. Extract the archive to a permanent folder on your computer.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode**.
5. Select **Load unpacked** and choose the extracted folder.

Chrome loads unpacked extensions from their local folder, so do not delete or move that folder after installation.

## Install from source

1. Clone or download this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Select **Load unpacked** and choose the repository folder.

## Update and remove

To update, download and extract the newest release over a folder of your choice, then click the reload button on the extension card in `chrome://extensions`. To remove it, select **Remove** from the same page and delete the extracted folder if it is no longer needed.

## Development and releases

Before a release, update the `version` in `manifest.json`, commit the change, and create a matching tag:

```sh
git tag v0.0.1
git push origin v0.0.1
```

GitHub Actions validates the extension, packages the installable files, and publishes the ZIP as a GitHub Release. The tag must exactly match the manifest version, prefixed with `v`.

## License

Released under the [MIT License](LICENSE).

