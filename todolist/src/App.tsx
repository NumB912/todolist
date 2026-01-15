import { Route, RouterProvider } from "react-router-dom";
import "./App.css";
import route from "./route/root.route";
import { useState } from "react";
import ThemeProvider from "./context/theme.provider";

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={route} />
    </ThemeProvider>
  );
}

export default App;
