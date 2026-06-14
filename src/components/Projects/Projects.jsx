const projects = [
  {
    id: "01",
    title: "SMARTPARK",
    subtitle: "Parking Management & Digital Ticketing Platform",
    description:
      "Built to streamline parking operations, ticket management, and monitoring systems.",
    tech: "React • Node.js • PostgreSQL",
  },

  {
    id: "02",
    title: "SMARTBOX",
    subtitle: "IoT Inventory Monitoring System",
    description:
      "Inventory monitoring solution using ESP32 with WhatsApp notifications and real-time tracking.",
    tech: "ESP32 • Arduino • WhatsApp API",
  },

  {
    id: "03",
    title: "DESA WISATA BANJARAN",
    subtitle: "Tourism Information & Booking Platform",
    description:
      "Digital platform for tourism promotion, booking management, and visitor engagement.",
    tech: "CodeIgniter 4 • MySQL",
  },

  {
    id: "04",
    title: "BUS TICKETING SYSTEM",
    subtitle: "Online Reservation & Ticket Management",
    description:
      "Reservation and ticketing application built with Java and database integration.",
    tech: "Java • MySQL",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="
      min-h-screen
      bg-[#F5F5F0]
      py-32
      "
    >
      <div className="section">
        <p className="section-label">PROJECTS</p>

        <>
          <h2
            className="
            mt-8
            text-5xl
            md:text-7xl
            font-bold
            leading-none
            "
          >
            Selected
            <br />
            Works
          </h2>

          <p
            className="
            mt-8
            text-xl
            text-slate-500
            max-w-2xl
            "
          >
            A collection of projects spanning web development, information
            systems, and IoT-based solutions.
          </p>
        </>

        <div className="mt-24">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
              py-20
              border-b
              border-slate-300
              group
              cursor-pointer
              "
            >
              <div
                className="
                grid
                md:grid-cols-[120px_1fr]
                gap-10
                "
              >
                <div>
                  <p
                    className="
                    text-sm
                    text-slate-400
                    "
                  >
                    {project.id}
                  </p>
                </div>

                <div>
                  <h3
                    className="
                    text-5xl
                    md:text-7xl
                    font-bold
                    leading-none
                    transition-all
                    duration-500
                    group-hover:translate-x-4
                    "
                  >
                    {project.title}
                  </h3>

                  <p
                    className="
                    mt-6
                    text-2xl
                    text-slate-700
                    "
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="
                    mt-6
                    text-lg
                    text-slate-500
                    max-w-2xl
                    "
                  >
                    {project.description}
                  </p>

                  <div
                    className="
                    mt-8
                    flex
                    flex-wrap
                    gap-3
                    "
                  >
                    {project.tech.split(" • ").map((item) => (
                      <span
                        key={item}
                        className="
                        px-4
                        py-2
                        rounded-full
                        border
                        border-slate-300
                        text-sm
                        "
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <p
                    className="
                    mt-10
                    text-violet-600
                    font-medium
                    tracking-wide
                    "
                  >
                    View Project →
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
