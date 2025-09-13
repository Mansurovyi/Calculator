import { ADD, SUBTRACT, MULTIPLY, DIVIDE, CLEAR } from "./types";

export const addNumber = (number) => ({
  type: ADD,
  payload: number,
});

export const subtractNumber = (number) => ({
  type: SUBTRACT,
  payload: number,
});

export const multiplyNumber = (number) => ({
  type: MULTIPLY,
  payload: number,
});

export const divideNumber = (number) => ({
  type: DIVIDE,
  payload: number,
});

export const clearList = () => ({
  type: CLEAR,
});
