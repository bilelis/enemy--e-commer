"use client"

import { Facebook, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-center mb-2">
              ENEMY.
            </h2>
            <p className="text-foreground/70 text-center text-sm sm:text-base">
              Driven By Vision. Delivered by Discipline.
            </p>
          </div>
          
          <div className="flex gap-6 mb-8">
            <a
              href="https://www.facebook.com/people/ENEMYtn/61568153217856/?locale=fr_CA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition p-2"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://www.instagram.com/enemy.tn/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition p-2"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
          </div>
          
          <p className="text-foreground/50 text-xs sm:text-sm text-center max-w-md">
            © {new Date().getFullYear()} ENEMY Cosmetics. Tous droits réservés. 
            Premium grooming products pour l'homme moderne.
          </p>
        </div>
      </div>
    </footer>
  )
}