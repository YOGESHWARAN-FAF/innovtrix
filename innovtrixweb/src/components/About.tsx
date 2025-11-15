import { Target, Users, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">About Innovtrix</h2>
            <p className="text-lg text-muted-foreground">
              Leading the way in IoT innovation and smart automation solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground text-sm">
                To democratize IoT technology and make smart automation accessible to everyone
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Our Team</h3>
              <p className="text-muted-foreground text-sm">
                Expert engineers and developers passionate about innovative solutions
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Excellence</h3>
              <p className="text-muted-foreground text-sm">
                Committed to delivering high-quality, certified solutions
              </p>
            </div>
          </div>

          <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-8 border border-border">
            <p className="text-foreground leading-relaxed">
             Innovtrix leads the way in IoT innovation, offering smart automation and advanced prototyping solutions.
             We convert ideas into fully functional prototypes and complete project systems.
             Our expertise spans IoT dashboards, hardware prototyping, PCB development, and custom software for connected devices.
             From student innovations to home and industrial IoT, we deliver reliable, high-impact technology solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
