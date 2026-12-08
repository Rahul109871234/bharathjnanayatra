import React from 'react';
import Image from 'next/image';

export default function FounderStory() {
  return (
    <section id="about" className="w-full py-20 px-4 lg:px-8 xl:px-10 2xl:px-16 bg-indigo-deep">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 border border-primary/30">
              Founder&apos;s Story
            </span>
            <h2 className="text-hero-md text-white mb-5">
              Born from a Question That Wouldn&apos;t Leave
            </h2>
            <div className="space-y-4 text-white/80 text-sm sm:text-base leading-relaxed">
              <p>
                Starting in Class 9, intense exam pressure and constant comparison took a heavy toll on founder Harshitha Saladi&apos;s mental and physical health.
              </p>
              <p>
                Healing came through Yoga, Intuition, and Ayurveda — practices that calmed mind and body together instead of relying on willpower alone.
              </p>
              <p>
                Bharath JnanaYatra was built so every child grows up with India&apos;s timeless life skills from the start.
              </p>
            </div>
            <blockquote className="border-l-4 border-primary pl-6 mt-6">
              <p className="text-base text-white/95 italic leading-relaxed font-medium">
                &ldquo;The knowledge that once helped me heal shouldn&apos;t be a discovery I stumbled into by chance — it should be something every child grows up with.&rdquo;
              </p>
              <footer className="mt-3 text-primary font-bold text-sm">— Harshitha Saladi, Founder</footer>
            </blockquote>
          </div>

          <div className="flex flex-col items-center gap-5">
            <div className="relative w-72 aspect-[3/4] rounded-3xl overflow-hidden border-4 border-primary/40 shadow-warm-lg">
              <Image
                src="/assets/images/IMG_1877__1_-1790516705016.jpg"
                alt="Harshitha Saladi, Founder of Bharath JnanaYatra"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-lg">Harshitha Saladi</p>
              <p className="text-primary text-sm font-medium">Founder, Bharath JnanaYatra</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
