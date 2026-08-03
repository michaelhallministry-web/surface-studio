export type MidiMessageType =
  | "note"
  | "controlChange"
  | "sysex"
  | "pitchBend";

export type ControlType =
  | "button"
  | "fader"
  | "encoder"
  | "encoderRing"
  | "lcd"
  | "meter"
  | "jogWheel"
  | "display";

export interface Position {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface MidiBinding {
  type: MidiMessageType;
  channel?: number;
  number?: number;
  min?: number;
  max?: number;
  deviceId?: number;
  sysexTemplate?: number[];
}

export interface SurfaceControl {
  id: string;
  label: string;
  type: ControlType;
  position: Position;
  input?: MidiBinding;
  output?: MidiBinding;
  led?: boolean;
  motorized?: boolean;
  touchSensitive?: boolean;
  metadata?: Record<string, string | number | boolean>;
}

export interface ControllerProfile {
  id: string;
  manufacturer: string;
  model: string;
  displayName: string;
  width: number;
  height: number;
  controls: SurfaceControl[];
}