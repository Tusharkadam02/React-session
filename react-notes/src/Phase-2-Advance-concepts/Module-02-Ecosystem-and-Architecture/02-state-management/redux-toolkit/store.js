//Step 1
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

//  const store = createStore(
//    reducer, /* preloadedState, */
// +  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
//  );


export const store = configureStore({
    reducer: { counter: counterReducer },
    devTools: window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__
});