import { Link } from "react-router-dom";
import { ArrowRight, Check, Activity, Heart, Target, Award, Clock, Users, Calendar, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero3DTherapist from "@/assets/hero-3d-therapist.png";
import metricsDashboard from "@/assets/metrics-dashboard.png";
import dryNeedlingImg from "@/assets/dry-needling-premium.jpg";
import manualTherapyImg from "@/assets/manual-therapy-premium.jpg";
import assessmentImg from "@/assets/assessment-premium.jpg";

const Home = () => {
  const services = [
    {
      title: "Functional Dry Needling",
      description: "Evidence-based technique using thin needles to release muscle tension and trigger points for rapid pain relief.",
      icon: Activity,
      image: dryNeedlingImg,
      badge: "90% Pain Reduction",
    },
    {
      title: "Manual Therapy",
      description: "Hands-on techniques including joint mobilization and soft tissue work to restore movement and reduce pain.",
      icon: Heart,
      image: manualTherapyImg,
      badge: "FDA Certified",
    },
    {
      title: "Thorough Assessment",
      description: "Comprehensive evaluation to identify the root cause of your symptoms and create a personalized treatment plan.",
      icon: Target,
      image: assessmentImg,
      badge: "100% Coverage",
    },
  ];

  const differentiators = [
    "Functional Dry Needling",
    "Manual Therapy",
    "Weekend sessions available",
    "One-on-one care",
    "Thorough assessment to uncover root cause",
    "Customized plan of care for each patient",
    "Focus on Patient Education",
    "Community Involvement",
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      rating: 5,
      text: "The care I received was exceptional. My therapist took the time to understand my injury and created a plan that actually worked. I'm pain-free now!",
    },
    {
      name: "James Rodriguez",
      rating: 5,
      text: "Weekend appointments made it possible for me to get the treatment I needed without missing work. Professional, knowledgeable, and caring staff.",
    },
    {
      name: "Emily Chen",
      rating: 5,
      text: "The functional dry needling technique gave me immediate relief. Combined with exercises and education, I've made remarkable progress.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section - Clean & Professional */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Certified Physical Therapy Experts</span>
              </div>
              
              <h1 className="mb-6 leading-tight">
                <span className="block text-foreground">Recover</span>
                <span className="text-primary text-5xl md:text-6xl lg:text-7xl font-bold">100% of Your</span>
                <span className="block text-foreground">Movement</span>
              </h1>
              
              <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 font-body font-normal max-w-xl">
                <span className="text-primary font-bold">3X Faster</span> with expert therapy
                — Personalized care, evidence-based treatment, compassionate clinicians.
              </h2>

              {/* Metrics Bar */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-card border border-border rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-primary mb-1">90%</div>
                  <div className="text-xs text-muted-foreground">Pain Reduction</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-primary mb-1">3X</div>
                  <div className="text-xs text-muted-foreground">Faster Recovery</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center shadow-sm">
                  <div className="text-3xl font-bold text-primary mb-1">100%</div>
                  <div className="text-xs text-muted-foreground">Mobility Restored</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8">
                    Book a Complimentary Screening
                    <Calendar className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8">
                    See Services
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: 3D Character + Metrics Dashboard */}
            <div className="relative animate-scale-in">
              <div className="relative">
                <img 
                  src={hero3DTherapist} 
                  alt="3D Physical Therapist Character" 
                  className="w-full max-w-md mx-auto animate-float"
                />
                <img 
                  src={metricsDashboard} 
                  alt="Patient Recovery Metrics Dashboard" 
                  className="absolute -bottom-10 -right-10 w-72 rounded-2xl shadow-2xl border-4 border-white hidden lg:block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <Users className="w-12 h-12 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">One-on-One Care</h3>
              <p className="text-sm text-muted-foreground">Personalized attention every session</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <Clock className="w-12 h-12 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Weekend Appointments</h3>
              <p className="text-sm text-muted-foreground">Flexible scheduling for your lifestyle</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <Award className="w-12 h-12 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Complimentary Screenings</h3>
              <p className="text-sm text-muted-foreground">No-cost initial evaluation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="mb-4">
              Our <span className="text-primary">Premium</span> Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive physical therapy services tailored to your unique needs and recovery goals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-2 overflow-hidden group hover:border-primary transition-colors" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">{service.badge}</span>
                  </div>
                </div>
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-3">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/services">
                    <Button variant="ghost" className="text-primary hover:text-primary/90 group">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              Why We're <span className="text-primary">Different</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to exceptional, personalized care sets us apart.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 flex items-start space-x-3 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="font-medium text-sm text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4">
              What Our <span className="text-primary">Patients</span> Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real people who trusted us with their recovery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2">
                <CardHeader>
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-primary fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/90 opacity-90" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-6 text-white">Ready to Start Your Recovery?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Schedule a complimentary screening today and take the first step toward a pain-free life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
                Book a Complimentary Screening
                <Calendar className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:317-734-3430">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8">
                Call 317-734-3430
                <Phone className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;