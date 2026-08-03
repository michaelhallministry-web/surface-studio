import type {
  ControllerProfile,
  SurfaceControl,
} from "../core/types";

const controls: SurfaceControl[] = [];

const channelStartX = 42;
const channelWidth = 86;
const channelGap = 8;
const channelTop = 28;

for (let index = 0; index < 8; index += 1) {
  const channel = index + 1;
  const x = channelStartX + index * (channelWidth + channelGap);

  controls.push(
    {
      id: `lcd-${channel}`,
      label: `LCD ${channel}`,
      type: "lcd",
      position: {
        x,
        y: channelTop,
        width: channelWidth,
        height: 44,
      },
      input: {
        type: "sysex",
        deviceId: 0x14,
      },
      output: {
        type: "sysex",
        deviceId: 0x14,
      },
      metadata: {
        lcdNumber: index,
        charactersPerRow: 7,
        rows: 2,
        colorSupport: true,
      },
    },
    {
      id: `encoder-${channel}`,
      label: `Encoder ${channel}`,
      type: "encoder",
      position: {
        x: x + 22,
        y: channelTop + 62,
        width: 42,
        height: 42,
      },
      input: {
        type: "controlChange",
        number: 80 + index,
        min: 0,
        max: 127,
      },
      output: {
        type: "controlChange",
        number: 80 + index,
        min: 0,
        max: 127,
      },
      metadata: {
        absoluteMode: true,
        relativeIncrementValue: 65,
        relativeDecrementValue: 1,
      },
    },
    {
      id: `encoder-ring-${channel}`,
      label: `Encoder Ring ${channel}`,
      type: "encoderRing",
      position: {
        x: x + 16,
        y: channelTop + 56,
        width: 54,
        height: 54,
      },
      output: {
        type: "controlChange",
        number: 80 + index,
        min: 0,
        max: 127,
      },
    },
    {
      id: `record-${channel}`,
      label: `REC ${channel}`,
      type: "button",
      position: {
        x: x + 12,
        y: channelTop + 126,
        width: 62,
        height: 22,
      },
      input: {
        type: "note",
        number: index,
        min: 0,
        max: 127,
      },
      output: {
        type: "note",
        number: index,
        min: 0,
        max: 127,
      },
      led: true,
      metadata: {
        offRange: "0-63",
        flashValue: 64,
        onRange: "65-127",
      },
    },
    {
      id: `solo-${channel}`,
      label: `SOLO ${channel}`,
      type: "button",
      position: {
        x: x + 12,
        y: channelTop + 154,
        width: 62,
        height: 22,
      },
      input: {
        type: "note",
        number: 8 + index,
        min: 0,
        max: 127,
      },
      output: {
        type: "note",
        number: 8 + index,
        min: 0,
        max: 127,
      },
      led: true,
    },
    {
      id: `mute-${channel}`,
      label: `MUTE ${channel}`,
      type: "button",
      position: {
        x: x + 12,
        y: channelTop + 182,
        width: 62,
        height: 22,
      },
      input: {
        type: "note",
        number: 16 + index,
        min: 0,
        max: 127,
      },
      output: {
        type: "note",
        number: 16 + index,
        min: 0,
        max: 127,
      },
      led: true,
    },
    {
      id: `select-${channel}`,
      label: `SELECT ${channel}`,
      type: "button",
      position: {
        x: x + 12,
        y: channelTop + 210,
        width: 62,
        height: 22,
      },
      input: {
        type: "note",
        number: 24 + index,
        min: 0,
        max: 127,
      },
      output: {
        type: "note",
        number: 24 + index,
        min: 0,
        max: 127,
      },
      led: true,
    },
    {
      id: `meter-${channel}`,
      label: `Meter ${channel}`,
      type: "meter",
      position: {
        x: x + 60,
        y: channelTop + 248,
        width: 10,
        height: 150,
      },
      output: {
        type: "controlChange",
        number: 90 + index,
        min: 0,
        max: 127,
      },
    },
    {
      id: `fader-${channel}`,
      label: `Fader ${channel}`,
      type: "fader",
      position: {
        x: x + 26,
        y: channelTop + 248,
        width: 34,
        height: 180,
      },
      input: {
        type: "controlChange",
        number: 70 + index,
        min: 0,
        max: 127,
      },
      output: {
        type: "controlChange",
        number: 70 + index,
        min: 0,
        max: 127,
      },
      motorized: true,
      touchSensitive: true,
      metadata: {
        touchNote: 110 + index,
      },
    },
  );
}

controls.push(
  {
    id: "master-fader",
    label: "Master Fader",
    type: "fader",
    position: {
      x: 842,
      y: 276,
      width: 38,
      height: 180,
    },
    input: {
      type: "controlChange",
      number: 78,
      min: 0,
      max: 127,
    },
    output: {
      type: "controlChange",
      number: 78,
      min: 0,
      max: 127,
    },
    motorized: true,
    touchSensitive: true,
    metadata: {
      touchNote: 118,
    },
  },
  {
    id: "jog-wheel",
    label: "Jog Wheel",
    type: "jogWheel",
    position: {
      x: 1032,
      y: 360,
      width: 150,
      height: 150,
    },
    input: {
      type: "controlChange",
      number: 88,
      min: 0,
      max: 127,
    },
    metadata: {
      clockwiseValue: 65,
      counterClockwiseValue: 1,
    },
  },
  {
    id: "segment-display",
    label: "Segment Display",
    type: "display",
    position: {
      x: 906,
      y: 46,
      width: 270,
      height: 62,
    },
    output: {
      type: "sysex",
      deviceId: 0x14,
    },
    metadata: {
      digits: 12,
      sysexCommand: 0x37,
    },
  },
);

export const xTouchUniversalProfile: ControllerProfile = {
  id: "behringer-x-touch-universal",
  manufacturer: "Behringer",
  model: "X-Touch Universal",
  displayName: "Behringer X-Touch Universal",
  width: 1240,
  height: 560,
  controls,
};