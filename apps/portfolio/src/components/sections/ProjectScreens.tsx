import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import type { Swiper as SwiperClass } from 'swiper'
import { A11y } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/a11y'
import { screenImages, type ProjectPart } from '../../content/projects'
import { useT } from '../../i18n'
import { IconButton } from '@personal/shared/components/icon-button'
import { ExternalLink } from '../ui/ExternalLink'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'

type AppWithScreens = ProjectPart & { screens: NonNullable<ProjectPart['screens']> }

const pad = (n: number) => String(n).padStart(2, '0')

/** Carrossel (Swiper) das telas de um app: cada slide traz a mesma tela no desktop e no celular. */
function ScreensCarousel({ part }: { part: AppWithScreens }) {
  const { app, tabLabel, items } = part.screens
  const [swiper, setSwiper] = useState<SwiperClass | null>(null)
  const [index, setIndex] = useState(0)
  const current = items[index]
  const t = useT()
  const s = t.screens

  return (
    // No celular os controles vêm antes das imagens (sem rolar até eles); a partir do md, ficam embaixo.
    <div className="flex flex-col">
      <Swiper
        className="w-full min-w-0"
        modules={[A11y]}
        slidesPerView={1}
        spaceBetween={24}
        grabCursor
        onSwiper={setSwiper}
        onSlideChange={(s) => setIndex(s.activeIndex)}
        a11y={{
          containerRoleDescriptionMessage: s.carousel,
          itemRoleDescriptionMessage: s.slide,
          slideLabelMessage: s.slideLabel,
        }}
        aria-label={s.appScreens(tabLabel)}
      >
        {items.map((item, i) => {
          const img = screenImages(app, item.id)
          return (
            <SwiperSlide key={item.id}>
              {/* Altura das imagens limitada pela da tela, para os controles caberem sem rolar o dialog. */}
              <figure className="mx-auto md:max-w-[max(30rem,calc((100dvh-25.5rem)*2.06+1rem))]">
                <figcaption className="mb-3 text-sm font-medium text-ink">{item.label}</figcaption>
                <div className="grid items-end gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.4621fr)]">
                  <div>
                    <img
                      src={img.desktop}
                      width={1280}
                      height={800}
                      alt={s.desktopAlt(tabLabel, item.label)}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block h-auto w-full border border-line bg-bg"
                    />
                    <p className="mt-2 font-mono text-xs text-ink-muted">{s.desktop}</p>
                  </div>
                  <div className="flex flex-col items-center md:items-stretch">
                    <img
                      src={img.mobile}
                      width={390}
                      height={844}
                      alt={s.mobileAlt(tabLabel, item.label)}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block h-[min(26rem,55dvh)] w-auto border border-line bg-bg md:h-auto md:w-full"
                    />
                    <p className="mt-2 font-mono text-xs text-ink-muted">{s.mobile}</p>
                  </div>
                </div>
              </figure>
            </SwiperSlide>
          )
        })}
      </Swiper>

      <div className="order-first mb-4 flex flex-wrap items-center gap-3 border-b border-line pb-4 md:order-none md:mt-4 md:mb-0 md:border-t md:border-b-0 md:pt-4 md:pb-0">
        <IconButton
          label={s.prev}
          onClick={() => swiper?.slidePrev()}
          aria-disabled={index === 0}
          className="aria-disabled:pointer-events-none aria-disabled:opacity-60"
        >
          <ChevronLeft aria-hidden className="size-4" />
        </IconButton>
        <IconButton
          label={s.next}
          onClick={() => swiper?.slideNext()}
          aria-disabled={index === items.length - 1}
          className="aria-disabled:pointer-events-none aria-disabled:opacity-60"
        >
          <ChevronRight aria-hidden className="size-4" />
        </IconButton>
        <p aria-live="polite" className="font-mono text-xs text-ink-muted">
          <span className="text-accent-ink">{pad(index + 1)}</span> / {pad(items.length)}
          <span className="sr-only">: {current.label}</span>
        </p>
        {part.url && (
          <ExternalLink
            href={part.url}
            className="ml-auto inline-flex min-h-11 items-center gap-1 font-mono text-xs text-accent-ink underline-offset-4 hover:underline"
          >
            {t.projects.openSite}
            <span className="sr-only"> {tabLabel}</span>
            <ArrowUpRight aria-hidden className="size-3.5" />
          </ExternalLink>
        )}
      </div>
    </div>
  )
}

/** Conteúdo do dialog de telas: uma aba por app, cada uma com o seu carrossel. */
export function ProjectScreens({ parts }: { parts: ProjectPart[] }) {
  const apps = parts.filter((p): p is AppWithScreens => !!p.screens)
  const { screens: s } = useT()

  return (
    <Tabs defaultValue={apps[0]?.screens.app}>
      <TabsList aria-label={s.apps}>
        {apps.map((p) => (
          <TabsTrigger key={p.screens.app} value={p.screens.app}>
            {p.screens.tabLabel}
            <span className="tabular-nums opacity-70">{p.screens.items.length}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {apps.map((p) => (
        <TabsContent key={p.screens.app} value={p.screens.app} className="pt-5">
          <ScreensCarousel part={p} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
