import { Link } from "react-router-dom";
import { ArrowRight, Award, Heart, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import therapist1Img from "@/assets/therapist-1.jpg";
import therapist2Img from "@/assets/therapist-2.jpg";

const About = () => {
  const team = [
    {
      name: "Dr. Sarah Mitchell, PT, DPT",
      title: "Owner & Clinical Director",
      image: therapist1Img,
      credentials: "Doctor of Physical Therapy, Certified Functional Dry Needling Practitioner",
      bio: "Dr. Mitchell founded Cloud 9 Physical Therapy with a vision to provide truly personalized, evidence-based care in Indianapolis. With over 12 years of clinical experience, she specializes in manual therapy, functional dry needling, and complex chronic pain conditions. Sarah completed her Doctor of Physical Therapy degree at Indiana University and pursued advanced certifications in orthopedic manual therapy and dry needling. Her treatment philosophy centers on thorough assessment, patient education, and empowering individuals to take control of their recovery. When not in the clinic, Sarah enjoys trail running, practicing yoga, and volunteering with local youth sports programs.",
    },
    {
      name: "Dr. Michael Chen, PT, DPT, OCS",
      title: "Senior Physical Therapist",
      image: therapist2Img,
      credentials: "Doctor of Physical Therapy, Board-Certified Orthopedic Clinical Specialist",
      bio: "Dr. Chen brings extensive expertise in sports rehabilitation and orthopedic physical therapy to the Cloud 9 team. As a Board-Certified Orthopedic Clinical Specialist—a distinction held by fewer than 6% of physical therapists—Michael demonstrates exceptional clinical competency and commitment to excellence. He has worked with high-level athletes, weekend warriors, and everyone in between, helping them return to the activities they love. Michael earned his doctorate from Northwestern University and completed his orthopedic residency at a premier sports medicine facility. His approach combines cutting-edge manual therapy techniques with functional movement training and performance optimization strategies. Outside the clinic, Michael coaches high school basketball and competes in triathlons.",
    },
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and genuine concern for their wellbeing and recovery goals.",
    },
    {
      icon: Target,
      title: "Evidence-Based Practice",
      description: "Our treatments are grounded in current research and proven clinical outcomes, never trends or gimmicks.",
    },
    {
      icon: Users,
      title: "Patient Partnership",
      description: "We believe in collaborative care where patients are educated partners in their recovery, not passive recipients.",
    },
    {
      icon: Award,
      title: "Clinical Excellence",
      description: "We pursue ongoing education, advanced certifications, and continuous improvement in our clinical skills.",
    },
  ];

  const faqs = [
    {
      question: "Do I need a referral to schedule an appointment?",
      answer: "Indiana allows direct access to physical therapy, meaning you can schedule an appointment without a physician referral. However, some insurance plans require a referral for coverage. We recommend checking with your insurance provider. If you have questions about your specific situation, our staff is happy to help clarify.",
    },
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring a valid photo ID, your insurance card(s), a list of current medications, any relevant imaging reports (X-rays, MRIs, etc.), and comfortable clothing that allows access to the area we'll be treating. Arrive 10-15 minutes early to complete initial paperwork, or fill out forms online before your visit.",
    },
    {
      question: "How long are treatment sessions?",
      answer: "Initial evaluations typically last 60-75 minutes, allowing time for comprehensive assessment, examination, and beginning treatment. Follow-up sessions are 45-60 minutes of one-on-one care with your therapist. Session length may vary based on your specific treatment needs and insurance coverage.",
    },
    {
      question: "How many sessions will I need?",
      answer: "Treatment duration varies significantly based on your condition, severity, overall health, and individual response to therapy. Many patients see meaningful improvement within 4-6 visits. Complex or chronic conditions may require 8-12 sessions. We'll provide an estimated treatment plan after your initial evaluation and regularly reassess your progress.",
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, we accept most major insurance plans. We're in-network with many carriers and can provide out-of-network billing for others. Our staff will verify your benefits before your first visit and provide an estimate of your out-of-pocket costs. We also offer competitive self-pay rates for those without insurance or who prefer not to use insurance.",
    },
    {
      question: "What's the difference between physical therapy and massage?",
      answer: "While both involve hands-on treatment, physical therapy focuses on diagnosing and treating movement dysfunction, pain, and functional limitations through evidence-based interventions. Treatment includes not just manual therapy, but also therapeutic exercise, movement re-education, and patient education aimed at long-term resolution. Physical therapists are doctorate-level healthcare providers with extensive training in anatomy, biomechanics, and pathology.",
    },
    {
      question: "Can you help with chronic pain I've had for years?",
      answer: "Absolutely. Many of our patients come to us after struggling with chronic pain for months or years. Our thorough assessment process often identifies underlying issues that haven't been addressed. We use a multifaceted approach combining manual therapy, dry needling, exercise, and education to help break the chronic pain cycle. While results vary, many chronic pain patients experience significant improvement.",
    },
    {
      question: "Are weekend appointments really available?",
      answer: "Yes! We understand that weekday appointments don't work for everyone. We offer Saturday and Sunday appointments by scheduling. Call us at 317-734-3430 to book a weekend slot that fits your schedule.",
    },
    {
      question: "What is a complimentary screening?",
      answer: "A complimentary screening is a brief, no-cost consultation (typically 15-20 minutes) where one of our therapists evaluates your condition, answers questions, and determines if physical therapy is appropriate for you. There's no obligation—it's simply an opportunity to meet us, tour our facility, and get expert input on your situation. To schedule your complimentary screening, call us or use our online booking system.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">About Cloud 9 Physical Therapy</h1>
            <p className="text-xl text-muted-foreground">
              Founded on the belief that exceptional physical therapy requires time, expertise, and genuine partnership 
              between therapist and patient. We're committed to helping Indianapolis residents move better, feel better, and live better.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Updated Layout */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 lg:order-1">
              <img 
                src={therapist1Img} 
                alt="Our Clinic" 
                className="rounded-xl shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-6 text-primary">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                To provide Indianapolis and surrounding communities with the highest quality, evidence-based physical therapy care 
                delivered with compassion, expertise, and unwavering commitment to each patient's goals. We strive to not just treat 
                symptoms, but to identify and address root causes, empowering our patients with knowledge and skills for lifelong wellness.
              </p>
              <Button className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white">
                Learn More About Our Approach
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-primary">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Physical therapy is both science and art. The science comes from understanding anatomy, biomechanics, pain science, 
                and treatment evidence. The art emerges from clinical experience, careful observation, and the therapeutic relationship 
                we build with each patient.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We reject the "one-size-fits-all" approach common in high-volume clinics. Instead, we invest significant time in 
                understanding your unique history, current limitations, and future goals. This thorough foundation allows us to 
                create truly personalized treatment plans that address your specific needs.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Education is central to everything we do. An informed patient is an empowered patient. We take time to explain 
                what's happening in your body, why certain treatments are beneficial, and how you can actively participate in 
                your recovery. You'll never leave a session confused about your condition or treatment plan.
              </p>
            </div>
            <div>
              <img 
                src={therapist2Img} 
                alt="Our Philosophy" 
                className="rounded-xl shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-primary">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide every interaction, every treatment decision, and every aspect of care at Cloud 9.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-2 text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-primary">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-primary">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our physical therapists combine advanced clinical training with genuine passion for helping people recover and thrive.
            </p>
          </div>
          <div className="max-w-5xl mx-auto space-y-12">
            {team.map((member, index) => (
              <Card key={index} className="border-2 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="grid md:grid-cols-[300px,1fr] gap-6">
                  <div className="h-80 md:h-auto overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-display font-semibold mb-2 text-primary">{member.name}</h3>
                    <p className="text-lg text-secondary font-medium mb-2">{member.title}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.credentials}</p>
                    <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4 text-primary">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Get answers to common questions about our services, appointments, and what to expect.
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border-2 rounded-xl px-6 bg-card hover:border-secondary transition-colors">
                  <AccordionTrigger className="text-left hover:no-underline text-primary">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Community Involvement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6 text-primary">Community Involvement</h2>
            <div className="space-y-4 text-lg text-muted-foreground mb-8">
              <p>
                Cloud 9 is proud to serve the Indianapolis community beyond our clinic walls. We regularly provide injury prevention 
                workshops for local schools, ergonomic consultations for area businesses, and movement screenings for youth sports organizations.
              </p>
              <p>
                Our therapists volunteer at community health fairs, speak at fitness facilities and running clubs, and partner with 
                local physicians to promote conservative, evidence-based approaches to musculoskeletal care.
              </p>
              <p className="font-semibold text-primary">
                Interested in having our team present at your organization? Contact us to discuss community education opportunities.
              </p>
            </div>
            <Button className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Experience the Cloud 9 Difference</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            We'd love to be part of your recovery journey. Schedule your complimentary screening today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
                Book Complimentary Screening
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:317-734-3430">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8">
                Call 317-734-3430
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
