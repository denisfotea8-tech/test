import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  businessType: z.string().trim().min(1, "Required").max(200),
  projectDetails: z.string().trim().min(10, "At least 10 characters").max(2000),
  budget: z.string().trim().min(1, "Required").max(100),
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: data,
      });

      if (error) throw error;
      
      toast({ title: t.contact.success, description: "I'll get back to you soon." });
      reset();
    } catch (error) {
      toast({ title: "Error", description: t.contact.error, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-glow">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">{t.contact.name} *</Label>
          <Input id="name" {...register("name")} className="bg-secondary" />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">{t.contact.email} *</Label>
          <Input id="email" type="email" {...register("email")} className="bg-secondary" />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessType">{t.contact.businessType} *</Label>
          <Input id="businessType" {...register("businessType")} className="bg-secondary" />
          {errors.businessType && <p className="text-sm text-destructive">{errors.businessType.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectDetails">{t.contact.projectDetails} *</Label>
          <Textarea id="projectDetails" rows={6} {...register("projectDetails")} className="bg-secondary resize-none" />
          {errors.projectDetails && <p className="text-sm text-destructive">{errors.projectDetails.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">{t.contact.budget} *</Label>
          <Input id="budget" {...register("budget")} className="bg-secondary" />
          {errors.budget && <p className="text-sm text-destructive">{errors.budget.message}</p>}
        </div>

        <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} className="w-full">
          {isSubmitting ? t.contact.sending : t.contact.send}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
