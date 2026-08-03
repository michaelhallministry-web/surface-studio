# X-Touch Script Studio

A local Tauri desktop app for viewing and safely editing Behringer X-Touch Cubase MIDI Remote scripts.

## Version 0.1 features

- Open an existing `.js` or `.txt` X-Touch MIDI Remote script.
- Visually edit the script's top-level `CONFIGURATION` options.
- Enable or disable Cubase channel types.
- Preview the X-Touch surface.
- View and directly edit the complete JavaScript source.
- Save over the original only after creating a timestamped backup beside it.

## Run in development

Requirements: Node.js, Rust, and the Tauri system prerequisites for macOS or Windows.

```bash
npm install
npm run tauri dev
```

## Build the desktop app

```bash
npm run tauri build
```

## Current scope

Version 0.1 edits known configuration values without regenerating the full 7,000+ line script. The next phase will parse physical control mappings and show each fader, encoder, button, display, transport control, and modifier action visually.
