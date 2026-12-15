import { Link } from "react-router-dom";
import { Footprints, ArrowUp } from "lucide-react";
import { Button } from "./ui/button";

export const BackToHome = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-8 right-8 flex flex-col gap-2 z-50">
      <Button
        onClick={scrollToTop}
        size="icon"
        className="rounded-full shadow-lg hover:shadow-xl transition-all"
        title="Volver arriba"
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
      <Link to="/">
        <Button
          size="icon"
          className="rounded-full shadow-lg hover:shadow-xl transition-all"
          title="Volver al inicio"
        >
          <Footprints className="h-5 w-5" />
        </Button>
      </Link>
    </div>
  );
};
