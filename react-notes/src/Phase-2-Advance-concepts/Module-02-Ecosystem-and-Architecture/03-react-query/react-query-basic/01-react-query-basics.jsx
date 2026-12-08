//npm i @tanstack/react-query
import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";
import UserPage from "./userPage";

//Step 2

const ReactQueryBasics = () => {
    return <QueryClientProvider client={queryClient}>
        <UserPage/>
    </QueryClientProvider>
};

export default ReactQueryBasics;