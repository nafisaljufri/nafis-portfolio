function FeaturedProject() {
  return (
    <section
      className="
      bg-[#F5F5F0]
      py-40
      "
    >
      <div className="section">

        <p className="section-label">
          FEATURED PROJECT
        </p>

        <div
          className="
          mt-12
          grid
          lg:grid-cols-2
          gap-20
          items-center
          "
        >
          {/* LEFT */}

          <div>

            <p
              className="
              text-sm
              tracking-[0.3em]
              text-violet-600
              uppercase
              "
            >
              SmartPark
            </p>

            <h2
              className="
              mt-6
              text-5xl
              md:text-7xl
              font-bold
              leading-none
              "
            >
              Parking
              <br />
              Reimagined.
            </h2>

            <p
              className="
              mt-8
              text-xl
              text-slate-600
              leading-relaxed
              "
            >
              SmartPark is a digital parking
              management platform designed to
              simplify ticketing, monitoring,
              and operational workflows.
            </p>

            <div
              className="
              mt-10
              flex
              flex-wrap
              gap-3
              "
            >
              <span className="tech-pill">
                React
              </span>

              <span className="tech-pill">
                Node.js
              </span>

              <span className="tech-pill">
                PostgreSQL
              </span>
            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
            h-[500px]
            rounded-[40px]
            border
            border-slate-300
            bg-white
            flex
            items-center
            justify-center
            "
          >
            <p className="text-slate-400">
              SmartPark Preview
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FeaturedProject;