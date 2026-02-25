import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function MenuElPaso() {
  const categories = [
    {
      title: "Desayunos",
      image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
      items: [
        { name: "Café + Tostada con tomate", price: "3.50€" },
        { name: "Café + Croissant", price: "3.00€" },
        { name: "Desayuno completo", price: "5.50€" }
      ]
    },
    {
      title: "Bocadillos",
      image: "https://images.unsplash.com/photo-1550317138-10000687a72b",
      items: [
        { name: "Jamón serrano", price: "5.00€" },
        { name: "Tortilla española", price: "4.50€" },
        { name: "Lomo con queso", price: "5.50€" }
      ]
    },
    {
      title: "Almuerzos",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      items: [
        { name: "Plato combinado", price: "9.00€" },
        { name: "Hamburguesa completa", price: "8.50€" },
        { name: "Ensalada especial", price: "7.50€" }
      ]
    },
    {
      title: "Cervezas",
      image: "https://images.unsplash.com/photo-1510626176961-4b37d3a0b6b4",
      items: [
        { name: "Caña", price: "2.50€" },
        { name: "Tercio", price: "3.00€" },
        { name: "Jarra", price: "4.50€" }
      ]
    },
    {
      title: "Copas & Cubatas",
      image: "https://images.unsplash.com/photo-1514361892635-e9558d06a04d",
      items: [
        { name: "Gin Tonic", price: "8.00€" },
        { name: "Ron Cola", price: "7.50€" },
        { name: "Vodka Limón", price: "7.50€" }
      ]
    },
    {
      title: "Chupitos",
      image: "https://images.unsplash.com/photo-1544148103-0773bf10d330",
      items: [
        { name: "Jägermeister", price: "3.00€" },
        { name: "Tequila", price: "3.00€" },
        { name: "Licor de hierbas", price: "2.50€" }
      ]
    },
    {
      title: "Refrescos",
      image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13",
      items: [
        { name: "Coca-Cola", price: "2.50€" },
        { name: "Fanta", price: "2.50€" },
        { name: "Agua", price: "2.00€" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 bg-gradient-to-br from-black via-purple-950 to-black font-sans">
      {/* LOGO PROFESIONAL */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex justify-center mb-6">
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 blur-xl opacity-70"></div>
            <div className="relative w-28 h-28 rounded-full bg-zinc-900 border-2 border-pink-500 flex items-center justify-center shadow-[0_0_40px_rgba(236,72,153,0.8)]">
              {/* Icono botella + copa en SVG */}
              <svg viewBox="0 0 120 120" className="w-16 h-16" fill="none" stroke="url(#grad1)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ec4899" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>

                {/* Botella */}
                <rect x="52" y="15" width="16" height="18" rx="4" />
                <rect x="45" y="30" width="30" height="55" rx="8" />
                <line x1="45" y1="55" x2="75" y2="55" />

                {/* Copa */}
                <path d="M20 35 L50 35 L40 60 Q35 65 30 60 Z" />
                <line x1="35" y1="65" x2="35" y2="85" />
                <line x1="25" y1="90" x2="45" y2="90" />
              </svg>
            </div>
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-400 drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]">
          EL PASO
        </h1>

        <div className="flex justify-center mt-3">
          <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-pink-500 to-transparent"></div>
        </div>

        <p className="text-purple-300 mt-4 text-base sm:text-lg tracking-widest uppercase">
          Bar · Copas · Buen Ambiente
        </p>
      </motion.div>

      {/* CATEGORÍAS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <Card className="rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-purple-500/60 hover:scale-[1.02] transition-all duration-300 text-white">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-center text-pink-400 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
                  {category.title}
                </h2>
                <ul className="space-y-4">
                  {category.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex justify-between text-lg sm:text-xl border-b border-purple-800 pb-2"
                    >
                      <span className="text-white font-medium">
                        {item.name}
                      </span>
                      <span className="text-pink-300 font-extrabold text-lg sm:text-xl">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* WHATSAPP */}
      <div className="text-center mt-16">
        <a href="https://wa.me/34600000000" target="_blank">
          <Button className="rounded-2xl px-8 py-4 text-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition-all duration-300 shadow-[0_0_25px_rgba(34,197,94,0.7)]">
            <Phone className="mr-2" /> Pedidos por WhatsApp
          </Button>
        </a>
      </div>

      {/* QR */}
      <div className="text-center mt-14">
        <img
          src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https://elpaso-menu.com"
          alt="QR Menu"
          className="mx-auto rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.8)]"
        />
        <p className="mt-4 text-purple-300 text-sm sm:text-base">
          Escanea para ver nuestro menú digital
        </p>
      </div>
    </div>
  );
}
