import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { cinemaMarkup } from "../cinemaMarkup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RS Digital Lab | Seu negócio merece ser lembrado" },
      { name: "description", content: "Projetos digitais com criatividade, tecnologia e personalidade. Conheça as cenas da RS Digital Lab." },
      { property: "og:title", content: "RS Digital Lab | Seu negócio merece ser lembrado" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "RS Digital Lab" },
      { property: "og:url", content: "https://rsdigitallab.com/" },
      { property: "og:description", content: "Criação de sites, sistemas e experiências digitais com criatividade, tecnologia e identidade." },
      { property: "og:image", content: "https://rsdigitallab.com/og-rs-digital-lab.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "RS Digital Lab — Seu negócio merece ser lembrado" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RS Digital Lab | Seu negócio merece ser lembrado" },
      { name: "twitter:description", content: "Sites, sistemas e experiências digitais com identidade." },
      { name: "twitter:image", content: "https://rsdigitallab.com/og-rs-digital-lab.jpg" },
    ],
    links: [{ rel: "stylesheet", href: "/cinema/assets/site.css" }],
  }),
  component: CinemaPage,
});

const projectHtml = cinemaMarkup
  .replaceAll('src="assets/', 'src="/cinema/assets/')
  .replaceAll('src="demos/', 'src="/demos/')
  .replaceAll('href="../demos/', 'href="/demos/')
  .replaceAll('poster="assets/', 'poster="/cinema/assets/')
  .replaceAll("url('assets/", "url('/cinema/assets/");

function CinemaPage() {
  useEffect(() => {
    // Script de animação compartilhado com a versão estática testável sem build.
    const script = document.createElement("script");
    script.src = "/cinema/assets/app.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.dispatchEvent(new Event("rs-cinema:destroy"));
      script.remove();
    };
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: projectHtml }} />;
}
