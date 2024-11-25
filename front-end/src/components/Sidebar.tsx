import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
  activePage: string;
}

const menuItems = [
  { label: "Overview", isActive: false, key: "overview" },
  { label: "Sensores", isActive: false, key: "sensores" },
  { label: "Dispositivos", isActive: false, key: "dispositivos" },
  { label: "Configurações", isActive: false, key: "configuracoes" },
  { label: "Sair", isActive: false, key: "sair" },
];

const Sidebar: React.FC<SidebarProps> = ({ activePage }) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);

  const toggleNavbar = () => {
    setIsVisible(!isVisible);
  };

  const logoff = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userConsumption");
    navigate("/"); 
  };

  return (
    <aside className="flex sticky top-0 h-screen">
      <div className="h-screen flex w-full bg-neutral-700 rounded-3xl">
        <div className="flex flex-col px-3.5 pt-7 bg-zinc-800 max-md:hidden max-md:pb-24 rounded-br-3xl rounded-tr-3xl">
          {isVisible ? (
            <img
              loading="lazy"
              src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/c3a746863caadd4f7bff39ab27a2da51ec5df60e40c1fcd43a041fee33c8e76e?apiKey=500758020d9645a298c9e74971dc2220&"
              className="object-contain aspect-[1.24] fill-white w-[26px] cursor-pointer transition-transform"
              alt="Toggle Navbar"
              onClick={toggleNavbar}
            />
          ) : (
            <img
              loading="lazy"
              src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/c3a746863caadd4f7bff39ab27a2da51ec5df60e40c1fcd43a041fee33c8e76e?apiKey=500758020d9645a298c9e74971dc2220&"
              className="object-contain aspect-[1.24] fill-white w-[26px] cursor-pointer rotate-180 transition-transform"
              alt="Toggle Navbar"
              onClick={toggleNavbar}
            />
          )}
        </div>
        {isVisible && (
          <nav className="flex flex-col mt-1.5 font-medium text-white max-sm:hidden">
            <img
              loading="lazy"
              src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/23e36e5d121fb732e8fef1881ac05d47d4a3cf988b39f9b8731f187e3fe050d2?apiKey=500758020d9645a298c9e74971dc2220&"
              className="object-contain aspect-[2.77] w-[241px] max-md:mr-2.5"
              alt="Logo Energy Monitoring"
            />
            <ul className="flex flex-col mt-1.5">
              {menuItems.map((item) => (
                <li
                  key={item.key}
                  className="flex flex-col max-w-full rounded-none w-[250px]"
                >
                  {item.key === "sair" ? (
                    <button
                      onClick={logoff}
                      className={`px-6 py-1.5 rounded-bl-3xl rounded-tl-3xl justify-start self-start text-start${
                        activePage === item.key
                          ? "bg-gray-200 text-orange-400"
                          : "bg-neutral-700"
                      } max-md:px-5`}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <NavLink
                      to={`/${item.key}`}
                      className={`px-6 py-1.5 rounded-bl-3xl rounded-tl-3xl ${
                        activePage === item.key
                          ? "bg-gray-200 text-orange-400"
                          : "bg-neutral-700"
                      } max-md:px-5`}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
