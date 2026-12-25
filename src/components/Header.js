import React, { useContext, useEffect, useState } from "react";
import { LOGO } from "../../constants/localization";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import { UserContext } from "../utils/GlobalContexts";

const Header = () => {
  const [logingBtnText, setLoginBtnText] = useState("Login");
  const onlineStatus = useOnlineStatus();
  const user = useContext(UserContext);

  return (
    <div className="header-wrapper w-full relative bg-white shadow-md">
      <div className="container flex justify-between max-w-6xl mx-auto p-3.75">
        <div className="logo w-25 h-25">
          <img src={LOGO} alt="Logo" />
        </div>
        <div className="menu flex items-center">
          <ul className="list flex items-center gap-4">
            <li>{onlineStatus === true ? "Online ✅" : "Offline 🔴"}</li>
            <li className="item">
              <Link to="/home">Home</Link>
            </li>
            <li className="item">
              <Link to="/about">About Us</Link>
            </li>
            <li className="item">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="item">
              <Link to="/cart">Cart</Link>
            </li>
            <li className="item">
              <Link to="/grocery">Grocery</Link>
            </li>
            <li className="item">
              <button
                className="btn login-btn text-red-700 font-bold cursor-pointer"
                onClick={() => {
                  logingBtnText == "Login"
                    ? setLoginBtnText("Logout")
                    : setLoginBtnText("Login");
                }}
              >
                {logingBtnText}
              </button>
            </li>
            {logingBtnText !== "Login" && (
              <li className="item">
                <span className="font-bold text-green-500">
                  {user.loggedInUserName}
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default Header;
