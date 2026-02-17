import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Code2, Smartphone, Database, Cpu, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "web",
      title: "Web Development",
      icon: Code2,
      description: "Custom web applications built for speed, SEO, and scalability.",
      details: ["React & Next.js SPAs", "E-commerce Solutions", "Progressive Web Apps (PWA)", "CMS Integration"],
      color: "bg-blue-500",
      // Unsplash code/screen image
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop"
    },
    {
      id: "mobile",
      title: "Mobile App Development",
      icon: Smartphone,
      description: "Native-like experiences for iOS and Android using modern frameworks.",
      details: ["React Native Development", "iOS & Android", "App Store Optimization", "Offline-first Architecture"],
      color: "bg-indigo-500",
      // Unsplash phone image
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop"
    },
    {
      id: "scraping",
      title: "Web Scraping & Data",
      icon: Database,
      description: "Turn the messy web into structured data for your business intelligence.",
      details: ["Automated ETL Pipelines", "Price Monitoring", "Lead Generation", "Market Analysis"],
      color: "bg-emerald-500",
      // Unsplash data image
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
    },
    {
      id: "ml",
      title: "Machine Learning",
      icon: Cpu,
      description: "Harness the power of AI to automate decisions and predict trends.",
      details: ["Predictive Analytics", "NLP & Chatbots", "Computer Vision", "Recommendation Engines"],
      color: "bg-purple-500",
      // Unsplash ai/brain image
      image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=500&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Our Expertise
          </motion.h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive technology services tailored to your unique business challenges.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}
            >
              <div className="flex-1 space-y-6">
                <div className={`inline-flex p-3 rounded-xl ${service.color} text-white shadow-lg`}>
                  <service.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-display font-bold">{service.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-center text-sm font-medium text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Link href="/contact">
                    <Button variant="outline" className="group">
                      Consult on {service.title}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
