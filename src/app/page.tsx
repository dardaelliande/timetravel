import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Destinations from "@/components/Destinations";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <Hero />
        <Destinations />
        <Newsletter />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
