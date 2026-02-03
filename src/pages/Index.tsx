import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Heart, Baby, User, Shield, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import { Header } from "@/components/Header";
const categories = [
  {
    title: "Physical Health",
    description: "Get help with symptoms like fever, pain, cough, and more",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=64&h=64&fit=crop&crop=center",
    color: "text-primary",
    bgColor: "bg-primary/10",
    route: "/chat",
  },
  {
    title: "Mental Health",
    description: "Assess anxiety, stress, and depression with screening tools",
    icon: MessageSquare,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=64&h=64&fit=crop&crop=center",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    route: "/mental-health",
  },
  {
    title: "Child Health",
    description: "Specialized guidance for children's health concerns",
    icon: Baby,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=64&h=64&fit=crop&crop=center",
    color: "text-warning",
    bgColor: "bg-warning/10",
    route: "/chat",
  },
  {
    title: "Women's Health",
    description: "Support for women's specific health needs",
    icon: User,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=center",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    route: "/chat",
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div
          className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 bg-cover bg-center bg-no-repeat relative rounded-lg overflow-hidden"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')",
            minHeight: "60vh"
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full py-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm animate-pulse">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-white tracking-tight">
              AI Health Assistant
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Get instant, intelligent health guidance powered by advanced AI. Analyze symptoms, assess
              mental health, and understand when to seek medical help.
            </p>
          </div>
        </div>

        {/* Important Notice */}
        <Card className="max-w-3xl mx-auto mb-12 border-primary/20 shadow-md animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
          <CardContent className="flex gap-4 p-6">
            <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Medical Disclaimer</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This AI assistant provides general health information and should not be used as a
                substitute for professional medical advice, diagnosis, or treatment. Always seek the
                advice of your physician or qualified health provider with any questions you may have
                regarding a medical condition.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.title}
                className="group cursor-pointer transition-all duration-300ms hover:shadow-lg hover:-translate-y-1 hover:border-primary/50 animate-in fade-in slide-in-from-bottom-6 duration-700"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
                onClick={() => navigate(category.route)}
              >
                <CardHeader>
                  <div className={`${category.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 overflow-hidden`}>
                    <img
                      src={category.image}
                      alt={`${category.title} icon`}
                      className="w-full h-full object-cover group-hover:rotate-12 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                  <CardDescription className="text-base">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-accent transition-colors"
                  >
                    Get Started →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features */}
        <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Natural Language</h3>
            <p className="text-sm text-muted-foreground">
              Describe symptoms in your own words, in any language
            </p>
          </div>
          <div className="text-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
            <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
              <AlertCircle className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">Emergency Detection</h3>
            <p className="text-sm text-muted-foreground">
              Identifies urgent conditions requiring immediate care
            </p>
          </div>
          <div className="text-center p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <div className="bg-warning/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
              <Shield className="h-6 w-6 text-warning" />
            </div>
            <h3 className="font-semibold mb-2">Safe Guidance</h3>
            <p className="text-sm text-muted-foreground">
              Evidence-based recommendations with safety first
            </p>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
