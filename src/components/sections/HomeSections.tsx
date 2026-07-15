'use client';

import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import {
  MessageCircle, ChevronDown,
  Heart, BookOpen, Shield, Briefcase, Lightbulb, Sprout,
  Building2, Users, Award, Dumbbell, Palette, HandHeart,
  Star, MapPin, TreePine, ArrowRight, Phone, Mail,
  Calendar, Clock, Filter, Play, Send, CheckCircle2, X,
  GraduationCap, Handshake, Eye, ExternalLink
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '@/components/ui/SocialIcons';
import Button from '@/components/ui/Button';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { siteConfig } from '@/lib/data/site-config';
import { causes } from '@/lib/data/causes';
import { municipalities } from '@/lib/data/municipalities';
import { timelineEntries } from '@/lib/data/timeline';

const HeroScene = lazy(() => import('@/components/3d/HeroScene'));

/* ── Icon map for causes ── */
const causeIcons: Record<string, React.ReactNode> = {
  'Heart': <Heart className="w-7 h-7" />,
  'GraduationCap': <GraduationCap className="w-7 h-7" />,
  'BookOpen': <BookOpen className="w-7 h-7" />,
  'Shield': <Shield className="w-7 h-7" />,
  'Briefcase': <Briefcase className="w-7 h-7" />,
  'Lightbulb': <Lightbulb className="w-7 h-7" />,
  'Rocket': <Lightbulb className="w-7 h-7" />,
  'Sprout': <Sprout className="w-7 h-7" />,
  'Wheat': <Sprout className="w-7 h-7" />,
  'Building2': <Building2 className="w-7 h-7" />,
  'Users': <Users className="w-7 h-7" />,
  'HeartHandshake': <HandHeart className="w-7 h-7" />,
  'Award': <Award className="w-7 h-7" />,
  'Trophy': <Award className="w-7 h-7" />,
  'Dumbbell': <Dumbbell className="w-7 h-7" />,
  'Palette': <Palette className="w-7 h-7" />,
  'Accessibility': <HandHeart className="w-7 h-7" />,
  'BadgeCheck': <Star className="w-7 h-7" />,
  'Star': <Star className="w-7 h-7" />,
  'MapPin': <MapPin className="w-7 h-7" />,
  'TreePine': <TreePine className="w-7 h-7" />,
};

/* ── Fade-in animation wrapper ── */
function FadeIn({ children, delay = 0, className = '' }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 1 — HERO
   ══════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % siteConfig.phrases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1b 0%, #0a1628 50%, #0d1f3a 100%)' }}
    >
      {/* 3D Background */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(26,79,212,0.12) 0%, transparent 70%)' }}
      />
      <div className="absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(ellipse at 70% 60%, rgba(201,168,76,0.08) 0%, transparent 60%)' }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base tracking-[0.2em] uppercase mb-4"
              style={{ color: '#c9a84c' }}
            >
              Uma história perto das pessoas
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] mb-4"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <span className="text-white">Élcio</span>
              <br />
              <span className="gradient-text">Ajuda</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-base md:text-lg font-medium mb-2"
              style={{ color: '#c9a84c' }}
            >
              {siteConfig.role}
            </motion.p>

            {/* Rotating phrase */}
            <div className="h-8 mb-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="text-sm md:text-base italic"
                  style={{ color: 'rgba(240,240,245,0.6)' }}
                >
                  &ldquo;{siteConfig.phrases[phraseIndex]}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
              style={{ color: 'rgba(240,240,245,0.75)' }}
            >
              Um projeto construído com diálogo, presença e compromisso com quem
              vive os desafios e acredita no potencial do nosso estado.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <Button variant="primary" size="lg" href="#quem-e-elcio"
                icon={<ArrowRight className="w-5 h-5" />}>
                Conheça minha história
              </Button>
              <Button variant="secondary" size="lg" href="#contato"
                icon={<MessageCircle className="w-5 h-5" />}>
                Entre em contato
              </Button>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: <InstagramIcon className="w-5 h-5" />, url: 'https://www.instagram.com/elcioajuda', label: 'Instagram' },
                { icon: <MessageCircle className="w-5 h-5" />, url: siteConfig.whatsappUrl, label: 'WhatsApp' },
                { icon: <FacebookIcon className="w-5 h-5" />, url: 'https://facebook.com/elcioajuda', label: 'Facebook' },
                { icon: <YoutubeIcon className="w-5 h-5" />, url: 'https://youtube.com/@elcioajuda', label: 'YouTube' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:border-[#c9a84c]/50 hover:text-[#c9a84c] hover:bg-[#c9a84c]/10"
                >
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Photo + 3D composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative flex justify-center"
          >
            {/* Glow effects behind photo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full animate-pulse-glow"
                style={{ background: 'radial-gradient(circle, rgba(26,79,212,0.2) 0%, transparent 70%)' }}
              />
            </div>
            <div className="absolute top-10 right-10 w-32 h-32 rounded-full animate-float"
              style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)', animationDelay: '1s' }}
            />

            {/* Decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full border border-[#1a4fd4]/20 animate-float"
                style={{ animationDelay: '0.5s' }}
              />
              <div className="absolute w-80 h-80 md:w-[460px] md:h-[460px] rounded-full border border-[#c9a84c]/10 animate-float"
                style={{ animationDelay: '1.5s' }}
              />
            </div>

            {/* Photo */}
            <div className="relative w-72 h-[420px] md:w-80 md:h-[480px] lg:w-96 lg:h-[560px] z-10">
              <Image
                src="/images/elcio-ajuda-hero.png"
                alt="Élcio Ajuda — Pré-candidato a Deputado Estadual por Roraima"
                fill
                className="object-cover object-top rounded-3xl"
                style={{
                  filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.5))',
                  maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                }}
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
              />
            </div>
          </motion.div>
        </div>
      </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(240,240,245,0.4)' }}>
            Conheça essa história
          </span>
          <ChevronDown className="w-5 h-5 animate-scroll" style={{ color: 'rgba(240,240,245,0.4)' }} />
        </motion.div>
      </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 2 — NUMBERS / STATS
   ══════════════════════════════════════════════════════════════════ */
function StatsSection() {
  const stats = [
    { target: 15, label: 'Municípios de Roraima', suffix: '' },
    { target: 0, label: 'Comunidades ouvidas', suffix: '+' },
    { target: 0, label: 'Projetos apoiados', suffix: '' },
    { target: 0, label: 'Anos de atuação', suffix: '' },
  ];

  // Only show stats that have values > 0, or show placeholder text
  const activeStats = stats.filter(s => s.target > 0);

  if (activeStats.length === 0) {
    return (
      <section className="relative py-16 overflow-hidden"
        style={{ background: 'linear-gradient(90deg, #0a1628 0%, #0f1f3d 50%, #0a1628 100%)' }}
      >
        <div className="absolute inset-0 border-t border-b border-white/5" />
        <div className="mx-auto max-w-5xl px-5 text-center">
          <FadeIn>
            <p className="text-lg md:text-xl" style={{ color: 'rgba(240,240,245,0.5)', fontFamily: "'Sora', sans-serif" }}>
              Presença em todos os <span className="text-[#c9a84c] font-semibold">15 municípios</span> de Roraima —
              os números dessa caminhada serão atualizados em breve.
            </p>
          </FadeIn>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 overflow-hidden"
      style={{ background: 'linear-gradient(90deg, #0a1628 0%, #0f1f3d 50%, #0a1628 100%)' }}
    >
      <div className="absolute inset-0 border-t border-b border-white/5" />
      <div className="mx-auto max-w-6xl px-5 grid grid-cols-2 md:grid-cols-4 gap-8">
        {activeStats.map((stat, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <AnimatedCounter
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 3 — ABOUT
   ══════════════════════════════════════════════════════════════════ */
function AboutSection() {
  return (
    <section id="quem-e-elcio" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d1f3a 0%, #0a1628 100%)' }}
    >
      {/* Subtle radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(26,79,212,0.3) 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Photo card */}
          <FadeIn>
            <div className="relative mx-auto lg:mx-0 max-w-md">
              <div className="relative rounded-2xl overflow-hidden"
                style={{
                  boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(26,79,212,0.1)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <Image
                  src="/images/elcio-ajuda-hero.png"
                  alt="Élcio Ajuda"
                  width={500}
                  height={600}
                  className="object-cover w-full"
                />
                <div className="absolute bottom-0 inset-x-0 h-32"
                  style={{ background: 'linear-gradient(to top, #0a1628, transparent)' }}
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border-2 border-[#c9a84c]/20 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full border border-[#1a4fd4]/30 animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </FadeIn>

          {/* Right: Text */}
          <div>
            <FadeIn delay={0.1}>
              <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>
                Conheça o pré-candidato
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Sora', sans-serif" }}>
                Quem é <span className="gradient-text">Élcio Ajuda</span>?
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: 'rgba(240,240,245,0.75)' }}>
                Élcio acredita que a verdadeira representação começa quando alguém
                decide ouvir de perto, compreender os problemas reais e transformar
                necessidades em trabalho. Sua trajetória é marcada pela presença nas
                comunidades, pelo diálogo aberto e pelo compromisso com quem mais
                precisa.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(240,240,245,0.6)' }}>
                Com raízes profundas em Roraima, Élcio construiu sua caminhada perto das pessoas,
                conhecendo de perto as realidades de cada município, cada comunidade. Sua motivação
                para a vida pública nasce da convicção de que é possível fazer mais e melhor
                por nosso estado.
              </p>
            </FadeIn>

            {/* Info placeholders */}
            <FadeIn delay={0.5}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Naturalidade', value: 'Roraima' },
                  { label: 'Atuação', value: 'Pré-candidato' },
                  { label: 'Compromisso', value: 'Roraima inteira' },
                  { label: 'Filosofia', value: 'Presença e diálogo' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-4"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#c9a84c' }}>{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <Button variant="primary" href="#historia" icon={<ArrowRight className="w-5 h-5" />}>
                Conheça a história completa
              </Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 4 — TIMELINE
   ══════════════════════════════════════════════════════════════════ */
function TimelineSection() {
  return (
    <section id="historia" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #060d1b 100%)' }}
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Trajetória</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Uma trajetória construída <span className="gradient-text">com trabalho</span>
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Cada etapa dessa história foi marcada pelo compromisso com as pessoas e com Roraima.
            </p>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, #1a4fd4, #c9a84c, transparent)' }}
          />

          {timelineEntries.map((entry, i) => (
            <FadeIn key={entry.id} delay={i * 0.1}>
              <div className={`relative flex items-start gap-8 mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1.5 mt-6 z-10"
                  style={{
                    background: 'linear-gradient(135deg, #1a4fd4, #c9a84c)',
                    boxShadow: '0 0 20px rgba(26,79,212,0.4)',
                  }}
                />

                {/* Card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                  i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                }`}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
                  }}
                >
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                    style={{ background: 'rgba(26,79,212,0.15)', color: '#1a4fd4' }}
                  >
                    {entry.year}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "'Sora', sans-serif" }}>
                    {entry.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,240,245,0.6)' }}>
                    {entry.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 5 — RORAIMA MAP
   ══════════════════════════════════════════════════════════════════ */
function RoraimaSection() {
  const [activeMunicipio, setActiveMunicipio] = useState<number | null>(null);

  return (
    <section id="roraima" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1b 0%, #0a1628 50%, #060d1b 100%)' }}
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Nosso estado</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Um projeto que olha para <span className="gradient-text">todo Roraima</span>
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Cada município possui suas necessidades, sua força e suas oportunidades.
            </p>
          </div>
        </FadeIn>

        {/* Interactive Map */}
        <FadeIn delay={0.2}>
          <div className="relative mx-auto max-w-4xl">
            {/* 2D fallback map */}
            <div className="relative w-full aspect-[4/5] md:aspect-[3/4] mx-auto max-w-lg">
              {/* Map background */}
              <div className="absolute inset-0 rounded-3xl"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(26,79,212,0.08) 0%, transparent 70%)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              />

              {/* Municipality points */}
              {municipalities.map((m) => (
                <button
                  key={m.id}
                  className="absolute group z-10"
                  style={{
                    left: `${m.x * 100}%`,
                    top: `${(1 - m.y) * 100}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={(e) => { e.stopPropagation(); setActiveMunicipio(activeMunicipio === m.id ? null : m.id); }}
                  aria-label={`Ver informações de ${m.name}`}
                >
                  {/* Point */}
                  <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${
                    m.slug === 'boa-vista'
                      ? 'bg-[#c9a84c] shadow-[0_0_15px_rgba(201,168,76,0.5)]'
                      : activeMunicipio === m.id
                        ? 'bg-[#1a4fd4] shadow-[0_0_15px_rgba(26,79,212,0.6)] scale-125'
                        : 'bg-[#1a4fd4]/70 hover:bg-[#1a4fd4] hover:shadow-[0_0_15px_rgba(26,79,212,0.4)]'
                  }`} />
                  {/* Label */}
                  <span className={`absolute left-1/2 -translate-x-1/2 -top-6 whitespace-nowrap text-[10px] md:text-xs font-medium transition-opacity ${
                    activeMunicipio === m.id || m.slug === 'boa-vista' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                    style={{ color: m.slug === 'boa-vista' ? '#c9a84c' : '#f0f0f5' }}
                  >
                    {m.name}
                  </span>

                  {/* Tooltip */}
                  {activeMunicipio === m.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="absolute left-1/2 -translate-x-1/2 top-8 z-20 w-56 rounded-xl p-4"
                      style={{
                        background: 'rgba(10,22,40,0.95)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                      }}
                    >
                      <h4 className="text-sm font-bold text-white mb-1">{m.name}</h4>
                      <p className="text-xs mb-2" style={{ color: 'rgba(240,240,245,0.5)' }}>
                        Pop. aprox.: {m.population.toLocaleString('pt-BR')} hab.
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(240,240,245,0.6)' }}>
                        {m.description || 'Informações em breve.'}
                      </p>
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 6 — CAUSES
   ══════════════════════════════════════════════════════════════════ */
function CausesSection() {
  const [expandedCause, setExpandedCause] = useState<number | null>(null);

  return (
    <section id="causas" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3a 50%, #0a1628 100%)' }}
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Prioridades</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Ideias que nascem <span className="gradient-text">da realidade</span>
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Áreas prioritárias identificadas a partir da escuta e da presença nas comunidades de Roraima.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {causes.map((cause, i) => (
            <FadeIn key={cause.id} delay={i * 0.05}>
              <button
                onClick={() => setExpandedCause(expandedCause === cause.id ? null : cause.id)}
                className="group w-full text-left rounded-2xl p-5 transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: expandedCause === cause.id
                    ? 'rgba(26,79,212,0.15)'
                    : 'rgba(255,255,255,0.04)',
                  border: expandedCause === cause.id
                    ? '1px solid rgba(26,79,212,0.3)'
                    : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: expandedCause === cause.id
                    ? '0 8px 32px rgba(26,79,212,0.15)'
                    : '0 4px 16px rgba(0,0,0,0.2)',
                }}
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors"
                  style={{
                    background: `rgba(${cause.color === '#1a4fd4' ? '26,79,212' : '201,168,76'}, 0.15)`,
                    color: cause.color || '#1a4fd4',
                  }}
                >
                  {causeIcons[cause.icon] || <Star className="w-7 h-7" />}
                </div>
                <h3 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "'Sora', sans-serif" }}>
                  {cause.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(240,240,245,0.5)' }}>
                  {cause.shortDescription}
                </p>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Expanded cause detail */}
        <AnimatePresence>
          {expandedCause && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden mt-8"
            >
              {(() => {
                const cause = causes.find(c => c.id === expandedCause);
                if (!cause) return null;
                return (
                  <div className="rounded-2xl p-8"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
                        {cause.title}
                      </h3>
                      <button onClick={() => setExpandedCause(null)} className="text-white/50 hover:text-white">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    <p className="text-base leading-relaxed mb-4" style={{ color: 'rgba(240,240,245,0.7)' }}>
                      {cause.shortDescription}
                    </p>
                    <p className="text-sm italic" style={{ color: 'rgba(240,240,245,0.4)' }}>
                      Propostas e caminhos detalhados serão apresentados em breve. Esta é uma área de diálogo e prioridade.
                    </p>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 7 — LISTENING (Escuta da População)
   ══════════════════════════════════════════════════════════════════ */
function ListeningSection() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    nome: '', telefone: '', email: '', municipio: '', bairro: '',
    area: '', descricao: '', consentimento: false, novidades: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 1500);
  };

  const categories = [
    'Saúde', 'Educação', 'Segurança', 'Infraestrutura', 'Transporte',
    'Emprego', 'Agricultura', 'Esporte', 'Cultura', 'Outra',
  ];

  return (
    <section className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #060d1b 100%)' }}
    >
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Escuta ativa</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Roraima fala. <span className="gradient-text">Élcio escuta.</span>
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Conte quais são os principais desafios do seu bairro, município ou comunidade.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          {formState === 'sent' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(45,122,58,0.3)' }}
            >
              <CheckCircle2 className="w-16 h-16 mx-auto mb-6" style={{ color: '#2d7a3a' }} />
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>
                Obrigado por compartilhar sua realidade.
              </h3>
              <p className="text-base" style={{ color: 'rgba(240,240,245,0.6)' }}>
                Toda transformação começa quando alguém decide ouvir.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl p-8 md:p-10"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { name: 'nome', label: 'Seu nome', type: 'text', required: true },
                  { name: 'telefone', label: 'Telefone', type: 'tel', required: false },
                  { name: 'email', label: 'E-mail', type: 'email', required: false },
                  { name: 'municipio', label: 'Município', type: 'text', required: true },
                  { name: 'bairro', label: 'Bairro ou comunidade', type: 'text', required: false },
                ].map(field => (
                  <div key={field.name}>
                    <label htmlFor={`listen-${field.name}`} className="block text-sm font-medium mb-2 text-white/80">
                      {field.label} {field.required && <span className="text-[#c9a84c]">*</span>}
                    </label>
                    <input
                      id={`listen-${field.name}`}
                      type={field.type}
                      required={field.required}
                      value={formData[field.name as keyof typeof formData] as string}
                      onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:ring-2 focus:ring-[#1a4fd4]"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="listen-area" className="block text-sm font-medium mb-2 text-white/80">
                    Área do problema <span className="text-[#c9a84c]">*</span>
                  </label>
                  <select
                    id="listen-area"
                    required
                    value={formData.area}
                    onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                    className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all focus:ring-2 focus:ring-[#1a4fd4]"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <option value="" className="bg-[#0a1628]">Selecione</option>
                    {categories.map(c => (
                      <option key={c} value={c} className="bg-[#0a1628]">{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="listen-descricao" className="block text-sm font-medium mb-2 text-white/80">
                  Descreva o desafio <span className="text-[#c9a84c]">*</span>
                </label>
                <textarea
                  id="listen-descricao"
                  required
                  rows={4}
                  value={formData.descricao}
                  onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))}
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:ring-2 focus:ring-[#1a4fd4] resize-none"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  placeholder="Conte com suas palavras..."
                />
              </div>

              {/* Consent */}
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required checked={formData.consentimento}
                    onChange={(e) => setFormData(prev => ({ ...prev, consentimento: e.target.checked }))}
                    className="mt-1 h-4 w-4 rounded accent-[#1a4fd4]"
                  />
                  <span className="text-xs text-white/60">
                    Concordo com o tratamento dos meus dados conforme a{' '}
                    <a href="/politica-de-privacidade" className="text-[#1a4fd4] underline">Política de Privacidade</a>. *
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={formData.novidades}
                    onChange={(e) => setFormData(prev => ({ ...prev, novidades: e.target.checked }))}
                    className="mt-1 h-4 w-4 rounded accent-[#1a4fd4]"
                  />
                  <span className="text-xs text-white/60">
                    Desejo receber novidades e atualizações (opcional).
                  </span>
                </label>
              </div>

              <Button variant="primary" type="submit" size="lg"
                icon={<Send className="w-5 h-5" />}
                disabled={formState === 'sending'}
              >
                {formState === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
              </Button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 9 — VIDEO MANIFESTO
   ══════════════════════════════════════════════════════════════════ */
function VideoSection() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1b 0%, #0a1628 50%, #060d1b 100%)' }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, rgba(26,79,212,0.15) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 text-center px-5">
        <FadeIn>
          <p className="text-sm tracking-[0.2em] uppercase mb-4" style={{ color: '#c9a84c' }}>Manifesto</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ fontFamily: "'Sora', sans-serif" }}>
            Por que decidi <span className="gradient-text">participar</span>?
          </h2>
          <p className="text-base md:text-lg max-w-xl mx-auto mb-8" style={{ color: 'rgba(240,240,245,0.6)' }}>
            Uma mensagem pessoal sobre o compromisso com Roraima e sua gente.
          </p>

          <button
            onClick={() => setShowVideo(true)}
            className="group flex items-center gap-4 mx-auto px-8 py-4 rounded-2xl transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full transition-all group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #1a4fd4, #2b5fd9)', boxShadow: '0 4px 20px rgba(26,79,212,0.4)' }}
            >
              <Play className="w-6 h-6 text-white ml-1" fill="white" />
            </div>
            <span className="text-lg font-semibold text-white">Assistir à mensagem</span>
          </button>
        </FadeIn>
      </div>

      {/* Video modal placeholder */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)' }}
          >
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-6 right-6 text-white/80 hover:text-white z-10"
              aria-label="Fechar vídeo"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="w-full max-w-4xl aspect-video rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="text-center">
                <Play className="w-16 h-16 mx-auto mb-4 text-white/30" />
                <p className="text-lg text-white/50">Vídeo em produção</p>
                <p className="text-sm text-white/30 mt-2">Em breve, a mensagem estará disponível aqui.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 14 — INSTAGRAM
   ══════════════════════════════════════════════════════════════════ */
function InstagramSection() {
  return (
    <section className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3a 100%)' }}
    >
      <div className="mx-auto max-w-5xl text-center">
        <FadeIn>
          <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Redes sociais</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
            Acompanhe no <span className="gradient-text">Instagram</span>
          </h2>
          <p className="text-base md:text-lg mb-8" style={{ color: 'rgba(240,240,245,0.6)' }}>
            Siga <span className="text-white font-semibold">@elcioajuda</span> para acompanhar
            a caminhada por Roraima em tempo real.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[1,2,3,4].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl animate-pulse"
                style={{
                  background: 'linear-gradient(135deg, rgba(26,79,212,0.1), rgba(201,168,76,0.05))',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <Button
            variant="gold"
            size="lg"
            href="https://www.instagram.com/elcioajuda"
            icon={<InstagramIcon className="w-5 h-5" />}
          >
            Acompanhe no Instagram
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 15 — PARTICIPATE
   ══════════════════════════════════════════════════════════════════ */
function ParticipateSection() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [volunteerSent, setVolunteerSent] = useState(false);

  const options = [
    { id: 'voluntario', label: 'Quero ser voluntário', icon: <Users className="w-6 h-6" /> },
    { id: 'noticias', label: 'Quero receber notícias', icon: <Mail className="w-6 h-6" /> },
    { id: 'reuniao', label: 'Quero organizar uma reunião', icon: <Calendar className="w-6 h-6" /> },
    { id: 'sugestao', label: 'Quero enviar uma sugestão', icon: <Lightbulb className="w-6 h-6" /> },
    { id: 'visita', label: 'Quero convidar Élcio para uma visita', icon: <MapPin className="w-6 h-6" /> },
    { id: 'grupo', label: 'Quero participar de um grupo', icon: <Handshake className="w-6 h-6" /> },
    { id: 'equipe', label: 'Quero falar com a equipe', icon: <Phone className="w-6 h-6" /> },
  ];

  return (
    <section id="participe" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1b 0%, #0a1628 100%)' }}
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Participe</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Faça parte dessa <span className="gradient-text">construção</span>
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Grandes mudanças começam com pessoas dispostas a participar, compartilhar ideias e construir juntas.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {options.map((opt, i) => (
            <FadeIn key={opt.id} delay={i * 0.05}>
              <button
                onClick={() => setSelectedOption(opt.id)}
                className={`w-full flex items-center gap-4 rounded-xl p-5 text-left transition-all duration-300 hover:-translate-y-1 ${
                  selectedOption === opt.id ? 'ring-2 ring-[#1a4fd4]' : ''
                }`}
                style={{
                  background: selectedOption === opt.id ? 'rgba(26,79,212,0.12)' : 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: 'rgba(26,79,212,0.15)', color: '#1a4fd4' }}
                >
                  {opt.icon}
                </div>
                <span className="text-sm font-medium text-white">{opt.label}</span>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Quick volunteer form */}
        <AnimatePresence>
          {selectedOption && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              {volunteerSent ? (
                <div className="text-center py-12 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(45,122,58,0.3)' }}
                >
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-4" style={{ color: '#2d7a3a' }} />
                  <p className="text-xl font-bold text-white mb-2">Recebemos sua mensagem!</p>
                  <p className="text-sm" style={{ color: 'rgba(240,240,245,0.6)' }}>
                    A equipe entrará em contato em breve.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setVolunteerSent(true); }}
                  className="rounded-2xl p-8 space-y-5"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">
                      {options.find(o => o.id === selectedOption)?.label}
                    </h3>
                    <button onClick={() => setSelectedOption(null)} className="text-white/40 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['Nome *', 'Telefone *', 'E-mail', 'Município *'].map(field => (
                      <div key={field}>
                        <label className="block text-sm font-medium mb-1.5 text-white/70">{field}</label>
                        <input
                          type={field === 'E-mail' ? 'email' : 'text'}
                          required={field.includes('*')}
                          className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#1a4fd4]"
                          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-white/70">Mensagem</label>
                    <textarea rows={3}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#1a4fd4] resize-none"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#1a4fd4]" />
                    <span className="text-xs text-white/60">
                      Concordo com a <a href="/politica-de-privacidade" className="text-[#1a4fd4] underline">Política de Privacidade</a>. *
                    </span>
                  </label>
                  <Button variant="primary" type="submit" icon={<Send className="w-5 h-5" />}>
                    Enviar
                  </Button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   SECTION 16 — CONTACT
   ══════════════════════════════════════════════════════════════════ */
function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contato" className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0d1f3a 100%)' }}
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.2em] uppercase mb-3" style={{ color: '#c9a84c' }}>Contato</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>
              Vamos <span className="gradient-text">conversar</span>?
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Envie sua mensagem, apresente uma ideia ou conte o que sua comunidade precisa.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Quick actions */}
          <FadeIn delay={0.1} className="lg:col-span-2 space-y-4">
            {[
              { label: 'Conversar pelo WhatsApp', icon: <MessageCircle className="w-5 h-5" />, href: siteConfig.whatsappUrl, color: '#25D366' },
              { label: 'Seguir no Instagram', icon: <InstagramIcon className="w-5 h-5" />, href: 'https://www.instagram.com/elcioajuda', color: '#E4405F' },
              { label: 'Enviar e-mail', icon: <Mail className="w-5 h-5" />, href: `mailto:${siteConfig.contact.email}`, color: '#1a4fd4' },
            ].map(action => (
              <a
                key={action.label}
                href={action.href}
                target={action.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: `${action.color}20`, color: action.color }}
                >
                  {action.icon}
                </div>
                <span className="text-sm font-medium text-white">{action.label}</span>
                <ArrowRight className="w-4 h-4 text-white/30 ml-auto" />
              </a>
            ))}

            <div className="rounded-xl p-5 mt-6"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <p className="text-xs text-white/40 mb-2">Informações de contato</p>
              <p className="text-sm text-white/70 mb-1">📧 {siteConfig.contact.email}</p>
              <p className="text-sm text-white/70 mb-1">📱 {siteConfig.contact.phone}</p>
              <p className="text-sm text-white/70">📍 {siteConfig.contact.city} — {siteConfig.contact.state}</p>
            </div>
          </FadeIn>

          {/* Contact form */}
          <FadeIn delay={0.2} className="lg:col-span-3">
            {sent ? (
              <div className="text-center py-16 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(45,122,58,0.3)' }}
              >
                <CheckCircle2 className="w-16 h-16 mx-auto mb-6" style={{ color: '#2d7a3a' }} />
                <h3 className="text-2xl font-bold text-white mb-3">Mensagem enviada!</h3>
                <p className="text-base" style={{ color: 'rgba(240,240,245,0.6)' }}>
                  Obrigado pelo contato. Retornaremos em breve.
                </p>
                <button onClick={() => setSent(false)} className="mt-4 text-sm text-[#1a4fd4] underline">
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-5 rounded-2xl p-8"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'nome', label: 'Nome', type: 'text', required: true },
                    { name: 'telefone', label: 'Telefone', type: 'tel', required: false },
                    { name: 'email', label: 'E-mail', type: 'email', required: true },
                    { name: 'municipio', label: 'Município', type: 'text', required: false },
                  ].map(f => (
                    <div key={f.name}>
                      <label htmlFor={`contact-${f.name}`} className="block text-sm font-medium mb-1.5 text-white/70">
                        {f.label} {f.required && <span className="text-[#c9a84c]">*</span>}
                      </label>
                      <input
                        id={`contact-${f.name}`}
                        type={f.type}
                        required={f.required}
                        className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#1a4fd4]"
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="contact-assunto" className="block text-sm font-medium mb-1.5 text-white/70">
                    Assunto <span className="text-[#c9a84c]">*</span>
                  </label>
                  <input
                    id="contact-assunto"
                    type="text"
                    required
                    className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#1a4fd4]"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                </div>

                <div>
                  <label htmlFor="contact-mensagem" className="block text-sm font-medium mb-1.5 text-white/70">
                    Mensagem <span className="text-[#c9a84c]">*</span>
                  </label>
                  <textarea
                    id="contact-mensagem"
                    required
                    rows={4}
                    className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#1a4fd4] resize-none"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#1a4fd4]" />
                  <span className="text-xs text-white/60">
                    Concordo com o tratamento dos dados conforme a{' '}
                    <a href="/politica-de-privacidade" className="text-[#1a4fd4] underline">Política de Privacidade</a>. *
                  </span>
                </label>

                <Button variant="primary" type="submit" size="lg" icon={<Send className="w-5 h-5" />}>
                  Enviar mensagem
                </Button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════
   EXPORT ALL SECTIONS
   ══════════════════════════════════════════════════════════════════ */
export {
  HeroSection,
  StatsSection,
  AboutSection,
  TimelineSection,
  RoraimaSection,
  CausesSection,
  ListeningSection,
  VideoSection,
  InstagramSection,
  ParticipateSection,
  ContactSection,
};
