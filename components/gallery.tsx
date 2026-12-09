'use client'

import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { GALLERY } from '@/lib/data'
import { cn } from '@/lib/utils'
import { Modal, SectionHeading } from './ui-bits'

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const current = index !== null ? GALLERY[index] : null
  const go = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + GALLERY.length) % GALLERY.length))

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="scroll-mt-20 bg-blush/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div id="gallery-title">
          <SectionHeading eyebrow="little moments" title="Our Pinterest Board" subtitle="Sips, sweets and sunny corners from around the café. Tap any photo to see it up close." />
        </div>
        <ul className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-4">
          {GALLERY.map((img, i) => (
            <li key={img.src + i} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  'group relative block w-full overflow-hidden rounded-3xl border-4 border-card shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                  img.tall ? 'aspect-[3/4]' : i % 3 === 0 ? 'aspect-square' : 'aspect-[4/5]',
                )}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-foreground/60 to-transparent p-4 pt-10 text-left opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-hand text-xl text-primary-foreground">{img.caption}</span>
                  <Expand className="size-4 text-primary-foreground" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={current !== null} onClose={() => setIndex(null)} label={current ? `Photo: ${current.caption}` : 'Photo'} className="w-[min(94vw,56rem)] bg-foreground">
        {current && index !== null && (
          <div
            className="flex flex-col"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1)
              if (e.key === 'ArrowLeft') go(-1)
            }}
          >
            <div className="relative aspect-square max-h-[75vh] w-full md:aspect-[4/3]">
              <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 bg-card px-5 py-4">
              <button type="button" onClick={() => go(-1)} className="flex size-10 items-center justify-center rounded-full border border-border hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary">
                <ChevronLeft className="size-5" aria-hidden="true" />
                <span className="sr-only">Previous photo</span>
              </button>
              <div className="flex flex-col items-center text-center">
                <span className="font-hand text-2xl text-primary">{current.caption}</span>
                <span className="text-xs text-muted-foreground">
                  {index + 1} of {GALLERY.length}
                </span>
              </div>
              <button type="button" onClick={() => go(1)} className="flex size-10 items-center justify-center rounded-full border border-border hover:bg-blush focus-visible:outline-2 focus-visible:outline-primary">
                <ChevronRight className="size-5" aria-hidden="true" />
                <span className="sr-only">Next photo</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
