import iramLogo from "@/assets/certifiers/iram.jpg";
import aenorLogo from "@/assets/certifiers/aenor.jpg";
import tuvLogo from "@/assets/certifiers/tuv.png";
import bureauVeritasLogo from "@/assets/certifiers/bureau-veritas.png";
import sgsLogo from "@/assets/certifiers/sgs.png";
import lsqaLogo from "@/assets/certifiers/lsqa.png";
import bsiLogo from "@/assets/certifiers/bsi.jpg";
import dnvLogo from "@/assets/certifiers/dnv.jpg";
import lloydsLogo from "@/assets/certifiers/lloyds.jpg";
import { Reveal3D } from "@/components/motion/Reveal3D";

const certifiers = [
  { name: "IRAM", logo: iramLogo },
  { name: "AENOR", logo: aenorLogo },
  { name: "TÜV Rheinland", logo: tuvLogo },
  { name: "Bureau Veritas", logo: bureauVeritasLogo },
  { name: "SGS", logo: sgsLogo },
  { name: "LSQA", logo: lsqaLogo },
  { name: "BSI", logo: bsiLogo },
  { name: "DNV GL", logo: dnvLogo },
  { name: "Lloyd's Register", logo: lloydsLogo },
];

export const CertifiersCarousel = () => {
  // Duplicate the array to create seamless infinite scroll
  const duplicatedCertifiers = [...certifiers, ...certifiers];

  return (
    <section className="py-16 bg-white dark:bg-black overflow-hidden">
      <div className="container mx-auto px-6 mb-8">
        <Reveal3D>
        <h3 className="text-center text-sm font-semibold uppercase tracking-[0.15em] text-[#6e6e73] dark:text-[#a1a1a6]">
          Trabajamos con las principales certificadoras internacionales
        </h3>
        </Reveal3D>
      </div>
      
      <div className="relative">
        <div className="flex animate-scroll">
          {duplicatedCertifiers.map((certifier, index) => (
            <div
              key={`${certifier.name}-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
            >
              <img
                src={certifier.logo}
                alt={certifier.name}
                className="h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
