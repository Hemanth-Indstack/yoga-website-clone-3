import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <img
          src="https://th.bing.com/th/id/OIP.5ratKqgzJGQviRqguFxmBgHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="logo"
          className="h-10"
        />

        <button
          onClick={() => setOpen(true)}
          className="font-semibold tracking-wide"
        >
          MENU
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <button
            onClick={() => scrollTo("contact")}
            className="text-white text-2xl"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
