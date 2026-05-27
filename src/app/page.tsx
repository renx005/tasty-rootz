import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import CraftProcess from "@/components/CraftProcess";
import Recipes from "@/components/Recipes";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

export default function Home() {
  return (
    <>
      <PageTransition />
      <Navbar />
      <main className="min-h-screen" style={{ background: "#F0FAF1" }}>
        <Hero />

        {/* Soft divider */}
        <div className="h-16 bg-gradient-to-b from-green-50 to-green-100 pointer-events-none" style={{ background: "linear-gradient(to bottom, #f0faf1, #d8f3dc33)" }} />

        <Products />
        <CraftProcess />
        <Recipes />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}