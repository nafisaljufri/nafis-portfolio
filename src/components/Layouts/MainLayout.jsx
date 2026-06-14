import React, { useContext, useState } from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import Icon from "../Elements/Icon";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/themeContext";

function MainLayout(props) {
  const { children } = props;

  const themes = [
    { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
    { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
    { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
    { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
    // Premium Themes
    { name: "theme-champagne", bgcolor: "bg-[#C6A664]", color: "#C6A664" },
  ];

  const { theme, setTheme } = useContext(ThemeContext);

  const menu = [
    {
      id: 1,
      name: "Home",
      link: "/",
    },
    {
      id: 2,
      name: "About",
      link: "/about",
    },
    {
      id: 3,
      name: "Projects",
      link: "/projects",
    },
    {
      id: 4,
      name: "Skills",
      link: "/skills",
    },
    {
      id: 5,
      name: "Certificates",
      link: "/certificates",
    },
    {
      id: 6,
      name: "Contact",
      link: "/contact",
    },
  ];

  return (
    <>
      <div className={`flex min-h-screen ${theme.name}`}>
        <aside
          className="bg-defaultBlack w-28 sm:w-64 text-special-bg2
          flex flex-col justify-between px-7 py-12"
        >
          <div>
            <div className="mb-10">
              <div>
                <div className="text-4xl font-bold gradient-text">MNA</div>

                <div className="text-gray-400 text-sm">Portfolio</div>
              </div>
            </div>
            <nav>
              {menu.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.link}
                  className={({ isActive }) =>
                    `flex px-4 py-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-white font-bold"
                        : "text-gray-300 hover:bg-slate-700"
                    }`
                  }
                >
                  <div>{item.name}</div>
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            <NavLink to="/login">
              <div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
                <div className="mx-auto sm:mx-0 text-primary">
                  <Icon.Logout />
                </div>
                <div className="ms-3 hidden sm:block">Logout</div>
              </div>
            </NavLink>
            <div className="border my-10 border-b-special-bg"></div>
            <div className="flex justify-between items-center">
              <div className="text-gray-400 text-sm">
                © 2026 Nafis Portfolio
              </div>
              <div className="hidden sm:block">
                <Icon.Detail size={15} />
              </div>
            </div>
          </div>
        </aside>
        <div className="bg-special-mainBg flex-1 flex flex-col">
          <header className="border border-b border-gray-05 px-6 py-7 flex justify-between items-center">
            <div className="flex items-center">
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Muchamad Nafis Aljufri
                </h1>

                <p className="text-gray-400">Informatics Engineering Student</p>
              </div>
              <div className="text-gray-03 flex">
                <Icon.ChevronRight size={20} />
                <span>Universitas Dian Nuswantoro</span>
              </div>
            </div>
            <div className="flex items-center">
              <div className="me-10">
                <div className="flex gap-4">
                  <button className="px-4 py-2 rounded-xl bg-sky-500 text-white">
                    GitHub
                  </button>

                  <button className="px-4 py-2 rounded-xl border border-slate-600">
                    LinkedIn
                  </button>
                </div>
              </div>
              <a
                href="https://github.com/nafisaljufri"
                target="_blank"
                className="px-4 py-2 rounded-lg bg-sky-500 text-white"
              >
                GitHub
              </a>
            </div>
          </header>
          <main className="flex-1 px-6 py-4">{children}</main>
        </div>
      </div>
    </>
  );
}

export default MainLayout;
