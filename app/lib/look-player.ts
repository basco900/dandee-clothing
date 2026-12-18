export const LOOK_TIMING = { hold: 5000, exit: 760, enter: 1100 } as const;

export type LookPlayer = {
  active: number;
  queued: number | null;
  phase: "entering" | "holding" | "exiting";
  revision: number;
};

export type LookAction =
  | { type: "request"; index: number; immediate?: boolean }
  | { type: "entry-finished" }
  | { type: "exit-finished" }
  | { type: "reduce-motion" };

export const initialLookPlayer: LookPlayer = {
  active: 0,
  queued: null,
  phase: "entering",
  revision: 0,
};

export function lookPlayerReducer(state: LookPlayer, action: LookAction): LookPlayer {
  switch (action.type) {
    case "request":
      if (action.immediate) {
        return { active: action.index, queued: null, phase: "holding", revision: state.revision + 1 };
      }
      if (state.phase === "exiting") return { ...state, queued: action.index };
      if (action.index === state.active) return state;
      return { ...state, queued: action.index, phase: "exiting" };
    case "exit-finished":
      if (state.phase !== "exiting" || state.queued === null) return state;
      return { active: state.queued, queued: null, phase: "entering", revision: state.revision + 1 };
    case "entry-finished":
      return state.phase === "entering" ? { ...state, phase: "holding" } : state;
    case "reduce-motion":
      return { active: state.queued ?? state.active, queued: null, phase: "holding", revision: state.revision + 1 };
  }
}
