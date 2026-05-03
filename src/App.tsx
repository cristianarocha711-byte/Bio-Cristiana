/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  ExternalLink, 
  Home, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  User, 
  ChevronRight,
  Instagram,
  Linkedin
} from 'lucide-react';
import { useState, useEffect } from 'react';

const WHATSAPP_LINK = "https://wa.me/5547992086733";
const SITE_LINK = "https://christianaimoveis.com.br"; // Placeholder
const VERANO_LINK = "https://christianaimoveis.com.br/verano"; // Placeholder

const Button = ({ href, children, variant = 'ocean', icon: Icon }: { 
  href: string, 
  children: React.ReactNode, 
  variant?: 'ocean' | 'white' | 'black',
  icon?: React.ElementType 
}) => {
  const variants = {
    ocean: "bg-brand-ocean hover:bg-[#005c82] text-white shadow-[#004b6b]/20",
    white: "bg-white hover:bg-gray-100 text-brand-black shadow-white/10",
    black: "bg-brand-black hover:bg-brand-navy text-white border border-white/10"
  };

  return (
    <motion.a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary ${variants[variant]}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {Icon && <Icon className="w-5 h-5" />}
      <span>{children}</span>
      <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
    </motion.a>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      {/* Background with Overlay - Reverted to Full Page */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://i.postimg.cc/4dWjLhkZ/Chat-GPT-Image-3-de-mai-de-2026-09-12-43.png" 
          className="w-full h-full object-cover border-none scale-105 blur-[1px] opacity-70"
          alt="Balneário Camboriú Luxury Coast"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-black/95 via-brand-navy/60 to-brand-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
      </div>

      {/* Header Sticky */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-black/80 backdrop-blur-xl py-3 border-b border-white/5 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-ocean flex items-center justify-center font-bold text-white text-sm shadow-xl shadow-brand-ocean/30">
              CR
            </div>
            <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Christiana Imóveis</span>
          </motion.div>
          <div className="flex gap-4">
            <a href="https://instagram.com" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 pt-32 pb-20 px-6 max-w-lg mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Profile Header */}
          <motion.section variants={itemVariants} className="text-center space-y-6">
            <div className="relative inline-block group">
              <motion.div 
                className="absolute inset-0 bg-brand-teal rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="w-32 h-32 rounded-full border-4 border-brand-black p-1 mx-auto relative z-10 bg-brand-black">
                <img 
                   src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
                   alt="Christiana Rocha"
                   className="w-full h-full object-cover rounded-full border-none shadow-2xl"
                   referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-2 right-4 bg-green-500 w-6 h-6 rounded-full border-4 border-brand-black z-20 shadow-lg" />
            </div>
            
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Christiana Rocha</h1>
              <div className="flex items-center justify-center gap-2 text-brand-teal font-semibold tracking-[0.15em] text-xs uppercase bg-brand-teal/5 py-2 px-4 rounded-full w-fit mx-auto border border-brand-teal/20 backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4" />
                <span>Especialista em Balneário Camboriú</span>
              </div>
              <p className="text-white/50 text-sm max-w-[300px] mx-auto italic font-light">
                “Realizando sonhos, abrindo portas para o futuro”
              </p>
            </div>
          </motion.section>

          {/* Main Buttons */}
          <motion.section variants={itemVariants} className="space-y-4">
            <Button href={WHATSAPP_LINK} icon={MessageCircle}>
              Falar no WhatsApp
            </Button>
            <Button href={SITE_LINK} variant="white" icon={Home}>
              Ver imóveis disponíveis
            </Button>
            <Button href={VERANO_LINK} variant="black" icon={ExternalLink}>
              Conheça o Lançamento VERANO
            </Button>
          </motion.section>

          {/* About Section */}
          <motion.section variants={itemVariants} className="glass-card p-8 rounded-[2rem] space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal/10 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                <User className="w-5 h-5" />
              </div>
              <h2 className="font-bold tracking-tight uppercase text-xs text-brand-teal">Sobre Christiana</h2>
            </div>
            <div className="space-y-5 text-[15px] text-white/80 leading-relaxed">
              <p className="flex gap-4">
                <span className="text-brand-teal font-bold mt-1">
                  <ChevronRight className="w-4 h-4" />
                </span>
                Corretora de imóveis autônoma com foco em exclusividade e alto padrão.
              </p>
              <p className="flex gap-4">
                <span className="text-brand-teal font-bold mt-1">
                  <ChevronRight className="w-4 h-4" />
                </span>
                Especialista estratégica em Balneário Camboriú e litoral catarinense.
              </p>
              <p className="flex gap-4">
                <span className="text-brand-teal font-bold mt-1">
                  <ChevronRight className="w-4 h-4" />
                </span>
                Atendimento consultivo e humanizado para investidores exigentes.
              </p>
            </div>
          </motion.section>

          {/* Region Highlights */}
          <motion.section variants={itemVariants} className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6 rounded-[2rem] space-y-3 hover:bg-white/10 transition-colors cursor-default">
              <TrendingUp className="w-6 h-6 text-brand-teal" />
              <h3 className="font-bold text-sm">Valorização</h3>
              <p className="text-xs text-white/50 leading-relaxed">Investimento sólido no m² mais valorizado do Brasil.</p>
            </div>
            <div className="glass-card p-6 rounded-[2rem] space-y-3 hover:bg-white/10 transition-colors cursor-default">
              <MapPin className="w-6 h-6 text-brand-teal" />
              <h3 className="font-bold text-sm">Estilo de Vida</h3>
              <p className="text-xs text-white/50 leading-relaxed">Viver cercado por luxo, mar e sofisticação urbana.</p>
            </div>
          </motion.section>

          {/* Final CTA */}
          <motion.section variants={itemVariants} className="text-center pt-8 pb-4 space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-display font-bold">Pronto para seu novo cenário?</h2>
              <p className="text-white/50 text-[15px] max-w-xs mx-auto">Tudo começa com uma conversa. Encontre seu imóvel ideal hoje.</p>
            </div>
            
            <motion.a 
              href={WHATSAPP_LINK}
              className="inline-flex items-center gap-3 py-4 px-8 rounded-full border border-brand-teal/30 bg-brand-teal/5 text-brand-teal font-bold hover:bg-brand-teal/10 transition-all font-sans"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Consultoria Gratuita <ChevronRight className="w-4 h-4" />
            </motion.a>

            <div className="flex justify-center gap-6 pt-12">
              <a href="https://linkedin.com" className="text-white/30 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" className="text-white/30 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </motion.section>

          {/* Footer Card */}
          <motion.footer variants={itemVariants} className="text-center opacity-30 text-[10px] uppercase tracking-[0.2em] font-medium pt-12">
             Christiana Rocha | CRECI SC <br/>
             Especialista em Alto Padrão
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
