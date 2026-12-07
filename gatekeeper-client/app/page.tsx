
import Architecture from "@/components/architecture";
import Cta from "@/components/cta";
import DashboardPreview from "@/components/dashboard-preview";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/navbar";


export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Navbar */}
      <Navbar/>
      {/* Hero */}
     <Hero/>
      {/* Dashboard */}
      <DashboardPreview/>
      {/* Features */}
      <Features/>
      {/* Architecture */}
      {/* <Architecture/> */}
      
      {/* CTA */}
      <Cta/>
      {/* Footer */}
      <Footer/>
    </main>
  );
}
