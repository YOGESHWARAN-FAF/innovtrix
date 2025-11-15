import { Home, Sprout, Factory, Lightbulb, GraduationCap, Zap } from "lucide-react";

const services = [
  // CORE SERVICES
  {
    icon: Rocket,
    title: "Idea to Product",
    description: "We convert your raw ideas into working prototypes or complete project models with full technical guidance.",
  },
  {
    icon: Lightbulb,
    title: "Projects Development",
    description: "End-to-end development of software, hardware, and IoT projects tailored to your requirements.",
  },

  // SOLUTIONS
  {
    icon: Cpu,
    title: "Hardware Prototyping",
    description: "Custom electronics design including PCB development, circuit building, sensor integration, and microcontroller programming.",
  },
  {
    icon: Network,
    title: "IoT Development",
    description: "Smart IoT solutions with dashboards, cloud connectivity, automation systems, and real-time monitoring.",
  },
  {
    icon: Laptop,
    title: "Software Solutions",
    description: "Portfolio websites, IoT control panels, and mobile apps designed for IoT-based systems and automation.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive IoT and automation solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/60 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/50 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Icon className="h-6 w-6 text-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
