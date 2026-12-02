import { ACTIONS } from "./actions";
export const todoReducer = (state, action) => {
  switch (action.type) {
    case (ACTIONS.INIT):
      return action.todos ?? [];
    case (ACTIONS.CREATE):
      return [action.todos, ...state]
    case (ACTIONS.TOGGLE):
      return state.map((t) =>
        t.id === action.id ? { ...t, ...action.updates } : t)
    case (ACTIONS.DELETE):
      return state.filter((t) => t.id !== action.id)
    default: return state
  }
}