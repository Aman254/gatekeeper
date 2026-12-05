
import Container from "@/components/container";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar/navbar";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <>
        <Navbar/>
      </>

{/* HEro */}

<HeroSection/>


<Container className="border border-neutral-200">
   Aman

</Container>

    </main>
  );
}
