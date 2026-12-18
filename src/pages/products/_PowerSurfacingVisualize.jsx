import React from "react";
import VizWorkflowLinks from "@/components/products/viz/VizWorkflowLinks";
import { Link } from "@/lib/link";
import { PRODUCTS } from "@/lib/siteData";
import { VIZ_JON_PEDDIE_REVIEW, VIZ_PRESS_RELEASE_PATH } from "@/lib/pressData";
import PageTitle from "@/components/shared/PageTitle";
import PageHero from "@/components/shared/PageHero";
import ProductPricing from "@/components/shared/ProductPricing";
import CTASection from "@/components/shared/CTASection";
import JsonLd from "@/components/shared/JsonLd";
import VizRenderShowcase from "@/components/products/viz/VizRenderShowcase";
import HoverZoomImage from "@/components/products/viz/HoverZoomImage";
import MicroFilletComparison from "@/components/products/viz/MicroFilletComparison";
import PlayInWindowVideo from "@/components/products/viz/PlayInWindowVideo";
import { getProductStructuredData } from "@/seo-content/productStructuredData";
import { VISUALIZE_CONTENT as C } from "@/seo-content/products/power-surfacing-visualize";
import { ArrowRight, CheckCircle, ExternalLink, Play } from "lucide-react";

const SHAVER_REVEAL_END_SECONDS = 9;
const SIDE_BY_SIDE_FRAME = "aspect-video";

export default function PowerSurfacingVisualize() {
  const product = PRODUCTS.find((p) => p.id === "power-surfacing-visualize");

  return (
    <div>
      <PageTitle title={C.meta.title} description={C.meta.description} canonicalPath={C.meta.canonicalPath} />
      <JsonLd data={getProductStructuredData("power-surfacing-visualize")} />
      <PageHero
        contentWidth="max-w-4xl"
        title={C.hero.h1}
        subtitle={C.hero.subtitle}
        breadcrumbs={[
          { label: "Products", path: "/products" },
          { label: "Power Surfacing VIZ" },
        ]}
        actions={[
          { label: "Watch VIZ Overview", path: "#viz-overview" },
          { label: "VIZ Training Videos", path: "/resources/viz-videos/" },
          { label: "Compare Products", path: "/products/comparison" },
        ]}
        media={<VizRenderShowcase />}
      />
      <section id="viz-overview" className="scroll-mt-28 bg-slate-50 py-8 sm:py-10" aria-labelledby="viz-overview-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href={C.overviewVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-red-600 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          >
            <div className="relative aspect-video self-center overflow-hidden bg-slate-950">
              <img
                src={C.overviewVideo.thumbnail}
                alt=""
                width="480"
                height="360"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/25" aria-hidden="true">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </span>
              </span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-red-600">Watch Power Surfacing VIZ in action</p>
              <h2 id="viz-overview-heading" className="text-xl font-bold text-slate-900 sm:text-2xl">{C.overviewVideo.heading}</h2>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-600 group-hover:text-red-700">
                Watch on YouTube <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      <VizWorkflowLinks />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">{C.intro.heading}</h2>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            {C.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
            <div className="flex flex-col items-start gap-3">
              <Link to={VIZ_PRESS_RELEASE_PATH} className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-700">
                Read the Power Surfacing VIZ 1.0 press release <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={VIZ_JON_PEDDIE_REVIEW.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-700"
              >
                Jon Peddie Research on Power Surfacing VIZ <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mt-10 flex flex-wrap items-start justify-center gap-6">
            <figure className="m-0 w-full">
              <div className="grid gap-6 sm:grid-cols-2">
                {C.productExample.images.map((image) => (
                  <HoverZoomImage
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    className="w-full"
                    frameClassName="aspect-video"
                  />
                ))}
              </div>
              <figcaption className="mt-2 text-sm text-center text-slate-600">
                {C.productExample.caption}
              </figcaption>
            </figure>
            {C.productExample.videos.map((video) => (
              <figure key={video.src} className="m-0 w-[31%] min-w-[14rem] max-w-sm">
                <PlayInWindowVideo src={video.src} title={video.title} frameClassName={SIDE_BY_SIDE_FRAME} />
                <figcaption className="mt-2 text-sm text-center text-slate-600">
                  {video.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">{C.tessellation.heading}</h2>
            <p className="text-slate-700 leading-relaxed mb-6">{C.tessellation.body}</p>
            <div className="mb-6 flex flex-wrap justify-center gap-6">
              {C.tessellation.images.map((img) => (
                <figure key={img.src} className="m-0 w-[31%] min-w-[14rem] max-w-sm">
                  <HoverZoomImage src={img.src} alt={img.alt} className="w-full" frameClassName={SIDE_BY_SIDE_FRAME} />
                  <figcaption className="mt-2 text-sm text-center text-slate-600">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <Link to={C.tessellation.linkPath} className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700">
              {C.tessellation.linkLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="multiple-rendering-options">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="multiple-rendering-options" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.renderingOptions.heading}</h2>
            <p className="text-slate-700 leading-relaxed mb-4">{C.renderingOptions.intro}</p>
            <p className="text-slate-700 leading-relaxed mb-8">{C.renderingOptions.environment}</p>
            <div id="viz-rendering-gallery" className="scroll-mt-28 mb-10" aria-labelledby="viz-rendering-gallery-heading">
              <h3 id="viz-rendering-gallery-heading" className="text-xl font-bold text-slate-900 mb-4">Power Surfacing VIZ Gallery</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {C.renderingOptions.gallery.map((image) => (
                  <figure key={image.src} className="m-0 min-w-0">
                    <HoverZoomImage src={image.src} alt={image.alt} className="w-full" frameClassName="aspect-video" />
                    <figcaption className="mt-3 text-center font-semibold text-slate-900">{image.title}</figcaption>
                  </figure>
                ))}
              </div>
              <figure id="luxcore-ring-animation" className="m-0 mt-8 scroll-mt-28">
                <h4 className="text-xl font-bold text-slate-900 mb-3">{C.renderingOptions.ringAnimation.title}</h4>
                <video
                  className="block w-full aspect-video rounded-xl border border-slate-200 bg-slate-950 object-contain"
                  src={C.renderingOptions.ringAnimation.src}
                  poster={C.renderingOptions.ringAnimation.poster}
                  aria-label={C.renderingOptions.ringAnimation.title}
                  width="2560"
                  height="1440"
                  controls
                  playsInline
                  preload="none"
                />
              </figure>
              <figure id="opal-ring-animation" className="m-0 mt-8 scroll-mt-28">
                <h4 className="text-xl font-bold text-slate-900 mb-3">{C.renderingOptions.opalRingAnimation.title}</h4>
                <video
                  className="block w-full aspect-video rounded-xl border border-slate-200 bg-slate-950 object-contain"
                  src={C.renderingOptions.opalRingAnimation.src}
                  poster={C.renderingOptions.opalRingAnimation.poster}
                  aria-label={C.renderingOptions.opalRingAnimation.title}
                  width="3840"
                  height="2160"
                  controls
                  playsInline
                  preload="none"
                />
              </figure>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 mb-10">
              {C.renderingOptions.stills.map((renderer) => (
                <div key={renderer.name} className="min-w-0 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{renderer.name}</h3>
                  <p className="text-sm font-semibold text-red-600 mb-3">{renderer.strength}</p>
                  <p className="text-slate-700 leading-relaxed mb-6">{renderer.description}</p>
                  <figure className="m-0 mt-auto">
                    <HoverZoomImage src={renderer.src} alt={renderer.alt} className="w-full" frameClassName="aspect-video" />
                    <figcaption className="mt-2 text-sm text-center text-slate-600">
                      {renderer.caption}
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 pt-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{C.renderingOptions.animation.name}</h3>
              <p className="text-sm font-semibold text-red-600 mb-3">{C.renderingOptions.animation.strength}</p>
              <p className="text-slate-700 leading-relaxed mb-6">{C.renderingOptions.animation.description}</p>
              <figure className="m-0 w-full max-w-3xl mx-auto">
                <video
                  className="block w-full aspect-video rounded-xl border border-slate-200 bg-slate-950 object-contain"
                  aria-label={C.renderingOptions.animation.title}
                  src={C.renderingOptions.animation.src}
                  poster={C.renderingOptions.animation.poster}
                  controls
                  playsInline
                  loop
                  preload="none"
                  tabIndex={0}
                />
                <figcaption className="mt-2 text-sm text-center text-slate-600">
                  {C.renderingOptions.animation.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="animation">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="animation" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.animation.heading}</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed mb-6">
              {C.animation.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
            <figure id="animation-of-colored-lights" className="m-0 mb-8 scroll-mt-28">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.animation.lightingVideo.title}</h3>
              <video
                className="block w-full aspect-video rounded-xl border border-slate-200 bg-slate-950 object-contain"
                src={C.animation.lightingVideo.src}
                poster={C.animation.lightingVideo.poster}
                aria-label={C.animation.lightingVideo.title}
                width="1920"
                height="1080"
                controls
                playsInline
                preload="none"
              />
            </figure>
            <h3 className="text-lg font-bold text-slate-900 mb-3">{C.animation.usesHeading}</h3>
            <ul className="space-y-3 mb-8">
              {C.animation.uses.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="border-t border-slate-200 pt-6 mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.animation.keyframes.heading}</h3>
              <p className="text-slate-700 leading-relaxed mb-6">{C.animation.keyframes.description}</p>
              <div className="space-y-6">
                {C.animation.keyframes.images.map((image) => (
                  <figure key={image.src} className="m-0 min-w-0">
                    <HoverZoomImage src={image.src} alt={image.alt} className="w-full" frameClassName={image.frameClassName} />
                    <figcaption className="mt-2 text-sm text-center text-slate-600">{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <p className="text-slate-700 leading-relaxed mb-6">{C.animation.video.description}</p>
            <figure className="m-0">
              <PlayInWindowVideo
                src={C.animation.video.src}
                title="Rendered animation"
                poster={C.animation.video.poster}
                endSeconds={SHAVER_REVEAL_END_SECONDS}
              />
              <figcaption className="mt-2 text-sm text-center text-slate-600">
                {C.animation.video.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="precise-geometry-modification">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="precise-geometry-modification" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.preciseGeometry.heading}</h2>
            <p className="text-slate-700 leading-relaxed mb-8">{C.preciseGeometry.intro}</p>
            <div className="space-y-8">
              {C.preciseGeometry.examples.map((example) => (
                <div key={example.heading}>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{example.heading}</h3>
                  <p className="text-slate-700 leading-relaxed mb-6">{example.description}</p>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {example.images.map((image) => (
                      <figure key={image.src} className="m-0 min-w-0">
                        <HoverZoomImage src={image.src} alt={image.alt} className="w-full" frameClassName="aspect-video" />
                        <figcaption className="mt-2 text-sm text-center text-slate-600">{image.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="ai-driven-mcp-bridge">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="ai-driven-mcp-bridge" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.aiDriven.heading}</h2>
            <p className="text-slate-700 leading-relaxed mb-6">{C.aiDriven.intro}</p>
            <figure id="headphones-animation" className="m-0 mb-8 scroll-mt-28">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.aiDriven.headphonesDemo.title}</h3>
              <video
                className="w-full aspect-video rounded-xl border border-slate-200 bg-white"
                src={C.aiDriven.headphonesDemo.src}
                poster={C.aiDriven.headphonesDemo.poster}
                aria-label={C.aiDriven.headphonesDemo.title}
                width="2560"
                height="1440"
                controls
                playsInline
                preload="none"
              />
              <figcaption className="mt-2 text-sm text-center text-slate-600">{C.aiDriven.headphonesDemo.caption}</figcaption>
            </figure>
            <div className="rounded-lg border-l-4 border-red-600 bg-white p-5 sm:p-6 mb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.aiDriven.interactiveWorkflow.heading}</h3>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                {C.aiDriven.interactiveWorkflow.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <ul className="space-y-4 mb-6">
              {C.aiDriven.capabilities.map((item) => (
                <li key={item.title} className="flex items-start gap-2 text-slate-700 leading-relaxed">
                  <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-1" />
                  <span><strong className="font-semibold text-slate-900">{item.title}.</strong> {item.body}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-slate-200 pt-6 mb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.aiDriven.demo.heading}</h3>
              <p className="text-slate-700 leading-relaxed mb-6">{C.aiDriven.demo.description}</p>
              <figure className="m-0 mb-6">
                <video
                  className="w-full aspect-video rounded-xl border border-slate-200 bg-white"
                  src={C.aiDriven.demo.src}
                  poster={C.aiDriven.demo.poster}
                  aria-label={C.aiDriven.demo.title}
                  controls
                  playsInline
                  preload="none"
                />
                <figcaption className="mt-2 text-sm text-center text-slate-600">{C.aiDriven.demo.caption}</figcaption>
              </figure>
              <h3 className="text-lg font-bold text-slate-900 mb-4">{C.aiDriven.demo.commandsHeading}</h3>
              <ol className="list-decimal space-y-4 pl-6 text-slate-700 leading-relaxed marker:font-semibold marker:text-red-600">
                {C.aiDriven.demo.commands.map((command) => (
                  <li key={command} className="pl-2">{command}</li>
                ))}
              </ol>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{C.aiDriven.setup}</p>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="view-based-tessellation">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="view-based-tessellation" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.viewBasedTessellation.heading}</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed mb-6">
              {C.viewBasedTessellation.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 mb-8">
              {C.viewBasedTessellation.images.map((image) => (
                <figure key={image.src} className={image.wide ? "m-0 min-w-0 sm:col-span-2 w-full max-w-3xl mx-auto" : "m-0 min-w-0"}>
                  <HoverZoomImage src={image.src} alt={image.alt} className="w-full" frameClassName="aspect-video" />
                  <figcaption className="mt-2 text-sm text-center font-medium text-slate-700">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <ul className="space-y-3">
              {C.viewBasedTessellation.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="edge-vertex-rendering">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="edge-vertex-rendering" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.edgeVertexRendering.heading}</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed mb-8">
              {C.edgeVertexRendering.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="space-y-10">
              {C.edgeVertexRendering.groups.map((group) => (
                <div key={group.heading}>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{group.heading}</h3>
                  <p className="text-slate-700 leading-relaxed mb-6">{group.description}</p>
                  <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                    {group.images.map((image) => (
                      <figure key={image.src} className="m-0 min-w-0">
                        <HoverZoomImage
                          src={image.src}
                          alt={image.alt}
                          className="w-full"
                          frameClassName="aspect-video"
                        />
                        <figcaption className="mt-2 text-sm text-center font-medium text-slate-700">
                          {image.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="micro-filleting" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.microFilleting.heading}</h2>
            <p className="text-lg text-slate-800 leading-relaxed mb-4">{C.microFilleting.oneLine}</p>
            <p className="text-slate-700 leading-relaxed mb-6">{C.microFilleting.summary}</p>
            <div className="mb-8 grid min-w-0 gap-6 md:grid-cols-2">
              {C.microFilleting.images.slice(1).map((image) => (
                <MicroFilletComparison key={image.src} before={C.microFilleting.images[0]} after={image} />
              ))}
            </div>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              {C.microFilleting.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-labelledby="remote-rendering">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 bg-slate-50 rounded-xl p-6 sm:p-8">
            <h2 id="remote-rendering" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">{C.remoteRendering.heading}</h2>
            <p className="text-slate-700 leading-relaxed mb-6">{C.remoteRendering.intro}</p>
            <div className="grid gap-6 md:grid-cols-2 mb-8">
              {C.remoteRendering.benefits.map((benefit) => (
                <div key={benefit.title} className="min-w-0">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{benefit.body}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 pt-6">
              <h3 className="text-xl font-bold text-slate-900 mb-3">{C.remoteRendering.hardwareHeading}</h3>
              <p className="text-slate-700 leading-relaxed mb-3">{C.remoteRendering.hardwareIntro}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">{C.remoteRendering.memoryAdvice}</p>
              <ul className="grid gap-4 md:grid-cols-3 mb-4">
                {C.remoteRendering.examples.map((example) => (
                  <li key={example.gpu} className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
                    <h4 className="text-base font-bold text-slate-900 mb-1">{example.gpu}</h4>
                    <p className="text-sm font-semibold text-red-600 mb-3">{example.memory}</p>
                    <p className="text-xl font-bold text-slate-900">{example.price}</p>
                    <p className="text-xs text-slate-500 mb-3">Complete desktop PC</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{example.detail}</p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{C.remoteRendering.pricingNote}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm mb-8">
                <a href={C.remoteRendering.retailerUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-600 hover:text-red-700 underline underline-offset-2">{C.remoteRendering.retailerLabel}</a>
                <a href={C.remoteRendering.specsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-600 hover:text-red-700 underline underline-offset-2">{C.remoteRendering.specsLabel}</a>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to={C.remoteRendering.downloadPath} className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg">
                Download the free Render Worker <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to={C.remoteRendering.detailsPath} className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700">
                Render Worker setup instructions <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-red-200 bg-red-50 rounded-xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">{C.keyshot.heading}</h2>
            <p className="text-slate-700 leading-relaxed">{C.keyshot.body}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">{C.lineup.heading}</h2>
          <p className="text-slate-600 leading-relaxed mb-10 max-w-3xl">{C.lineup.intro}</p>
          <ol className="grid md:grid-cols-3 gap-6">
            {C.lineup.steps.map((step, i) => (
              <li key={step.name} className="bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-sm font-bold text-red-600 mb-2">{i + 1}</p>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  <Link to={step.path} className="hover:text-red-600">
                    {step.name}
                  </Link>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.role}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="what-viz-includes" className="scroll-mt-28 text-3xl font-bold text-slate-900 mb-10">{C.featuresHeading}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {C.features.map((f) => {
              const Card = f.href ? "a" : "div";
              return (
                <Card
                  key={f.title}
                  href={f.href}
                  className={`bg-slate-50 border border-slate-200 rounded-xl p-6 ${f.href ? "transition-colors hover:border-red-300 hover:bg-red-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2" : ""}`}
                >
                  <h3 className="flex items-start justify-between gap-3 text-lg font-bold text-slate-900 mb-2">
                    <span>{f.title}</span>
                    {f.href && <ArrowRight className="w-5 h-5 text-red-600 shrink-0 mt-1" aria-hidden="true" />}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="viz-workflow" className="scroll-mt-28 text-3xl font-bold text-slate-900 mb-10">{C.workflow.heading}</h2>
          <ol className="space-y-6">
            {C.workflow.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="w-10 h-10 rounded-lg bg-red-100 text-red-600 font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="supported-formats" className="scroll-mt-28 text-3xl font-bold text-slate-900 mb-10">{C.formats.heading}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Input formats</h3>
              <ul className="space-y-3">
                {C.formats.inputs.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Output formats</h3>
              <ul className="space-y-3">
                {C.formats.outputs.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProductPricing product={product} contentWidth="max-w-4xl" columnsClassName="sm:grid-cols-2" />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: C.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }}
          />
          <h2 className="text-3xl font-bold text-slate-900 mb-10">Power Surfacing VIZ FAQ</h2>
          <div className="space-y-8">
            {C.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.q}</h3>
                <p className="text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-10">
            {C.relatedLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
              >
                {link.label} <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Start using VIZ"
        subtitle="Download a free trial of Power Surfacing VIZ. KeyShot is bundled — no extra KeyShot license required."
        actions={[
          { label: "Download Studio Trial", path: "/pricing/trials/studio/" },
          { label: "Request Demo", path: "/contact" },
        ]}
      />
    </div>
  );
}
