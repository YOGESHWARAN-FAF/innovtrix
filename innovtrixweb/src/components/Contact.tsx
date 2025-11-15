import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-muted-foreground">
              Ready to start your IoT journey? Contact us today
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-lg">
              <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-3">Phone</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>+91 96775 69842</p>
                <p>+91 95003 88237</p>
                <p>+91 76038 71116</p>
                <p>+91 72006 08333</p>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-lg">
              <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-3">Email</h3>
              <p className="text-sm text-muted-foreground">
                innovtrix30@gmail.com
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-lg">
              <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-3">Location</h3>
              <p className="text-sm text-muted-foreground">
                India,TamilNadu-Salem&Namakkal
              </p>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSecMCVNx-2KFIN_eRQYpz2uY4NgW__gWGHcCmNTwjN0stcPIQ/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              >
                Contact Us via Form
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
