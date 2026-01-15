import React, { useState } from "react";
import {  NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faCalendar,
  faCircleCheck,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { faHardDrive } from "@fortawesome/free-solid-svg-icons/faHardDrive";
const SideBar = () => {
  return (
    <div className="p-2 h-screen border-r border-border shadow relative min-w-60 max-w-70">
      <div
        id="avatar"
        className="flex gap-3 items-center mt-5 border-b border-border pb-5"
      >
        <div className="image object-cover aspect-square w-10 rounded-full">
          <img
            alt="logo_user"
            src="https://www.nautiljon.com/images/perso/00/59/gotoh_hitori_21095.webp"
            className="w-full rounded-full"
          />
        </div>
        <p className="text-base font-bold">Name</p>
      </div>

      <ul className="flex flex-col gap-1 mt-2">
        <NavLink to="/">
          {({ isActive }) => (
            <div
              className={`flex items-center gap-2 p-2 rounded
        ${isActive ? "bg-active text-primary" : "text-base"}`}
            >
              <FontAwesomeIcon icon={faHardDrive} />
              <span>Inbox</span>
            </div>
          )}
        </NavLink>
        <NavLink to="/label">
          {({ isActive }) => (
            <div
              className={`flex items-center gap-2 p-2 rounded
        ${isActive ? "bg-active text-primary" : "text-base"}`}
            >
              <FontAwesomeIcon icon={faTag} />
              <span>Label</span>
            </div>
          )}
        </NavLink>
        <NavLink to="/today">
          {({ isActive }) => (
            <div
              className={`flex items-center gap-2 p-2 rounded
        ${isActive ? "bg-active text-primary" : "text-base"}`}
            >
              <FontAwesomeIcon icon={faCalendar}/>
              <span>Today</span>
            </div>
          )}
        </NavLink>

        <NavLink to="/completed">
          {({ isActive }) => (
            <div
              className={`flex items-center gap-2 p-2 rounded
        ${isActive ? "bg-active text-primary" : "text-base"}`}
            >
              <FontAwesomeIcon icon={faCircleCheck} />
              <span>completed</span>
            </div>
          )}
        </NavLink>
      </ul>

      <ul className="flex flex-col gap-1 mt-5 border-t border-border">
        <li></li>
      </ul>

      <button className="top-7 right-3 absolute p-1 hover:bg-gray-200 rounded cursor-pointer active:bg-gray-300 text-base">
        <FontAwesomeIcon icon={faAngleLeft} size={"1x"} />
      </button>
    </div>
  );
};

export default SideBar;
