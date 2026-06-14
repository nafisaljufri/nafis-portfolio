function About() {
  return (
    <section
      id="about"
      className="
      min-h-screen
      flex
      items-center
      bg-[#EEF3F8]
      "
    >
      <div className="section">
        {/* LABEL */}

        <p className="section-label">ABOUT</p>

        {/* STORY */}

        <div className="mt-10 max-w-5xl">
          <h2
            className="
            max-w-4xl
            text-4xl
            md:text-6xl
            font-bold
            leading-tight
            "
          >
            I build digital products that bridge the gap between software and
            hardware.
          </h2>

          <p
            className="
            mt-10
            text-xl
            text-slate-600
            leading-relaxed
            max-w-3xl
            "
          >
            From web applications and information systems to IoT-based
            automation projects, I focus on creating practical solutions that
            solve real-world problems through technology.
          </p>
          <div
            className="
            mt-16
            py-10
            border-y
            border-slate-300
            max-w-4xl
            "
          >
            <p
              className="
              text-2xl
              md:text-3xl
              font-light
              italic
              leading-relaxed
              text-slate-700
              "
            >
              “Technology should solve problems, not create complexity.”
            </p>
          </div>
        </div>

        {/* TIMELINE */}

        <div
          className="
          mt-24
          border-t
          border-slate-300
          pt-12
          "
        >
          <div className="grid md:grid-cols-2 gap-y-16 gap-x-24">
            <div
              className="
              transition-all
              duration-300
              hover:translate-x-2
              "
            >
              <p className="text-sm text-slate-400">01</p>

              <h3 className="text-2xl font-semibold mt-2">
                Software Development
              </h3>

              <p className="mt-3 text-slate-600">
                Built web-based systems and explored modern frontend
                technologies.
              </p>
            </div>

            <div
              className="
              transition-all
              duration-300
              hover:translate-x-2
              "
            >
              <p className="text-sm text-slate-400">02</p>

              <h3 className="text-2xl font-semibold mt-2">IoT & Automation</h3>

              <p className="mt-3 text-slate-600">
                Developed SmartBox and embedded monitoring solutions using
                ESP32.
              </p>
            </div>

            <div
              className="
              transition-all
              duration-300
              hover:translate-x-2
              "
            >
              <p className="text-sm text-slate-400">03</p>

              <h3 className="text-2xl font-semibold mt-2">Smart Systems</h3>

              <p className="mt-3 text-slate-600">
                Created SmartPark for parking management and digital ticketing.
              </p>
            </div>

            <div
              className="
              transition-all
              duration-300
              hover:translate-x-2
              "
            >
              <p className="text-sm text-slate-400">04</p>

              <h3 className="text-2xl font-semibold mt-2">Continuous Growth</h3>

              <p className="mt-3 text-slate-600">
                Expanding into fullstack development, cloud technologies, and
                scalable systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
