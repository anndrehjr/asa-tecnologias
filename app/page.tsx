"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, Code, Palette, Smartphone, Mail, Phone, MapPin, Users, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Desenvolvimento Web",
      description: "Sites profissionais e responsivos desenvolvidos com as mais modernas tecnologias do mercado.",
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Design Gráfico",
      description: "Identidade visual completa, logotipos e materiais gráficos personalizados para sua marca.",
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Aplicações Mobile",
      description: "Desenvolvimento de aplicativos mobile nativos e híbridos para iOS e Android.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tight">
              ASA Personalizados
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="#home" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="#sobre" className="text-sm font-medium hover:text-primary transition-colors">
                Sobre
              </Link>
              <Link href="#servicos" className="text-sm font-medium hover:text-primary transition-colors">
                Serviços
              </Link>
              <Link href="#contato" className="text-sm font-medium hover:text-primary transition-colors">
                Contato
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <Link
                href="#home"
                className="text-sm font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="#sobre"
                className="text-sm font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link
                href="#servicos"
                className="text-sm font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Serviços
              </Link>
              <Link
                href="#contato"
                className="text-sm font-medium hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contato
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background z-10" />
          <Image
            src="/abstract-digital-waves-dark-background.jpg"
            alt="Hero background"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
            Transformando Ideias em
            <span className="block text-primary mt-2">Realidade Digital</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Desenvolvimento web profissional e soluções personalizadas para o seu negócio
          </p>
          <Button size="lg" className="text-base sm:text-lg px-8 py-6" asChild>
            <Link href="#servicos">Nossos Serviços</Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center">Sobre Nós</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-12" />
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  A ASA Personalizados é especializada em criar soluções digitais que transformam negócios. Com anos de
                  experiência no mercado, oferecemos serviços de desenvolvimento web, design gráfico e consultoria
                  digital.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nossa missão é entregar projetos de alta qualidade que superem as expectativas dos nossos clientes,
                  utilizando as tecnologias mais modernas e práticas recomendadas do mercado.
                </p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden">
                <Image
                  src="/professional-team-working-on-computers.jpg"
                  alt="Equipe trabalhando"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-16">
              <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary transition-all duration-300">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">15+</div>
                <p className="text-lg font-medium">Anos de Mercado</p>
                <p className="text-sm text-muted-foreground mt-2">Experiência comprovada</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary transition-all duration-300">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">100+</div>
                <p className="text-lg font-medium">Clientes Satisfeitos</p>
                <p className="text-sm text-muted-foreground mt-2">Projetos entregues com sucesso</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 sm:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center">Nossos Serviços</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-16" />

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-lg p-8 hover:border-primary transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a
                    href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Saiba Mais
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 sm:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center">Entre em Contato</h2>
          <div className="h-1 w-20 bg-primary mx-auto mb-16" />

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6">Vamos Conversar</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Estamos prontos para transformar suas ideias em realidade. Entre em contato conosco e descubra como
                  podemos ajudar seu negócio a crescer no mundo digital.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:anndreh01@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        anndreh01@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-medium">WhatsApp</p>
                      <a
                        href="https://wa.me/5511999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        (11) 99999-9999
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-medium">Localização</p>
                      <p className="text-muted-foreground">São Paulo, Brasil</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-xl font-bold mb-6">Solicite um Orçamento</h3>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-2 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Conte-nos sobre seu projeto..."
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Enviar Mensagem
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
              Pronto para Começar seu Projeto?
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-pretty">
              Transforme suas ideias em realidade com a ASA Personalizados. Entre em contato hoje mesmo e receba uma
              consultoria gratuita.
            </p>
            <Button size="lg" className="text-base sm:text-lg px-8 py-6" asChild>
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de iniciar um projeto."
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale Conosco no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">ASA Personalizados</h3>
              <p className="text-sm text-muted-foreground">Transformando ideias em realidade digital desde 2020.</p>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#home" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#sobre" className="text-muted-foreground hover:text-primary transition-colors">
                    Sobre
                  </Link>
                </li>
                <li>
                  <Link href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link href="#contato" className="text-muted-foreground hover:text-primary transition-colors">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Desenvolvimento Web</li>
                <li>Design Gráfico</li>
                <li>Aplicações Mobile</li>
                <li>Consultoria Digital</li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>anndreh01@gmail.com</li>
                <li>(11) 99999-9999</li>
                <li>São Paulo, Brasil</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} ASA Personalizados. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
