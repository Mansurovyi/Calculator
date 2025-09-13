import { ADD, SUBTRACT, MULTIPLY, DIVIDE, CLEAR } from "../types";

const initialState = {
  list: [],
};

export default function mathReducer(state = initialState, action) {
  switch (action.type) {
    case ADD:
      if (state.list.length === 0) return { ...state, list: [action.payload] };
      return {
        ...state,
        list: [...state.list, state.list[state.list.length - 1] + action.payload],
      };

    case SUBTRACT:
      if (state.list.length === 0) return { ...state, list: [action.payload] };
      return {
        ...state,
        list: [...state.list, state.list[state.list.length - 1] - action.payload],
      };

    case MULTIPLY:
      if (state.list.length === 0) return { ...state, list: [action.payload] };
      return {
        ...state,
        list: [...state.list, state.list[state.list.length - 1] * action.payload],
      };

    case DIVIDE:
      if (state.list.length === 0) return { ...state, list: [action.payload] };
      return {
        ...state,
        list: [...state.list, state.list[state.list.length - 1] / action.payload],
      };

    case CLEAR:
      return { ...state, list: [] };

    default:
      return state;
  }
}
