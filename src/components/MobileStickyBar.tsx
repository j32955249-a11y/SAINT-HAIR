import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { booksyUrl, phoneHref } from "@/lib/salon";

export default function MobileStickyBar() {
  const [hidden, setHidden] = useState(false);
  if (typeof window !== "undefined") {
    window.onscroll = () => setHidden(window.scrollY < 420);
  }
  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: hidden ? 80 : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mobile-sticky-bar"
    >
      <a href={phoneHref} className="sticky-call" aria-label="Zadzwoń do salonu">
        <Phone size={17} />
      </a>
      <a
        href={booksyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="button button-dark sticky-book"
      >
        Umów wizytę na Booksy
      </a>
    </motion.div>
  );
}
