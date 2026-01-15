import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../component/layout/sideBar.layout";
import themeContext from "../context/theme.context";

const Layout = () => {

  return (
    <div className="flex relative w-screen">
      <SideBar />
      <article className="h-screen p-10">
        <Outlet />
      </article>
    </div>
  );
};

export default Layout;
