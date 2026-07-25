import Hero from "@/components/sections/Hero";
import Rotation from "@/components/sections/Rotation";
import Ingredients from "@/components/sections/Ingredients";
import Craftsmanship from "@/components/sections/Craftsmanship";
import Emotion from "@/components/sections/Emotion";
import BottleExplosion from "@/components/sections/BottleExplosion";
import Collection from "@/components/sections/Collection";
import BrandPage from "@/components/brand/BrandPage";
import BrandNav from "@/components/brand/BrandNav";

export default function Home() {
  return (
    <main>
      <BrandNav />
      <Hero />
      <Rotation />
      <Ingredients />
      <Craftsmanship />
      <Emotion />
      <BottleExplosion />
      <Collection />
      <BrandPage />
    </main>
  );
}
