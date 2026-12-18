import Hero from "@/components/(home)/hero";
import Gallery from "@/components/(home)/gallery";
import FloorPlan from "@/components/(home)/floor-plan";
import Rsvp from "@/components/(home)/rsvp";
import Footer from "@/components/(home)/footer";
import Navigation from "@/components/(home)/navigation";

export default function Page() {
  return (
    <>
      <Navigation />
      <Hero />
      <Gallery />
      <FloorPlan />
      <Rsvp />
      <Footer />
    </>
  );
}