import { createMachine } from "xstate";

const machine = createMachine({
  id: "polyLine",
  initial: "idle",
  states: {
    idle: {
      on: {
        MOUSECLICK: { target: "onePoint", actions: "createLine" },
      },
    },
    onePoint: {
      on: {
        MOUSEMOVE: { actions: "setLastPoint" },
        MOUSECLICK: { target: "drawing", actions: "addPoint" },
        Escape: { target: "idle", actions: "abandon" },
      },
    },
    drawing: {
      on: {
        MOUSEMOVE: { actions: "setLastPoint" },
        MOUSECLICK: { guard: "pasPlein", actions: "addPoint" },
        Backspace: [
          { guard: "plusDeDeuxPoints", actions: "removeLastPoint" },
          { target: "onePoint", actions: "removeLastPoint" },
        ],
        Enter: { target: "idle", actions: "saveLine" },
        Escape: { target: "idle", actions: "abandon" },
      },
    },
  },
});