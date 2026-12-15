import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

export const HeroBackdrop = ({ image }: { image: string }) => (
  <>
    <ParallaxLayer className="absolute inset-0" speed={0.2}>
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.5]"
        style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
    </ParallaxLayer>
    <div className="absolute inset-0 bg-gradient-to-t from-white/25 dark:from-black/25 to-transparent" />
  </>
);
