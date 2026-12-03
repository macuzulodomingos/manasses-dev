import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <>
      <Navbar dict={dict} lang={lang} />
      <main id="conteudo">
        <Hero dict={dict} />
        <Process dict={dict} />
        <Services dict={dict} />
        <Portfolio dict={dict} />
        <About dict={dict} />
        <CTA dict={dict} />
      </main>
      <Footer dict={dict} />
      <WhatsAppFab dict={dict} />
    </>
  );
}
