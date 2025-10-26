import React from "react";
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom";
import App from "./App";
import { Mymap } from "./Router/Map";


ReactDOM.createRoot(document.getElementById('root')).render(
    <RouterProvider router={Mymap}>
        <App/>
    </RouterProvider>
)