import type {
  ControllerProfile,
  SurfaceControl,
} from "../core/types";

export type ControlSelectionHandler = (
  control: SurfaceControl,
) => void;

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function createSvgElement<K extends keyof SVGElementTagNameMap>(
  tagName: K,
): SVGElementTagNameMap[K] {
  return document.createElementNS(SVG_NAMESPACE, tagName);
}

function setAttributes(
  element: Element,
  attributes: Record<string, string | number>,
): void {
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, String(value));
  });
}

function createText(
  text: string,
  x: number,
  y: number,
  fontSize = 11,
): SVGTextElement {
  const element = createSvgElement("text");

  setAttributes(element, {
    x,
    y,
    "font-size": fontSize,
    "text-anchor": "middle",
    "dominant-baseline": "middle",
    fill: "#d7dde6",
    "pointer-events": "none",
  });

  element.textContent = text;

  return element;
}

function createButton(control: SurfaceControl): SVGGElement {
  const group = createSvgElement("g");
  const body = createSvgElement("rect");

  setAttributes(body, {
    x: control.position.x,
    y: control.position.y,
    width: control.position.width,
    height: control.position.height,
    rx: 4,
    fill: "#363c45",
    stroke: "#727b88",
    "stroke-width": 1,
  });

  group.appendChild(body);
  group.appendChild(
    createText(
      control.label.replace(/\s\d+$/, ""),
      control.position.x + control.position.width / 2,
      control.position.y + control.position.height / 2,
      9,
    ),
  );

  if (control.led) {
    const led = createSvgElement("circle");

    setAttributes(led, {
      cx: control.position.x + control.position.width - 7,
      cy: control.position.y + 6,
      r: 2.5,
      fill: "#6f1f1f",
      stroke: "#9c4747",
      "stroke-width": 0.5,
    });

    group.appendChild(led);
  }

  return group;
}

function createEncoder(control: SurfaceControl): SVGGElement {
  const group = createSvgElement("g");
  const ring = createSvgElement("circle");
  const knob = createSvgElement("circle");
  const marker = createSvgElement("line");

  const centerX =
    control.position.x + control.position.width / 2;
  const centerY =
    control.position.y + control.position.height / 2;
  const radius =
    Math.min(
      control.position.width,
      control.position.height,
    ) / 2;

  setAttributes(ring, {
    cx: centerX,
    cy: centerY,
    r: radius,
    fill: "#171a1f",
    stroke: "#71808d",
    "stroke-width": 3,
  });

  setAttributes(knob, {
    cx: centerX,
    cy: centerY,
    r: radius - 6,
    fill: "#3c434d",
    stroke: "#8c96a3",
    "stroke-width": 1,
  });

  setAttributes(marker, {
    x1: centerX,
    y1: centerY,
    x2: centerX,
    y2: centerY - radius + 8,
    stroke: "#d7dde6",
    "stroke-width": 2,
    "stroke-linecap": "round",
  });

  group.append(ring, knob, marker);

  return group;
}

function createEncoderRing(
  control: SurfaceControl,
): SVGGElement {
  const group = createSvgElement("g");
  const centerX =
    control.position.x + control.position.width / 2;
  const centerY =
    control.position.y + control.position.height / 2;
  const radius =
    Math.min(
      control.position.width,
      control.position.height,
    ) / 2;

  for (let index = 0; index < 11; index += 1) {
    const angle =
      (-135 + index * 27) * (Math.PI / 180);

    const innerRadius = radius - 4;
    const outerRadius = radius;

    const led = createSvgElement("line");

    setAttributes(led, {
      x1: centerX + Math.cos(angle) * innerRadius,
      y1: centerY + Math.sin(angle) * innerRadius,
      x2: centerX + Math.cos(angle) * outerRadius,
      y2: centerY + Math.sin(angle) * outerRadius,
      stroke: index < 6 ? "#d58f2c" : "#4f3720",
      "stroke-width": 2.5,
      "stroke-linecap": "round",
    });

    group.appendChild(led);
  }

  return group;
}

function createFader(control: SurfaceControl): SVGGElement {
  const group = createSvgElement("g");
  const track = createSvgElement("rect");
  const cap = createSvgElement("rect");

  const centerX =
    control.position.x + control.position.width / 2;
  const trackWidth = 5;

  setAttributes(track, {
    x: centerX - trackWidth / 2,
    y: control.position.y,
    width: trackWidth,
    height: control.position.height,
    rx: 2,
    fill: "#14171b",
    stroke: "#555d68",
    "stroke-width": 1,
  });

  setAttributes(cap, {
    x: control.position.x,
    y:
      control.position.y +
      control.position.height * 0.44,
    width: control.position.width,
    height: 28,
    rx: 4,
    fill: "#a9b0b8",
    stroke: "#d9dde2",
    "stroke-width": 1,
  });

  group.append(track, cap);

  return group;
}

function createLcd(control: SurfaceControl): SVGGElement {
  const group = createSvgElement("g");
  const display = createSvgElement("rect");
  const divider = createSvgElement("line");

  setAttributes(display, {
    x: control.position.x,
    y: control.position.y,
    width: control.position.width,
    height: control.position.height,
    rx: 3,
    fill: "#5d8e75",
    stroke: "#91b59e",
    "stroke-width": 1,
  });

  setAttributes(divider, {
    x1: control.position.x,
    y1:
      control.position.y +
      control.position.height / 2,
    x2:
      control.position.x +
      control.position.width,
    y2:
      control.position.y +
      control.position.height / 2,
    stroke: "#365844",
    "stroke-width": 1,
  });

  group.append(display, divider);

  group.appendChild(
    createText(
      control.label.replace("LCD ", "CH "),
      control.position.x + control.position.width / 2,
      control.position.y + 12,
      10,
    ),
  );

  group.appendChild(
    createText(
      "PAN",
      control.position.x + control.position.width / 2,
      control.position.y + 32,
      10,
    ),
  );

  return group;
}

function createMeter(control: SurfaceControl): SVGGElement {
  const group = createSvgElement("g");
  const segmentCount = 12;
  const gap = 2;
  const segmentHeight =
    (control.position.height -
      gap * (segmentCount - 1)) /
    segmentCount;

  for (let index = 0; index < segmentCount; index += 1) {
    const segment = createSvgElement("rect");

    const y =
      control.position.y +
      control.position.height -
      (index + 1) * segmentHeight -
      index * gap;

    let fill = "#355b42";

    if (index >= 9) {
      fill = "#683535";
    } else if (index >= 7) {
      fill = "#6d6034";
    }

    setAttributes(segment, {
      x: control.position.x,
      y,
      width: control.position.width,
      height: segmentHeight,
      rx: 1,
      fill,
    });

    group.appendChild(segment);
  }

  return group;
}

function createJogWheel(
  control: SurfaceControl,
): SVGGElement {
  const group = createSvgElement("g");
  const outer = createSvgElement("circle");
  const inner = createSvgElement("circle");
  const marker = createSvgElement("circle");

  const centerX =
    control.position.x + control.position.width / 2;
  const centerY =
    control.position.y + control.position.height / 2;
  const radius =
    Math.min(
      control.position.width,
      control.position.height,
    ) / 2;

  setAttributes(outer, {
    cx: centerX,
    cy: centerY,
    r: radius,
    fill: "#20242a",
    stroke: "#87919e",
    "stroke-width": 5,
  });

  setAttributes(inner, {
    cx: centerX,
    cy: centerY,
    r: radius - 15,
    fill: "#555d67",
    stroke: "#1b1f24",
    "stroke-width": 2,
  });

  setAttributes(marker, {
    cx: centerX,
    cy: centerY - radius + 22,
    r: 5,
    fill: "#c5cbd2",
  });

  group.append(outer, inner, marker);

  return group;
}

function createDisplay(
  control: SurfaceControl,
): SVGGElement {
  const group = createSvgElement("g");
  const body = createSvgElement("rect");

  setAttributes(body, {
    x: control.position.x,
    y: control.position.y,
    width: control.position.width,
    height: control.position.height,
    rx: 4,
    fill: "#261818",
    stroke: "#754848",
    "stroke-width": 1,
  });

  group.appendChild(body);
  group.appendChild(
    createText(
      "00:00:00:00",
      control.position.x + control.position.width / 2,
      control.position.y + control.position.height / 2,
      24,
    ),
  );

  return group;
}

function createControlGraphic(
  control: SurfaceControl,
): SVGGElement {
  switch (control.type) {
    case "button":
      return createButton(control);

    case "encoder":
      return createEncoder(control);

    case "encoderRing":
      return createEncoderRing(control);

    case "fader":
      return createFader(control);

    case "lcd":
      return createLcd(control);

    case "meter":
      return createMeter(control);

    case "jogWheel":
      return createJogWheel(control);

    case "display":
      return createDisplay(control);

    default:
      return createSvgElement("g");
  }
}

export function renderController(
  svg: SVGSVGElement,
  profile: ControllerProfile,
  onSelect: ControlSelectionHandler,
): void {
  svg.replaceChildren();

  setAttributes(svg, {
    viewBox: `0 0 ${profile.width} ${profile.height}`,
    role: "img",
    "aria-label": profile.displayName,
  });

  const background = createSvgElement("rect");

  setAttributes(background, {
    x: 8,
    y: 8,
    width: profile.width - 16,
    height: profile.height - 16,
    rx: 24,
    fill: "#24282e",
    stroke: "#555d67",
    "stroke-width": 3,
  });

  svg.appendChild(background);

  const title = createText(
    profile.displayName,
    profile.width / 2,
    profile.height - 22,
    13,
  );

  svg.appendChild(title);

  profile.controls.forEach((control) => {
    const group = createControlGraphic(control);

    group.dataset.controlId = control.id;
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", control.label);
    group.style.cursor = "pointer";

    const selectControl = (): void => {
      svg
        .querySelectorAll<SVGGElement>(
          "g[data-control-id]",
        )
        .forEach((item) => {
          item.classList.remove(
            "surface-control-selected",
          );
        });

      group.classList.add(
        "surface-control-selected",
      );

      onSelect(control);
    };

    group.addEventListener("click", selectControl);

    group.addEventListener("keydown", (event) => {
      if (
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        selectControl();
      }
    });

    svg.appendChild(group);
  });
}