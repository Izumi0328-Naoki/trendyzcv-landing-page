import { reviews } from "../data";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function ReviewsPage() {
  return (
    <main className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-bold text-cyan-300">Reviews</p>
        <h1 className="mt-4 text-4xl font-black sm:text-6xl">Customer feedback that builds confidence.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
          A review-focused page for showcasing candidate success stories, professional service feedback and customer confidence around CV improvement.
        </p>
        <div className="mt-12 flex items-center justify-between gap-4">
          <button className="hidden rounded-full bg-white/10 p-4 hover:bg-white/20 md:block"><ArrowLeft /></button>
          <div className="grid flex-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r, idx) => (
              <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }} className="rounded-[30px] border border-white/10 bg-white/[.04] p-6 transition hover:-translate-y-2 hover:border-cyan-300/40">
                <div className="flex gap-1 text-yellow-300">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
                <p className="mt-5 leading-7 text-slate-300">“{r.quote}”</p>
                <p className="mt-6 font-black">{r.name}</p>
                <p className="text-sm text-slate-500">{r.role}</p>
              </motion.div>
            ))}
          </div>
          <button className="hidden rounded-full bg-white/10 p-4 hover:bg-white/20 md:block"><ArrowRight /></button>
        </div>
        <div className="mt-16 grid gap-5 rounded-[40px] bg-cyan-300 p-8 text-slate-950 md:grid-cols-3">
          <div><p className="text-5xl font-black">273</p><p className="mt-2 font-bold">CVs created today</p></div>
          <div><p className="text-5xl font-black">92%</p><p className="mt-2 font-bold">average ATS preview score</p></div>
          <div><p className="text-5xl font-black">4.9</p><p className="mt-2 font-bold">service experience rating</p></div>
        </div>
      </div>
    </main>
  );
}
