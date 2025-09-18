import Header from "../components/Header";
import Hero from "../components/Hero";
import Logos from "../components/Logos";
import OurServices from "../components/OurServices";
import OurTeam from "../components/OurTeam";
import RecentWork from "../components/RecentWork";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-row justify-center bg-black">
      <div className="flex flex-row justify-end w-9/12 bg-black">
        <div className="bg-black flex flex-col gap-4  ">
          <Header />
          <Hero />
          <Logos />
          <OurServices />
          <RecentWork />
          <OurTeam />
          <CTA />
          <Footer />
        </div>
      </div>
    </div>
  );
}
