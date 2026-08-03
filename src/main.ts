import "./styles.css";

import type { SurfaceControl } from "./core/types";
import { xTouchUniversalProfile } from "./profiles/xTouchUniversal";
import { renderController } from "./renderer/controllerRenderer";

function formatMidi(control: SurfaceControl): string {
  const binding = control.input ?? control.output;

  if (!binding) {
    return "No MIDI binding";
  }

  switch (binding.type) {
    case "note":
      return `Note ${binding.number ?? "—"}`;

    case "controlChange":
      return `CC ${binding.number ?? "—"}`;

    case "pitchBend":
      return "Pitch Bend";

    case "sysex":
      return `SysEx${binding.deviceId !== undefined ? ` • Device 0x${binding.deviceId.toString(16).toUpperCase()}` : ""}`;

    default:
      return "Unknown binding";
  }
}

function createApp(): void {
  document.body.innerHTML = `
    <div id="app">
      <header class="toolbar">
        <div>
          <div class="app-title">Surface Studio</div>
          <div class="app-subtitle">Visual MIDI Surface Designer</div>
        </div>

        <div class="toolbar-actions">
          <button type="button" disabled>Open Script</button>
          <button type="button" disabled>Save</button>
          <button type="button" disabled>Generate</button>
        </div>
      </header>

      <main class="workspace">
        <section class="controller-panel">
          <div class="panel-heading">
            <div>
              <h1>${xTouchUniversalProfile.displayName}</h1>
              <p>Click any control to inspect its MIDI definition.</p>
            </div>

            <span class="status-badge">Profile loaded</span>
          </div>

          <div class="controller-stage">
            <svg id="controller-canvas"></svg>
          </div>
        </section>

        <aside class="inspector-panel">
          <div class="inspector-heading">
            <h2>Inspector</h2>
            <p>Selected control details</p>
          </div>

          <div id="inspector-empty" class="inspector-empty">
            Select a control on the X-Touch.
          </div>

          <div id="inspector-content" class="inspector-content" hidden>
            <div class="property-group">
              <span class="property-label">Name</span>
              <strong id="property-name">—</strong>
            </div>

            <div class="property-grid">
              <div class="property-group">
                <span class="property-label">ID</span>
                <span id="property-id">—</span>
              </div>

              <div class="property-group">
                <span class="property-label">Type</span>
                <span id="property-type">—</span>
              </div>

              <div class="property-group">
                <span class="property-label">MIDI</span>
                <span id="property-midi">—</span>
              </div>

              <div class="property-group">
                <span class="property-label">LED</span>
                <span id="property-led">—</span>
              </div>

              <div class="property-group">
                <span class="property-label">Motorized</span>
                <span id="property-motorized">—</span>
              </div>

              <div class="property-group">
                <span class="property-label">Touch sensitive</span>
                <span id="property-touch">—</span>
              </div>
            </div>

            <div class="property-group">
              <span class="property-label">Metadata</span>
              <pre id="property-metadata">{}</pre>
            </div>
          </div>
        </aside>
      </main>

      <footer class="status-bar">
        <span>Surface Studio v0.1</span>
        <span id="status-message">X-Touch Universal profile ready</span>
      </footer>
    </div>
  `;

  const svg = document.querySelector<SVGSVGElement>(
    "#controller-canvas",
  );

  if (!svg) {
    throw new Error("Controller canvas was not found.");
  }

  const emptyState = document.querySelector<HTMLElement>(
    "#inspector-empty",
  );

  const content = document.querySelector<HTMLElement>(
    "#inspector-content",
  );

  const statusMessage = document.querySelector<HTMLElement>(
    "#status-message",
  );

  const updateText = (
    selector: string,
    value: string,
  ): void => {
    const element =
      document.querySelector<HTMLElement>(selector);

    if (element) {
      element.textContent = value;
    }
  };

  renderController(
    svg,
    xTouchUniversalProfile,
    (control) => {
      if (emptyState) {
        emptyState.hidden = true;
      }

      if (content) {
        content.hidden = false;
      }

      updateText("#property-name", control.label);
      updateText("#property-id", control.id);
      updateText("#property-type", control.type);
      updateText("#property-midi", formatMidi(control));
      updateText(
        "#property-led",
        control.led ? "Supported" : "No",
      );
      updateText(
        "#property-motorized",
        control.motorized ? "Yes" : "No",
      );
      updateText(
        "#property-touch",
        control.touchSensitive ? "Yes" : "No",
      );

      const metadata =
        document.querySelector<HTMLElement>(
          "#property-metadata",
        );

      if (metadata) {
        metadata.textContent = JSON.stringify(
          control.metadata ?? {},
          null,
          2,
        );
      }

      if (statusMessage) {
        statusMessage.textContent =
          `Selected: ${control.label}`;
      }
    },
  );
}

createApp();