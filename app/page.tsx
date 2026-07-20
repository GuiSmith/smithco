"use client";

import Image from "next/image";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Factory,
  Hammer,
  HeartPulse,
  Hotel,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Truck,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";

const phone = "5549988047255";
const whatsappMessage =
  "Olá! Gostaria de solicitar um orçamento para pisos ou tapetes personalizados da Smith & Co.";
const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
  whatsappMessage
)}`;

const products = [
  {
    title: "Capachos Personalizados",
    description: "Fortaleça sua identidade visual logo na entrada."
  },
  {
    title: "Tapetes Promocionais",
    description: "Ideais para recepções, campanhas e ambientes corporativos."
  },
  {
    title: "Piso Vinílico",
    description: "Conforto, praticidade e acabamento profissional."
  },
  {
    title: "Grama Sintética",
    description: "Soluções decorativas e funcionais para áreas internas e externas."
  },
  {
    title: "Pisos Modulares",
    description: "Instalação rápida, alta resistência e excelente custo-benefício."
  }
];

const audiences = [
  { label: "Empresas", icon: Building2 },
  { label: "Condomínios", icon: Users },
  { label: "Hotéis", icon: Hotel },
  { label: "Hospitais", icon: HeartPulse },
  { label: "Arquitetos", icon: Ruler },
  { label: "Engenheiros", icon: Hammer }
];

const benefits = [
  {
    title: "Distribuidora Autorizada",
    description: "Produtos Kapazi, uma das marcas mais reconhecidas do mercado.",
    icon: Award
  },
  {
    title: "Projetos 100% Personalizados",
    description: "Soluções exclusivas para marca, ambiente e volume de circulação.",
    icon: Factory
  },
  {
    title: "Atendimento Nacional",
    description: "Envio para qualquer região com suporte consultivo do início ao fim.",
    icon: Truck
  },
  {
    title: "Alta Durabilidade",
    description: "Produtos desenvolvidos para áreas corporativas de grande fluxo.",
    icon: ShieldCheck
  }
];

const heroImages = [
  {
    src: "/assets/img3.jpg",
    alt: "Amostra de tapetes personalizados Kapazi",
    width: 1440,
    height: 1440
  },
  {
    src: "/assets/img2.jpg",
    alt: "Capacho personalizado sobre a grama",
    width: 1080,
    height: 1350
  }
];

const steps = [
  ["Envie sua necessidade", "Fale com a equipe pelo WhatsApp e conte o que precisa."],
  ["Receba o projeto", "Desenvolvemos uma proposta personalizada para o ambiente."],
  ["Aprovação e produção", "Após a aprovação do layout, iniciamos a fabricação."],
  ["Entrega em todo o Brasil", "Você recebe seu produto com acabamento profissional."]
];

const faqs = [
  {
    question: "Vocês entregam para todo o Brasil?",
    answer: "Sim. Realizamos envios para todas as regiões do país."
  },
  {
    question: "Posso personalizar com minha logo?",
    answer: "Sim. Desenvolvemos projetos totalmente personalizados com sua marca."
  },
  {
    question: "Qual o prazo de produção?",
    answer: "O prazo varia conforme o produto, a quantidade e a complexidade do projeto."
  },
  {
    question: "Vocês atendem arquitetos e engenheiros?",
    answer:
      "Sim. Trabalhamos com projetos corporativos, comerciais e institucionais."
  }
];

function CtaButton({
  className = "",
  children = "Solicitar Orçamento pelo WhatsApp"
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-coral-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-coral-700/20 transition hover:bg-coral-600 focus:outline-none focus:ring-4 focus:ring-coral-500/30 ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroImageIndex((current) => (current + 1) % heroImages.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7f7f5]">
      <section className="relative bg-graphite-900 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:34px_34px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(240,90,79,0.22),transparent_30%)]" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">
          <Image
            src="/assets/logo.jpg"
            alt="Smith & Co"
            width={1600}
            height={1066}
            priority
            className="h-14 w-auto rounded bg-white object-contain p-1"
          />
          <a
            href="#faq"
            className="hidden text-sm font-medium text-white/75 transition hover:text-white sm:block"
          >
            Dúvidas frequentes
          </a>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-8 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pb-24 lg:pt-14">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-coral-100">
              Distribuidora Exclusiva Autorizada Kapazi
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.04] tracking-normal text-white sm:text-5xl lg:text-6xl">
              Sua Marca em Destaque Desde a Entrada.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
              Valorize sua marca com capachos, tapetes e pisos personalizados de
              alta qualidade.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
              Soluções sob medida para empresas, condomínios, hospitais,
              escolas, hotéis, academias, clubes e projetos corporativos em todo
              o Brasil.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton />
              <span className="text-sm font-medium text-white/60">
                Atendimento direto: (49) 9 8804-7255
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-2xl border border-white/10" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl shadow-2xl shadow-black/35">
              {heroImages.map((image, index) => (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  priority={index === 0}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    heroImageIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {heroImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setHeroImageIndex(index)}
                    aria-label={`Mostrar imagem ${index + 1} do destaque`}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      heroImageIndex === index ? "bg-coral-500" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-wider text-coral-600">
              Processo industrial
            </p>
            <h2 className="mt-3 text-3xl font-black text-graphite-900 sm:text-4xl">
              Tecnologia e Alta Durabilidade
            </h2>
            <p className="mt-4 text-base leading-7 text-graphite-700">
              Produção com precisão, acabamento vulcanizado e personalização sob
              medida para ambientes de alto fluxo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              {
                src: "/assets/video1.mp4",
                caption: "Produção Automatizada de Alta Precisão"
              },
              {
                src: "/assets/video2.mp4",
                caption:
                  "Personalização Vulcanizada Sob Medida - Acabamento Perfeito"
              }
            ].map((video) => (
              <figure
                key={video.src}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 shadow-soft"
              >
                <video
                  className="aspect-video w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={video.src} type="video/mp4" />
                </video>
                <figcaption className="flex items-center gap-2 px-5 py-4 text-sm font-semibold text-white">
                  <CheckCircle2 className="h-5 w-5 text-coral-500" aria-hidden="true" />
                  {video.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((product) => (
              <article
                key={product.title}
                className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
              >
                <h3 className="text-base font-black text-graphite-900">
                  {product.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {product.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-coral-600">
              Quem atendemos
            </p>
            <h2 className="mt-3 text-3xl font-black text-graphite-900 sm:text-4xl">
              Soluções para negócios, obras e espaços corporativos.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {audiences.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex min-h-24 flex-col justify-between rounded-lg border border-zinc-200 bg-white p-4"
                >
                  <Icon className="h-6 w-6 text-coral-600" aria-hidden="true" />
                  <span className="text-sm font-bold text-graphite-900">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-lg bg-graphite-900 p-6 text-white shadow-soft"
              >
                <Icon className="h-8 w-8 text-coral-500" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-coral-600">
                Como funciona
              </p>
              <h2 className="mt-3 text-3xl font-black text-graphite-900 sm:text-4xl">
                Do briefing à entrega, sem complicação.
              </h2>
            </div>
            <CtaButton className="sm:self-start">Falar com especialista</CtaButton>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-4">
            {steps.map(([title, description], index) => (
              <article
                key={title}
                className="relative rounded-lg border border-zinc-200 bg-[#f7f7f5] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-500 text-base font-black text-white">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-lg font-black text-graphite-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#f7f7f5] px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-coral-600">
              Perguntas frequentes
            </p>
            <h2 className="mt-3 text-3xl font-black text-graphite-900 sm:text-4xl">
              Tire as principais dúvidas antes do orçamento.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Para detalhes de medidas, materiais e quantidades, o atendimento
              pelo WhatsApp direciona a melhor solução para seu projeto.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-lg border border-zinc-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-black text-graphite-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 flex-none text-coral-600 transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <p className="border-t border-zinc-100 px-5 py-5 text-sm leading-6 text-zinc-600">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-graphite-900 px-5 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-black sm:text-4xl">
              Solicite seu orçamento sem compromisso.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/68">
              Fale agora com a Smith & Co Pisos e Tapetes Personalizados e
              destaque sua marca com produtos de alta qualidade.
            </p>
          </div>
          <CtaButton>Quero meu orçamento agora</CtaButton>
        </div>
      </section>

      <footer className="bg-white px-5 pb-24 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-zinc-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Image
              src="/assets/logo.jpg"
              alt="Smith & Co"
              width={1600}
              height={1066}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-4 flex items-center gap-2 text-sm text-zinc-600">
              <MapPin className="h-4 w-4 text-coral-600" aria-hidden="true" />
              Presidente Prudente - SP
            </p>
          </div>
          <div className="text-sm text-zinc-600 sm:text-right">
            <p>Atendimento em todo o Brasil</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex font-bold text-coral-600 hover:text-coral-700"
            >
              WhatsApp: (49) 9 8804-7255
            </a>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Solicitar orçamento pelo WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-coral-500 text-white shadow-2xl shadow-coral-700/30 transition hover:scale-105 hover:bg-coral-600 focus:outline-none focus:ring-4 focus:ring-coral-500/30"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </main>
  );
}
