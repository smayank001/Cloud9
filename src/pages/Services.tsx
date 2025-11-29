import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Heart, Target, Activity, Award, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dryNeedlingImg from "@/assets/dry-needling-premium.jpg";
import manualTherapyImg from "@/assets/manual-therapy-premium.jpg";
import assessmentImg from "@/assets/assessment-premium.jpg";
import clinicImg from "@/assets/clinic-premium.jpg";
import oneOnOneImg from "@/assets/one-on-one-premium.jpg";

const Services = () => {
  const services = [
    {
      title: "Physical Therapy Consultation",
      description: "Comprehensive evaluation to assess your condition and develop a personalized treatment plan.",
      image: assessmentImg,
      benefits: [
        "Thorough movement analysis",
        "Personalized treatment plan",
        "Goal setting and timeline",
        "Education on your condition"
      ]
    },
    {
      title: "Dry Needling Therapy",
      description: "Evidence-based technique using thin needles to release muscle tension and trigger points.",
      image: dryNeedlingImg,
      benefits: [
        "Immediate pain relief",
        "Improved muscle function",
        "Reduced inflammation",
        "Enhanced recovery"
      ]
    },
    {
      title: "Spine Mobilization",
      description: "Specialized manual therapy techniques to improve spinal mobility and reduce pain.",
      image: manualTherapyImg,
      benefits: [
        "Improved joint mobility",
        "Reduced stiffness",
        "Pain reduction",
        "Better posture"
      ]
    },
    {
      title: "Sports Injury Rehabilitation",
      description: "Targeted rehabilitation program to help athletes recover and return to their sport.",
      image: oneOnOneImg,
      benefits: [
        "Sport-specific training",
        "Injury prevention strategies",
        "Performance optimization",
        "Gradual return to activity"
      ]
    },
    {
      title: "Manual Therapy",
      description: "Hands-on techniques including joint mobilization and soft tissue work.",
      image: manualTherapyImg,
      benefits: [
        "Pain reduction",
        "Improved mobility",
        "Enhanced tissue healing",
        "Personalized approach"
      ]
    },
    {
      title: "Post-Surgery Recovery",
      description: "Specialized rehabilitation to help you regain strength and function after surgery.",
      image: clinicImg,
      benefits: [
        "Safe recovery progression",
        "Scar tissue management",
        "Strength rebuilding",
        "Return to daily activities"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 text-primary">Our Professional Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive physical therapy services delivered with expertise and personalized care. 
              Our certified therapists use evidence-based approaches to help you recover and thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="border-2 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Book This Service
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-primary">Why Choose Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence ensures you receive the highest quality care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Certified Experts</h3>
              <p className="text-muted-foreground">
                Our therapists hold advanced certifications and stay current with the latest evidence-based practices.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Personalized Care</h3>
              <p className="text-muted-foreground">
                Every treatment plan is tailored to your unique needs, goals, and lifestyle.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Results Focused</h3>
              <p className="text-muted-foreground">
                We measure success by your outcomes, not just the number of sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary/10 to-primary/5 p-12 rounded-xl">
            <h2 className="mb-6 text-primary">Ready to Start Your Recovery?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule a complimentary consultation to discuss your needs and create a personalized treatment plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8">
                  Book Consultation
                  <Calendar className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;