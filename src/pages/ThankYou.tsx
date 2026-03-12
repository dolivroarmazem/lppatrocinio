import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="h-20 w-20 text-[hsl(var(--success))]" />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Recebemos sua candidatura!</h1>
        <p className="text-muted-foreground mb-4 font-light">
          Obrigado por se candidatar. Sua inscrição foi registrada com sucesso e em breve nossa equipe entrará em contato com você.
        </p>
        <p className="text-sm text-muted-foreground italic mb-8">
          "Grandes jornadas começam com um único passo. O seu já foi dado."
        </p>
        <Button size="lg" onClick={() => navigate("/")} className="px-8 py-6 font-semibold rounded-full">
          Voltar ao início
        </Button>
      </motion.div>
    </div>
  );
};

export default ThankYou;
