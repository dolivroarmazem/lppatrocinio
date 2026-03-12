import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Upload, FileText } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Campo obrigatório").max(100, "Máximo de 100 caracteres"),
  cargo: z.string().min(1, "Selecione um cargo"),
  portfolio: z.string().trim().min(1, "Campo obrigatório").max(500, "Máximo de 500 caracteres"),
  whatsapp: z
    .string()
    .min(1, "Campo obrigatório")
    .transform((val) => val.replace(/\D/g, ""))
    .refine((val) => val.length === 13 && val.startsWith("55"), {
      message: "Digite seu WhatsApp com DDD. Ex: 5511999999999",
    }),
});

type FormData = z.infer<typeof schema>;

const ApplicationForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    setFileError("");
    if (!selected) {
      setFile(null);
      return;
    }
    const validTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!validTypes.includes(selected.type)) {
      setFileError("Envie apenas arquivos PDF, DOC ou DOCX");
      setFile(null);
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setFileError("O arquivo deve ter no máximo 5MB");
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const onSubmit = async (_data: FormData) => {
    if (!file) {
      setFileError("Envie seu currículo");
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    navigate("/obrigado");
  };

  return (
    <section id="formulario" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(36,70%,58%,0.04)_0%,_transparent_60%)]" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg mx-auto relative z-10"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading">Candidate-se agora</h2>
          <p className="text-muted-foreground font-light">
            Preencha os campos abaixo e entraremos em contato em breve.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-card p-6 md:p-8 rounded-xl border border-border backdrop-blur-sm">
          {/* Nome */}
          <div className="space-y-2">
            <Label htmlFor="nome" className="text-sm font-medium">Nome completo</Label>
            <Input id="nome" {...register("nome")} maxLength={100} className="bg-secondary/50" />
            {errors.nome && <p className="text-sm text-destructive">{errors.nome.message}</p>}
          </div>

          {/* Cargo */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Cargo desejado</Label>
            <Select onValueChange={(v) => setValue("cargo", v, { shouldValidate: true })}>
              <SelectTrigger className="bg-secondary/50">
                <SelectValue placeholder="Selecione um cargo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rt">Responsável Técnico (RT)</SelectItem>
                <SelectItem value="designer">Designer</SelectItem>
              </SelectContent>
            </Select>
            {errors.cargo && <p className="text-sm text-destructive">{errors.cargo.message}</p>}
          </div>

          {/* Portfolio */}
          <div className="space-y-2">
            <Label htmlFor="portfolio" className="text-sm font-medium">Instagram / Portfólio</Label>
            <Input
              id="portfolio"
              {...register("portfolio")}
              placeholder="@seuinstagram ou link do portfólio"
              maxLength={500}
              className="bg-secondary/50"
            />
            {errors.portfolio && <p className="text-sm text-destructive">{errors.portfolio.message}</p>}
          </div>

          {/* WhatsApp */}
          <div className="space-y-2">
            <Label htmlFor="whatsapp" className="text-sm font-medium">WhatsApp</Label>
            <Input
              id="whatsapp"
              {...register("whatsapp")}
              placeholder="Ex: 5511999999999"
              maxLength={20}
              className="bg-secondary/50"
            />
            {errors.whatsapp && <p className="text-sm text-destructive">{errors.whatsapp.message}</p>}
          </div>

          {/* Currículo */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Currículo</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-secondary/50 text-sm text-muted-foreground hover:border-primary/50 transition-colors"
            >
              {file ? (
                <>
                  <FileText className="h-4 w-4 text-primary shrink-0" />
                  <span className="truncate text-foreground">{file.name}</span>
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 shrink-0" />
                  <span>Envie seu currículo (PDF, DOC ou DOCX)</span>
                </>
              )}
            </button>
            {fileError && <p className="text-sm text-destructive">{fileError}</p>}
          </div>

          <Button type="submit" className="w-full py-6 text-base font-semibold rounded-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              "Enviar candidatura"
            )}
          </Button>
        </form>
      </motion.div>
    </section>
  );
};

export default ApplicationForm;
