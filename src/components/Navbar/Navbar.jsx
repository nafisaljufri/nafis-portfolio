import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}

      <nav
        className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-[#F5F5F0]/80
        backdrop-blur-sm
        "
      >
        <div
          className="
          section
          flex
          justify-between
          items-center
          py-6
        "
        >
          <h1 className="font-bold text-xl">
            MNA.
          </h1>

          <button
            onClick={() => setIsOpen(true)}
            className="
            uppercase
            tracking-[0.3em]
            text-sm
            "
          >
            Menu
          </button>
        </div>
      </nav>

      {/* OVERLAY */}

      {isOpen && (
        <div
          className="
          fixed
          inset-0
          z-[999]
          bg-[#DDEAF5]
          text-slate-900
          "
        >
          <div className="section py-10">

            {/* HEADER */}

            <div className="flex justify-between items-center">

              <h1 className="font-bold text-xl">
                MNA.
              </h1>

              <button
                onClick={() => setIsOpen(false)}
                className="
                uppercase
                tracking-[0.3em]
                text-sm
                "
              >
                Close
              </button>

            </div>

            {/* MENU ITEMS */}

            <div className="mt-24 space-y-10">

              <div>
                <h2 className="text-5xl font-bold">
                  01 Home
                </h2>

                <p className="text-slate-600 mt-2">
                  Introduction
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">
                  02 Projects
                </h2>

                <p className="text-slate-600 mt-2">
                  Selected Works
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">
                  03 Experience
                </h2>

                <p className="text-slate-600 mt-2">
                  Professional Journey
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">
                  04 Certificates
                </h2>

                <p className="text-slate-600 mt-2">
                  Achievements
                </p>
              </div>

              <div>
                <h2 className="text-5xl font-bold">
                  05 Contact
                </h2>

                <p className="text-slate-600 mt-2">
                  Let's Connect
                </p>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;