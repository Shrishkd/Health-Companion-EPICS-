import { Heart, Mail, Phone, Facebook, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-16">
      {/* Top Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="bg-purple-600 text-white p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Already a user?</h3>
          <p className="text-purple-100">Sign in to view your health history</p>
        </div>
        <div className="bg-pink-500 text-white p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Careers</h3>
          <p className="text-pink-100">Join our team of healthcare innovators</p>
        </div>
        <div className="bg-teal-500 text-white p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Healthcare Professional?</h3>
          <p className="text-teal-100">Partner with us to improve care</p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-background border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo & Badge */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-primary">HealthAI</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">AI-Powered Healthcare</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                <span className="text-sm font-medium">Trusted Service</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick links</h4>
              <ul className="space-y-2">
                <li><Link to="/chat?category=physical" className="text-muted-foreground hover:text-primary transition-colors">Physical Health</Link></li>
                <li><Link to="/mental-health" className="text-muted-foreground hover:text-primary transition-colors">Mental Health</Link></li>
                <li><Link to="/chat?category=child" className="text-muted-foreground hover:text-primary transition-colors">Child Health</Link></li>
                <li><Link to="/chat?category=women" className="text-muted-foreground hover:text-primary transition-colors">Women's Health</Link></li>
                <li><Link to="/chat" className="text-muted-foreground hover:text-primary transition-colors">Symptom Checker</Link></li>
                <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Health Resources</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Our Approach</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">How It Works</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">We're here to help</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>support@healthai.com</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>1-800-123-4567</span>
                </li>
              </ul>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:opacity-80 transition-opacity">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-4">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© HealthAI 2024 - Providing AI-powered healthcare guidance since 2024 | <a href="#" className="text-primary hover:underline">Company Policies</a> | <a href="#" className="text-primary hover:underline">Site map</a></p>
            <p>Powered by Advanced AI Technology</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
