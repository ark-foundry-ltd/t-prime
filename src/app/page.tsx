import Hero from "@/components/(home)/hero";
import Gallery from "@/components/(home)/gallery";
import FloorPlan from "@/components/(home)/floor-plan";
import Rsvp from "@/components/(home)/rsvp";
import Footer from "@/components/(home)/footer";

export default function Page() {
  return (
    <>
      <Hero />
      <Gallery />
      <FloorPlan />
      <Rsvp />
      <Footer />
    </>
  );
}