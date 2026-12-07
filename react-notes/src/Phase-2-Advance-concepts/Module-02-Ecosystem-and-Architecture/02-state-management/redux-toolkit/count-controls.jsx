//Step 4
import React from "react";
import { useDispatch } from "react-redux";
import { incrementByAmount, decrement, increment, reset } from "./counterSlice";

const CountControls = () => {
    const dispatch = useDispatch();

    return (
        <div>
            <button onClick={() => dispatch(increment())}>+</button>
            <button onClick={() => dispatch(decrement())}>-</button>
            <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
            <button onClick={() => dispatch(reset())}>Reset</button>
        </div>
    );
};

export default CountControls;