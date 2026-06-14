function Hero() {
  return (
    <section
      id="hero"
      className="
      relative
      min-h-screen
      flex
      items-center
      overflow-hidden
      "
    >
      <div
        className="
        absolute
        inset-0
        pointer-events-none
        overflow-hidden
        "
      >
        <h2
          className="
          absolute
          top-10
          right-[-100px]
          text-[140px]
          xl:text-[180px]
          font-black
          text-slate-300/25
          leading-none
          select-none
          "
        >
          DIGITAL
        </h2>

        <h2
          className="
          absolute
          bottom-10
          left-[-80px]
          text-[140px]
          xl:text-[180px]
          font-black
          text-slate-300/25
          leading-none
          select-none
          "
        >
          ENGINEER
        </h2>
      </div>

      <div
        className="
        section
        grid
        lg:grid-cols-[1.7fr_1fr]
        gap-20
        items-center
      "
      >
        {/* LEFT */}

        <div>
          <p className="section-label">CURRENTLY BUILDING</p>

          <p
            className="
            mt-6
            text-2xl
            md:text-3xl
            text-slate-500
            font-light
            "
          >
            Hi, I'm
          </p>

          <h1
            className="
            text-6xl
            md:text-8xl
            font-bold
            leading-none
            mt-6
          "
          >
            Muchamad
            <br />
            Nafis
            <br />
            Aljufri.
          </h1>

          <p
            className="
            mt-10
            text-xl
            text-slate-600
            max-w-xl
            leading-relaxed
          "
          >
            I build web applications, IoT systems, and digital solutions for
            real-world problems.
          </p>

          <button
            className="
            mt-10
            px-8
            py-4
            rounded-full
            border-2
            border-violet-600
            text-violet-700
            font-medium
            hover:bg-violet-600
            hover:text-white
            transition-all
            duration-300
            "
          >
            View Selected Work
          </button>
        </div>

        {/* RIGHT */}

        <div
          className="
          flex
          justify-center
          lg:justify-end
        "
        >
          <div
            className="
            p-10
            rounded-3xl
            border
            border-slate-300
            bg-white/60
            backdrop-blur-sm
            w-full
            max-w-md
          "
          >
            <p
              className="
              uppercase
              tracking-[0.3em]
              text-sm
              text-violet-600
            "
            >
              Currently
            </p>

            <div className="space-y-6 mt-8">
              <div>
                <p className="text-xs text-slate-400">01</p>

                <h3 className="font-semibold mt-1">SmartPark</h3>

                <p className="text-slate-500">E-Ticket & Parking System</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">02</p>

                <h3 className="font-semibold mt-1">SmartBox</h3>

                <p className="text-slate-500">IoT Inventory Monitoring</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">03</p>

                <h3 className="font-semibold mt-1">Portfolio</h3>

                <p className="text-slate-500">Personal Branding Website</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        text-xs
        uppercase
        tracking-[0.4em]
        text-slate-400
        "
      >
        Scroll
      </div>
    </section>
  );
}

export default Hero;
