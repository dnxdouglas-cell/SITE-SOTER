import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Wrench, ShieldCheck, Clock, CheckCircle2, ArrowRight, Menu, X, Building2, Factory, Leaf, BadgeCheck, ChevronRight, Sparkles, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

/**
 * Soter Climatização — Landing Page (Single-file React component)
 *
 * ✔ Layout responsivo
 * ✔ Paleta corporativa (azuis/brancos)
 * ✔ Seções principais: Hero, Serviços, Segmentos, Diferenciais, Processos, Clientes, Cobertura, CTA, Contato, Rodapé
 * ✔ Animações suaves (framer-motion)
 * ✔ Formulário com validação e fetch POST (substituir endpoint)
 * ✔ Acessibilidade (aria-labels, rótulos, contraste)
 *
 * Integração do formulário:
 * - Backend próprio: aponte o fetch para "/api/contact" no seu projeto.
 * - Alternativa rápida sem backend: use FormSubmit (https://formsubmit.co) e troque a URL do fetch.
 * - Outras opções: Resend, AWS SES, SendGrid.
 */

export default function SoterSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <SiteHeader onNav={scrollTo} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero onCta={() => scrollTo("contato")} />
        <Spacing />
        <Servicos />
        <Spacing />
        <Segmentos />
        <Spacing />
        <Diferenciais />
        <Spacing />
        <Processo />
        <Spacing />
        <Clientes />
        <Spacing />
        <Cobertura />
        <Spacing />
        <Cta onCta={() => scrollTo("contato")} />
        <Spacing />
        <Contato />
        <Spacing size="lg" />
      </main>
      <Rodape />
    </div>
  );
}

function Spacing({ size = "md" }) {
  const map = { xs: "py-6", sm: "py-10", md: "py-16", lg: "py-24" };
  return <div className={map[size]} />;
}

function SiteHeader({ onNav, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="sr-only">Soter Climatização</span>
          <Badge variant="secondary" className="hidden sm:inline-flex text-sky-800 bg-sky-50 border-sky-200">24h</Badge>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {[
            ["Serviços", "servicos"],
            ["Segmentos", "segmentos"],
            ["Diferenciais", "diferenciais"],
            ["Processo", "processo"],
            ["Clientes", "clientes"],
            ["Cobertura", "cobertura"],
            ["Contato", "contato"],
          ].map(([label, id]) => (
            <button key={id} onClick={() => onNav(id)} className="hover:text-sky-700 transition-colors">
              {label}
            </button>
          ))}
          <Button onClick={() => onNav("contato")} className="bg-sky-700 hover:bg-sky-800">Solicitar orçamento</Button>
        </nav>
        <button className="md:hidden" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-4 grid gap-3">
            {[
              ["Serviços", "servicos"],
              ["Segmentos", "segmentos"],
              ["Diferenciais", "diferenciais"],
              ["Processo", "processo"],
              ["Clientes", "clientes"],
              ["Cobertura", "cobertura"],
              ["Contato", "contato"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => onNav(id)} className="text-left py-2">
                {label}
              </button>
            ))}
            <Button onClick={() => onNav("contato")} className="bg-sky-700 hover:bg-sky-800">Solicitar orçamento</Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="size-9 rounded-xl bg-sky-700 grid place-items-center shadow-sm">
        <Sparkles className="text-white" />
      </div>
      <div className="font-semibold leading-tight">
        <div className="text-sky-800">Soter</div>
        <div className="text-xs text-slate-500 uppercase tracking-wide">Climatização</div>
      </div>
    </div>
  );
}

function Hero({ onCta }) {
  return (
    <section className="grid lg:grid-cols-2 gap-8 lg:gap-12 pt-10" aria-labelledby="hero-title">
      <div className="flex flex-col justify-center">
        <motion.h1 id="hero-title" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
          Especialistas em climatização industrial e comercial
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-4 text-slate-600 text-lg">
          Projetos, instalação, manutenção e PMOC com foco em eficiência energética, segurança e continuidade operacional.
        </motion.p>
        <div className="mt-6 flex gap-3">
          <Button onClick={onCta} className="bg-sky-700 hover:bg-sky-800">Solicitar orçamento <ArrowRight className="ml-2 size-4" /></Button>
          <a href="#servicos" onClick={(e) => { e.preventDefault(); document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" }); }} className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50">
            Ver serviços
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-sky-700"/> Garantia estendida</span>
          <span className="inline-flex items-center gap-2"><Clock className="size-4 text-sky-700"/> Atendimento 24h</span>
          <span className="inline-flex items-center gap-2"><BadgeCheck className="size-4 text-sky-700"/> Equipe própria</span>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
        <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-sky-100 via-white to-slate-100 grid place-items-center">
          {/* Substitua por imagem real do portfólio */}
          <svg viewBox="0 0 400 300" className="w-full h-full">
            <defs>
              <linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#bae6fd" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#a)" />
            <g fill="#0ea5e9" opacity="0.6">
              <circle cx="60" cy="60" r="28" />
              <rect x="160" y="40" width="180" height="120" rx="12" />
              <rect x="60" y="190" width="220" height="70" rx="12" />
            </g>
          </svg>
        </div>
        <div className="absolute -bottom-6 left-6 right-6 grid md:grid-cols-3 gap-3">
          {[
            ["+500", "equipamentos instalados"],
            ["+200", "contratos de manutenção"],
            ["99,3%", "SLAs atendidos"],
          ].map(([kpi, label]) => (
            <Card key={label} className="shadow-lg">
              <CardContent className="py-4 px-5">
                <div className="text-2xl font-bold text-slate-900">{kpi}</div>
                <div className="text-slate-600 text-sm">{label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Servicos() {
  const items = [
    { icon: <Wrench />, title: "Instalação de sistemas", desc: "VRF/VRV, Split, Chillers, Self-Contained e exaustão industrial." },
    { icon: <ShieldCheck />, title: "Manutenção & PMOC", desc: "Planos preventivos e corretivos conforme NR e Portaria 3.523." },
    { icon: <Leaf />, title: "Eficiência energética", desc: "Retrofit, automação e otimização de consumo com ROI claro." },
    { icon: <Cpu />, title: "Automação & BMS", desc: "Integração com sensores, telemetria e controle centralizado." },
  ];
  return (
    <section id="servicos" aria-labelledby="servicos-title">
      <div className="flex items-end justify-between mb-6">
        <h2 id="servicos-title" className="text-2xl sm:text-3xl font-bold">Serviços</h2>
        <a href="#contato" onClick={(e) => { e.preventDefault(); document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }); }} className="text-sky-700 inline-flex items-center gap-1">
          Fale com um especialista <ChevronRight className="size-4"/>
        </a>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it) => (
          <Card key={it.title} className="hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="size-10 rounded-xl bg-sky-100 text-sky-800 grid place-items-center">{it.icon}</div>
              <CardTitle className="mt-2 text-lg">{it.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">{it.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Segmentos() {
  const items = [
    { icon: <Building2 />, title: "Corporativo & Office" },
    { icon: <Factory />, title: "Indústria & Logística" },
    { icon: <MapPin />, title: "Varejo & Shoppings" },
    { icon: <ShieldCheck />, title: "Saúde & Labs" },
  ];
  return (
    <section id="segmentos" aria-labelledby="segmentos-title">
      <h2 id="segmentos-title" className="text-2xl sm:text-3xl font-bold mb-6">Segmentos atendidos</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((it) => (
          <Card key={it.title} className="border-slate-200">
            <CardContent className="py-6 flex items-center gap-3">
              <div className="size-10 rounded-xl bg-slate-100 grid place-items-center text-sky-800">{it.icon}</div>
              <div className="font-medium">{it.title}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Diferenciais() {
  const items = [
    { title: "Equipe própria", desc: "Técnicos certificados e treinados continuamente." },
    { title: "Atendimento 24h", desc: "Suporte em regime de plantão para operações críticas." },
    { title: "Garantia estendida", desc: "Cobertura ampliada em projetos e instalações." },
    { title: "Cobertura nacional", desc: "Atuação em diversos estados com logística eficaz." },
  ];
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-title">
      <h2 id="diferenciais-title" className="text-2xl sm:text-3xl font-bold mb-6">Por que escolher a Soter</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="py-6 px-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-sky-700 mt-1" />
                  <div>
                    <div className="font-semibold">{it.title}</div>
                    <div className="text-slate-600">{it.desc}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Processo() {
  const steps = [
    { step: 1, title: "Diagnóstico", desc: "Visita técnica e levantamento de requisitos." },
    { step: 2, title: "Projeto", desc: "Dimensionamento, memorial descritivo e cronograma." },
    { step: 3, title: "Implantação", desc: "Instalação, comissionamento e startup." },
    { step: 4, title: "Operação & PMOC", desc: "Planos preventivos e corretivos com KPIs." },
  ];
  return (
    <section id="processo" aria-labelledby="processo-title">
      <h2 id="processo-title" className="text-2xl sm:text-3xl font-bold mb-6">Como trabalhamos</h2>
      <div className="grid md:grid-cols-4 gap-4">
        {steps.map((s) => (
          <Card key={s.step}>
            <CardHeader>
              <Badge className="w-fit bg-sky-700 hover:bg-sky-700">Etapa {s.step}</Badge>
              <CardTitle className="mt-2 text-lg">{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-600">{s.desc}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Clientes() {
  const logos = ["ACME", "GLASSCO", "MEGASTORE", "NACIONAL", "LABPLUS", "HIPERLOG"];
  return (
    <section id="clientes" aria-labelledby="clientes-title">
      <h2 id="clientes-title" className="text-2xl sm:text-3xl font-bold mb-6">Alguns clientes</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {logos.map((name) => (
          <div key={name} className="aspect-[3/2] rounded-2xl border border-slate-200 bg-white grid place-items-center text-slate-400 text-sm">
            {/* Substituir por marcas reais */}
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}

function Cobertura() {
  const estados = useMemo(() => ([
    { uf: "RJ", nome: "Rio de Janeiro" },
    { uf: "SP", nome: "São Paulo" },
    { uf: "AM", nome: "Manaus" },
    { uf: "MG", nome: "Minas Gerais" },
    { uf: "RS", nome: "Rio Grande do Sul" },
  ]), []);

  return (
    <section id="cobertura" aria-labelledby="cobertura-title">
      <h2 id="cobertura-title" className="text-2xl sm:text-3xl font-bold mb-6">Cobertura nacional</h2>
      <div className="grid lg:grid-cols-2 gap-6 items-center">
        <Card>
          <CardContent className="p-6">
            <MapaBrasil destaque={estados.map(e => e.uf)} />
          </CardContent>
        </Card>
        <div className="grid gap-3">
          {estados.map((e) => (
            <div key={e.uf} className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-sky-700" />
              <div className="font-medium">{e.nome}</div>
            </div>
          ))}
          <p className="text-slate-600 mt-2">Atendemos projetos em todo o território nacional via rede de logística e equipes móveis.</p>
        </div>
      </div>
    </section>
  );
}

function MapaBrasil({ destaque = [] }) {
  // Mapa simplificado (SVG). "destaque" recebe UFs em destaque.
  const active = new Set(destaque);
  const uf = (code) => active.has(code) ? "fill-sky-300 stroke-sky-700" : "fill-slate-100 stroke-slate-300";
  return (
    <svg viewBox="0 0 800 720" className="w-full h-auto" role="img" aria-label="Mapa do Brasil com estados atendidos">
      <title>Mapa do Brasil</title>
      {/* Mapa minimal; traços ilustrativos */}
      <rect x="0" y="0" width="800" height="720" rx="24" className="fill-white" />
      {/* RS */}
      <path className={`${uf("RS")} stroke-[2]`} d="M510,620 l80,10 l-20,40 l-70,-10 z"/>
      {/* SP */}
      <path className={`${uf("SP")} stroke-[2]`} d="M560,540 l80,0 l10,40 l-70,30 l-40,-30 z" />
      {/* RJ */}
      <path className={`${uf("RJ")} stroke-[2]`} d="M660,560 l40,10 l-10,30 l-40,10 l-10,-20 z" />
      {/* MG */}
      <path className={`${uf("MG")} stroke-[2]`} d="M560,460 l120,10 l20,80 l-90,30 l-50,-20 z" />
      {/* AM (Manaus) */}
      <path className={`${uf("AM")} stroke-[2]`} d="M120,220 l180,-20 l40,80 l-160,40 l-70,-40 z" />
      {/* Moldura */}
      <rect x="10" y="10" width="780" height="700" rx="20" className="fill-none stroke-slate-200" />
    </svg>
  );
}

function Cta({ onCta }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 to-sky-600 text-white p-8">
      <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 id="cta-title" className="text-2xl sm:text-3xl font-bold">Precisa de um projeto ou manutenção?</h2>
        <p className="mt-2 text-sky-50">Receba um orçamento com diagnóstico inicial gratuito.</p>
        <div className="mt-4">
          <Button onClick={onCta} variant="secondary" className="text-sky-800">Falar com especialista</Button>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-white/10" />
    </section>
  );
}

function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", mensagem: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", message: "Enviando..." });

    // Validação simples
    if (!form.nome || !form.email || !form.mensagem) {
      setStatus({ state: "error", message: "Preencha nome, e-mail e mensagem." });
      return;
    }

    try {
      // Troque a URL abaixo pelo seu endpoint. Ex.: "/api/contact" no Next.js
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Falha no envio");
      setStatus({ state: "success", message: "Mensagem enviada! Em breve retornaremos." });
      setForm({ nome: "", email: "", telefone: "", mensagem: "" });
    } catch (err) {
      setStatus({ state: "error", message: "Não foi possível enviar agora. Tente novamente." });
    }
  };

  return (
    <section id="contato" aria-labelledby="contato-title">
      <h2 id="contato-title" className="text-2xl sm:text-3xl font-bold mb-6">Fale com a Soter</h2>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label htmlFor="nome" className="text-sm font-medium">Nome</label>
                <Input id="nome" name="nome" value={form.nome} onChange={handleChange} placeholder="Seu nome" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="text-sm font-medium">E-mail</label>
                  <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="voce@empresa.com" required />
                </div>
                <div>
                  <label htmlFor="telefone" className="text-sm font-medium">Telefone</label>
                  <Input id="telefone" name="telefone" value={form.telefone} onChange={handleChange} placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div>
                <label htmlFor="mensagem" className="text-sm font-medium">Mensagem</label>
                <Textarea id="mensagem" name="mensagem" rows={5} value={form.mensagem} onChange={handleChange} placeholder="Conte sobre sua necessidade de climatização" required />
              </div>
              <div className="flex items-center gap-3">
                <Button type="submit" className="bg-sky-700 hover:bg-sky-800 disabled:opacity-50" disabled={status.state === "loading"}>
                  {status.state === "loading" ? "Enviando..." : "Enviar mensagem"}
                </Button>
                {status.message && (
                  <span className={`text-sm ${status.state === "error" ? "text-red-600" : status.state === "success" ? "text-emerald-600" : "text-slate-600"}`}>
                    {status.message}
                  </span>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 grid gap-4">
            <div className="flex items-start gap-3">
              <Phone className="text-sky-700 mt-1" />
              <div>
                <div className="font-medium">Atendimento 24h</div>
                <div className="text-slate-600">(21) 0000-0000</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-sky-700 mt-1" />
              <div>
                <div className="font-medium">Comercial</div>
                <div className="text-slate-600">contato@soterclimatizacao.com.br</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="text-sky-700 mt-1" />
              <div>
                <div className="font-medium">Endereço</div>
                <div className="text-slate-600">Rua Exemplo, 123 — Rio de Janeiro, RJ</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Rodape() {
  const links = [
    { label: "Serviços", id: "servicos" },
    { label: "Segmentos", id: "segmentos" },
    { label: "Diferenciais", id: "diferenciais" },
    { label: "Processo", id: "processo" },
    { label: "Clientes", id: "clientes" },
    { label: "Cobertura", id: "cobertura" },
    { label: "Contato", id: "contato" },
  ];
  const ano = new Date().getFullYear();
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <Logo />
          <p className="text-slate-600 mt-3 max-w-sm">Soluções completas de climatização para ambientes corporativos e industriais em todo o Brasil.</p>
        </div>
        <div>
          <div className="font-semibold mb-3">Navegação</div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" }); }} className="text-slate-600 hover:text-sky-700">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold mb-3">Contato</div>
          <div className="text-sm text-slate-600 space-y-1">
            <div className="flex items-center gap-2"><Phone className="size-4"/> (21) 0000-0000</div>
            <div className="flex items-center gap-2"><Mail className="size-4"/> contato@soterclimatizacao.com.br</div>
            <div className="flex items-center gap-2"><MapPin className="size-4"/> Rio de Janeiro, RJ</div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">© {ano} Soter Climatização. Todos os direitos reservados.</div>
    </footer>
  );
}
