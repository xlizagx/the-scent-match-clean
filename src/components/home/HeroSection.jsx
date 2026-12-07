
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';

export default function HeroSection({ heroImage }) {
  return (
    <section className="relative min-h-[75vh] grid grid-cols-1 md:grid-cols-2 bg-[#f5f2ed]">

      {/* Text section */}
      <div className="order-1 md:order-2 flex items-center justify-center px-7 py-14 md:px-14 lg:px-20">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-lg w-full text-center md:text-left"
        >

          <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
            <span className="w-8 h-px bg-[#9b825e]" />
            <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-[#806b50]">
              The Scent Match
            </span>
            <span className="w-8 h-px bg-[#9b825e] md:hidden" />
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-[1.12] tracking-tight text-[#171717] mb-7">
            Fragrance Inspired.
            <br />
            <span className="italic font-normal text-[#806b50]">
              Made to Wear.
            </span>
          </h1>

          <p className="font-body text-base md:text-lg text-[#62605c] leading-relaxed mb-9 max-w-md mx-auto md:mx-0">
            Hoodies, tees, totes and more for those who love fragrance as much as fashion.
          </p>

          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-[#171717] text-white hover:bg-[#806b50] font-body text-xs tracking-[0.15em] uppercase rounded-none px-10 h-14 transition-colors duration-300"
          >
            <Link to="/shop">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Shop The Collection
              <ArrowRight className="w-4 h-4 ml-3" />
            </Link>
          </Button>

          {/* Fragrance quiz feature */}
          <Link
            to="/find-a-scent-match"
            className="group flex items-center gap-4 mt-12 pt-7 border-t border-[#d8d0c5] text-left"
          >
            <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#c7b89f] text-[#806b50]">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="flex-1">
              <span className="block font-body text-sm font-semibold text-[#171717] mb-1">
                Looking for your next fragrance?
              </span>
              <span className="block font-body text-xs text-[#77716a]">
                Take our fragrance matching quiz.
              </span>
            </div>

            <ArrowRight className="w-4 h-4 text-[#806b50] group-hover:translate-x-1 transition-transform" />
          </Link>

        </motion.div>
      </div>

      {/* Image section */}
      <div className="order-2 md:order-1 relative min-h-[50vh] md:min-h-full bg-[#e8e2d9]">
        <img
          src={heroImage}
          alt="Model wearing a black hoodie with Vanilla Is My Love Language design"
          className="absolute inset-0 w-full h-full object-cover object-[center_15%]"
        />
      </div>

    </section>
  );
}
