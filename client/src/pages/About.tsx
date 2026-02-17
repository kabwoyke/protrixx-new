import { motion } from "framer-motion";
import { Users, Target, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            We are <span className="text-primary">Protrixx</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground leading-relaxed"
          >
            A team of passionate engineers, designers, and data scientists dedicated to solving complex problems through elegant software solutions.
          </motion.p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Unsplash office/team image */}
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
              alt="Team collaboration" 
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-display font-bold">Our Mission</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              At Protrixx, we believe that technology should be an enabler, not a barrier. Our mission is to democratize access to high-end software capabilities for startups and enterprises alike.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Founded in 2023, we've rapidly grown from a garage startup to a full-service agency, helping dozens of clients navigate the digital landscape with confidence.
            </p>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Innovation", desc: "We stay ahead of the curve, constantly exploring new frameworks and methodologies." },
            { icon: Target, title: "Precision", desc: "Attention to detail is in our DNA. We craft pixel-perfect interfaces and robust backends." },
            { icon: Users, title: "Partnership", desc: "We don't just work for you; we work with you as an extension of your team." },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white border border-border shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6">
                <value.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
