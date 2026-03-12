import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Dark green gradient overlay like Patrocínio site */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(150,30%,6%)] via-[hsl(150,25%,10%,0.95)] to-[hsl(150,30%,8%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(36,70%,58%,0.06)_0%,_transparent_60%)]" />
      
      {/* Subtle texture pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-primary border border-primary/30 rounded-full">
            Vagas Abertas
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 font-heading"
        >
          Faça parte do nosso time.{" "}
          <span className="text-gradient">Construa algo que importa.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto font-light"
        >
          Buscamos talentos que querem crescer, criar e deixar a sua marca.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <Button
            size="lg"
            onClick={scrollToForm}
            className="text-base px-10 py-6 font-semibold rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow"
          >
            Quero me candidatar
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
