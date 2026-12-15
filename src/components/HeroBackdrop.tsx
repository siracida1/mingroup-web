import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

export const HeroBackdrop = ({ image }: { image: string }) => (
  <>
    <ParallaxLayer className="absolute inset-0" speed={0.2}>
      <div
        className="absolute inset-0 opacity-[0.08] dark:opacity-[0.12]"
        style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
    </ParallaxLayer>
    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black to-transparent" />
  </>
);
