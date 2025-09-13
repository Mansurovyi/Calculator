// src/redux/app/store.js
import { createStore } from "redux";
import mathReducer from "../reduces/reducer";

const store = createStore(mathReducer);

export default store;
