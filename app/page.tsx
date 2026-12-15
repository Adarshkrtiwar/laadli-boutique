import { site } from "@/content/site";
import { BOOK_MESSAGE, directionsUrl, mapEmbedUrl, reviewsUrl, telHref } from "@/lib/links";
import { BookingForm } from "@/components/BookingForm";
import { CollectionsGrid, CustomerGrid } from "@/components/Gallery";
import { Header, Logo } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { Fmt, Icon, Ornament, Photo, SectionHead, Stars, WaLink } from "@/components/ui";

const marquee = [
  "Bridal Lehengas", "Designer Blouses", "Anarkali & Suits", "Kurti Sets",
  "Sarees & Gowns", "Kids' Wear", "Custom Stitching", "Alterations",
];

const steps = [
  ["Share your idea", "Send a photo, a screenshot or just a thought on WhatsApp. Or bring it to the shop."],
  ["Measurement", "We take your measurements with care, so the fit is yours alone."],
  ["Trial fitting", "Try it on. We adjust until it sits just right."],
  ["Ready on time", "Collect your outfit on the promised date, ready to wear."],
];

const instaProps = site.instagramUrl
  ? { href: site.instagramUrl, target: "_blank", rel: "noopener" }
  : { href: "#instagram" };

export default function Home() {
  const ratingLabel = `Rated ${site.rating} out of 5 on Google`;

  return (
    <>
      <a href="#main" className="absolute -left-[999px] top-2 z-[100] bg-wine px-4 py-3 text-ivory focus:left-2">
        Skip to content
      </a>
      <Header />

      <main id="main">
        {/* ================= HERO ================= */}
        <section className="overflow-hidden pb-14 pt-9 lg:pb-[100px] lg:pt-[70px]">
          <div className="wrap grid gap-11 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-[70px]">
            <div>
              <p className="eyebrow">Ladies&apos; Boutique · Andheri East, Mumbai</p>
              <h1 className="mb-[18px]">
                Har Laadli ke liye, <em className="block">a perfect fit.</em>
              </h1>
              <p className="max-w-[34ch] text-[1.1rem] text-muted lg:text-[1.2rem]">
                Bridal lehengas, designer blouses and custom stitching, made to your measure in Andheri East.
              </p>
              <div className="mb-[22px] mt-7 grid gap-3 md:flex md:flex-wrap">
                <WaLink message={BOOK_MESSAGE} className="btn btn-wine">
                  <Icon name="wa" />
                  Book a Fitting
                </WaLink>
                <a href="#collections" className="btn btn-line">View Collections</a>
              </div>
              <a href={reviewsUrl} target="_blank" rel="noopener" aria-label={`${ratingLabel}, ${site.reviewCount} reviews`} className="inline-flex min-h-12 items-center gap-3.5 no-underline">
                <span className="font-serif text-[2.6rem] font-medium leading-none text-wine">{site.rating}</span>
                <span>
                  <Stars value={site.rating} />
                  <span className="block text-[0.86rem] text-muted">Rated on Google · {site.reviewCount} reviews</span>
                </span>
              </a>
            </div>

            <div className="relative mx-auto w-[min(78%,330px)] lg:w-[min(100%,440px)]">
              <span aria-hidden="true" className="absolute -right-[34px] -top-[22px] size-[150px] rounded-full border border-line lg:-right-[70px] lg:-top-10 lg:size-60" />
              <span className="arch-frame group relative p-2.5">
                <Photo
                  src="/images/hero.webp"
                  alt="Bride in a custom bridal lehenga"
                  priority
                  sizes="(min-width: 900px) 440px, 78vw"
                  className="arch aspect-[3/4]"
                />
              </span>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div aria-label="Our services" className="overflow-hidden bg-gold text-wine-deep">
          <div className="flex w-max motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused] motion-reduce:w-auto">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className={`flex shrink-0 motion-reduce:flex-wrap motion-reduce:justify-center ${copy ? "motion-reduce:hidden" : ""}`}>
                {marquee.map((m) => (
                  <li key={m} className="whitespace-nowrap py-3.5 font-serif text-[1.3rem] font-medium italic leading-none after:mx-[22px] after:align-middle after:text-[0.7rem] after:not-italic after:content-['✦']">
                    {m}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ================= COLLECTIONS ================= */}
        <section id="collections" className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Collections" title="Apni pasand," em="apna style"
              sub="Tap a collection to see designs. Like one? Enquire on WhatsApp in one tap."
            />
            <CollectionsGrid collections={site.collections} />
          </div>
        </section>

        {/* ================= CUSTOM STITCHING ================= */}
        <section id="stitching" className="sec on-dark bg-wine text-ivory">
          <div className="wrap">
            <SectionHead eyebrow="Custom Stitching" title="Your idea to your outfit," em="in four steps" dark />
            <ol className="mb-10 grid lg:mb-[60px] lg:grid-cols-4 lg:gap-9">
              {steps.map(([title, text], i) => (
                <li key={title} className="reveal relative border-t border-gold/35 py-[26px] pl-[76px] last:border-b lg:pb-0 lg:pl-0 lg:pt-[76px] lg:last:border-b-0">
                  <span className="absolute left-0 top-[22px] font-serif text-[2.6rem] font-medium italic leading-none text-gold">0{i + 1}</span>
                  <h3 className="mb-1.5 !text-ivory">{title}</h3>
                  <p className="text-[0.98rem] text-[#ead9d2]">{text}</p>
                </li>
              ))}
            </ol>
            <p className="reveal text-center">
              <WaLink message="Namaste! I have a design idea and would like to get it stitched at Laadli Boutique." className="btn btn-gold">
                <Icon name="wa" />
                Share Your Idea on WhatsApp
              </WaLink>
            </p>
          </div>
        </section>

        {/* ================= PRICES ================= */}
        <section id="prices" className="sec">
          <div className="wrap-narrow">
            <SectionHead eyebrow="Price List" title="Clear prices," em="no surprises" />
            <ul className="reveal border-t border-line">
              {site.prices.map((p) => (
                <li key={p.service} className="flex items-baseline gap-3 border-b border-line py-[18px]">
                  <span className="font-serif text-[1.4rem] font-medium leading-tight text-wine">
                    {p.service}
                    {p.note && <small className="block font-sans text-[0.86rem] font-normal text-muted">{p.note}</small>}
                  </span>
                  <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-gold" />
                  <span className="whitespace-nowrap text-right text-[1.1rem] font-medium">
                    <small className="block text-[0.66rem] font-normal uppercase tracking-[0.14em] text-muted">Starting from</small>
                    {p.from ? `₹${p.from}` : <Fmt placeholder="Add price" />}
                  </span>
                </li>
              ))}
            </ul>
            <p className="reveal mx-auto mb-[26px] mt-[22px] max-w-[46ch] text-center text-[0.93rem] text-muted">
              Prices are starting prices. The final price depends on fabric, design and work. Ask for an exact quote on WhatsApp.
            </p>
            <p className="reveal text-center">
              <WaLink message="Namaste! Please share the price for: " className="btn btn-wine">
                <Icon name="wa" />
                Get an Exact Quote
              </WaLink>
            </p>
          </div>
        </section>

        {/* ================= CUSTOMER GALLERY ================= */}
        <section id="gallery" className="sec bg-tint">
          <div className="wrap">
            <SectionHead
              eyebrow="Our Laadlis" title="Real customers," em="in our outfits"
              sub={site.demoPhotos ? <Fmt text="[Sample photos for the demo. Replace with real customer photos.]" /> : undefined}
            />
            <CustomerGrid customers={site.customers} />
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="sec">
          <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-[90px]">
            <div className="reveal mx-auto w-[min(72%,300px)] lg:w-full lg:max-w-[400px]">
              <span className="arch-frame p-2.5">
                <Photo
                  src={site.owner.photo}
                  alt={`${site.owner.name || "The owner"} of Laadli Boutique`}
                  sizes="(min-width: 900px) 400px, 72vw"
                  className="arch aspect-[3/4]"
                />
              </span>
            </div>
            <div className="reveal">
              <p className="eyebrow">About the Owner</p>
              <h2>
                Made with care, <em>by hand</em>
              </h2>
              <Ornament className="mb-[22px]" />
              {site.owner.story.map((p) => (
                <p key={p} className="mb-3.5 text-muted">
                  <Fmt text={p} />
                </p>
              ))}
              <dl className="mb-[18px] mt-[26px] flex gap-8 border-t border-line pt-[22px]">
                <div>
                  <dt className="font-serif text-[2.4rem] font-medium leading-none text-wine">
                    <Fmt text={site.owner.years} placeholder="XX" />
                  </dt>
                  <dd className="mt-1.5 text-[0.84rem] text-muted">years of experience</dd>
                </div>
                <div>
                  <dt className="font-serif text-[2.4rem] font-medium leading-none text-wine">{site.rating} ★</dt>
                  <dd className="mt-1.5 text-[0.84rem] text-muted">on Google, {site.reviewCount} reviews</dd>
                </div>
              </dl>
              <p className="font-serif text-[1.7rem] font-medium italic text-wine">
                <Fmt text={site.owner.name} placeholder="Owner's name" />
              </p>
            </div>
          </div>
        </section>

        {/* ================= REVIEWS ================= */}
        <section id="reviews" className="sec bg-tint">
          <div className="wrap">
            <SectionHead eyebrow="Google Reviews" title="Pyaar from" em="our customers" />
            <div className="grid gap-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:gap-14">
              <div className="reveal grid justify-items-center gap-2.5 text-center">
                <p className="font-serif text-[5rem] font-medium leading-none text-wine">{site.rating}</p>
                <Stars value={site.rating} label={ratingLabel} className="text-2xl" />
                <p>
                  Based on <strong className="font-medium">{site.reviewCount} Google reviews</strong>
                </p>
                <a href={reviewsUrl} target="_blank" rel="noopener" className="btn btn-line mt-2.5">
                  Read all reviews on Google
                </a>
              </div>
              <div tabIndex={0} aria-label="Customer reviews" className="-mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-4 pt-1 lg:mx-0 lg:px-1">
                {(site.reviews.length
                  ? site.reviews
                  : [1, 2, 3].map((n) => ({
                      name: "[Customer name]",
                      stars: 5,
                      text: `[Paste real Google review ${n} here, word for word]`,
                      when: undefined,
                    }))
                ).map((r, i) => (
                  <article key={i} className="flex shrink-0 basis-[84%] snap-center flex-col gap-3.5 border border-line bg-ivory px-[22px] py-[26px] md:basis-[46%] lg:basis-[340px]">
                    {site.reviews.length > 0 && <Stars value={r.stars} label={`${r.stars} out of 5 stars`} />}
                    <blockquote className="font-serif text-[1.3rem] font-medium leading-[1.4]">
                      <Fmt text={r.text} />
                    </blockquote>
                    <footer className="mt-auto text-[0.88rem] text-muted">
                      <strong className="block text-base font-medium text-wine">
                        <Fmt text={r.name} />
                      </strong>
                      {r.when ? `${r.when} · ` : ""}Google review
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= INSTAGRAM ================= */}
        <section id="instagram" className="sec !pb-14 lg:!pb-[90px]">
          <div className="wrap">
            <SectionHead
              eyebrow="Instagram" title="New designs," em="every week"
              sub={
                <a {...instaProps} className="inline-flex min-h-12 items-center gap-2 text-wine underline-offset-4">
                  <Icon name="insta" />
                  Follow <Fmt text={site.instagramHandle} placeholder="Add Instagram handle" />
                </a>
              }
            />
          </div>
          <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:justify-center lg:overflow-visible lg:px-10">
            {site.instagram.map((src, i) => (
              <a key={src} {...instaProps} aria-label={`Laadli Boutique on Instagram, post ${i + 1}`} className="group block shrink-0 basis-[42%] snap-start md:basis-[24%] lg:max-w-[200px] lg:flex-1 lg:basis-0">
                <Photo src={src} alt="Outfit from Laadli Boutique on Instagram" sizes="(min-width: 900px) 200px, 42vw" className="aspect-square" />
              </a>
            ))}
          </div>
        </section>

        {/* ================= BOOKING ================= */}
        <section id="book" className="sec on-dark bg-wine text-ivory">
          <div className="wrap-narrow">
            <SectionHead
              eyebrow="Book a Fitting" title="Aaiye," em="milte hain" dark
              sub="Fill three details. WhatsApp opens with your message ready to send."
            />
            <BookingForm services={[...site.collections.map((c) => c.name), "Custom stitching", "Alterations", "Not sure yet"]} />
          </div>
        </section>

        {/* ================= VISIT ================= */}
        <section id="visit" className="sec">
          <div className="wrap">
            <SectionHead eyebrow="Visit Us" title="Aapka swagat hai," em="in Andheri East" />
            <div className="grid gap-7 lg:grid-cols-[1.3fr_1fr] lg:items-start lg:gap-14">
              <div className="reveal border border-gold p-2">
                <iframe
                  src={mapEmbedUrl}
                  title="Laadli Boutique on Google Maps"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[300px] w-full bg-tint lg:h-[440px]"
                />
              </div>
              <div className="reveal">
                <h3 className="mb-1.5 !text-[1.35rem]">Address</h3>
                <address>
                  <Fmt text={site.address} placeholder="Add full shop address" />
                </address>
                <h3 className="mb-1.5 mt-[22px] !text-[1.35rem]">Hours</h3>
                <dl>
                  {(site.hours.length ? site.hours : [{ days: "[Add days]", time: "[Add opening hours]" }]).map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 border-b border-gold/25 py-1.5">
                      <dt className="text-muted"><Fmt text={h.days} /></dt>
                      <dd><Fmt text={h.time} /></dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mb-1.5 mt-[22px] !text-[1.35rem]">Phone / WhatsApp</h3>
                <a href={telHref} className="inline-flex min-h-12 items-center text-wine underline-offset-4">
                  <Fmt text={site.phoneDisplay} placeholder="Add phone number" />
                </a>
                <div className="mt-5 grid gap-3 md:flex md:flex-wrap">
                  <a href={telHref} className="btn btn-wine"><Icon name="phone" />Call Now</a>
                  <a href={directionsUrl} target="_blank" rel="noopener" className="btn btn-line"><Icon name="pin" />Get Directions</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section id="faq" className="sec bg-tint">
          <div className="wrap-narrow">
            <SectionHead eyebrow="Questions" title="Good to" em="know" />
            <div className="faq reveal mb-8 border-t border-line">
              {site.faqs.map((f) => (
                <details key={f.q} className="border-b border-line">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 font-serif text-[1.4rem] font-medium leading-tight text-wine">
                    {f.q}
                  </summary>
                  <p className="pb-5 text-muted"><Fmt text={f.a} /></p>
                </details>
              ))}
            </div>
            <p className="reveal text-center">
              <WaLink message="Namaste! I have a question: " className="btn btn-wine">
                <Icon name="wa" />
                Ask Us on WhatsApp
              </WaLink>
            </p>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="on-dark bg-wine-deep pb-7 pt-14 text-[0.96rem] text-[#ead9d2]">
        <div className="wrap grid gap-[34px] md:grid-cols-[1.3fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-2.5 max-w-[34ch]">Ladies&apos; ethnic wear and custom stitching in Andheri East, Mumbai.</p>
          </div>
          <nav aria-label="Footer">
            <h3 className="mb-2.5 !font-sans !text-[0.74rem] uppercase tracking-[0.24em] !text-gold">Explore</h3>
            {[["#collections", "Collections"], ["#stitching", "Custom Stitching"], ["#prices", "Price List"], ["#reviews", "Reviews"], ["#faq", "FAQ"]].map(([href, label]) => (
              <a key={href} href={href} className="flex min-h-11 items-center no-underline hover:underline">{label}</a>
            ))}
          </nav>
          <div>
            <h3 className="mb-2.5 !font-sans !text-[0.74rem] uppercase tracking-[0.24em] !text-gold">Contact</h3>
            <address><Fmt text={site.address} placeholder="Add full shop address" /></address>
            <p className="mt-2.5">
              <a href={telHref} className="underline-offset-4"><Fmt text={site.phoneDisplay} placeholder="Add phone number" /></a>
            </p>
            <p className="mt-2.5">
              <a {...instaProps} className="underline-offset-4">Instagram</a> ·{" "}
              <WaLink message="Namaste! I would like to know more about Laadli Boutique." className="underline-offset-4">WhatsApp</WaLink>
            </p>
          </div>
        </div>
        <p className="mt-10 border-t border-gold/25 px-5 pt-[22px] text-center text-[0.82rem]">
          © {new Date().getFullYear()} Laadli Boutique, Andheri East, Mumbai.
        </p>
      </footer>

      {/* Floating WhatsApp (tablet / desktop) */}
      <WaLink
        message={BOOK_MESSAGE}
        label="Chat with Laadli Boutique on WhatsApp"
        className="fixed bottom-[26px] right-[26px] z-[60] hidden size-[60px] place-items-center rounded-full bg-wine text-ivory shadow-[0_0_0_1px_var(--color-gold),0_0_0_5px_var(--color-ivory),0_0_0_6px_var(--color-gold),0_10px_26px_rgb(61_11_26/0.3)] transition-transform duration-500 hover:-translate-y-1 lg:grid"
      >
        <Icon name="wa" className="size-7" />
      </WaLink>

      {/* Sticky action bar (mobile): Call, WhatsApp, Directions */}
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-[1fr_1.3fr_1fr] border-t border-gold bg-ivory pb-[env(safe-area-inset-bottom)] lg:hidden">
        {(() => {
          const item = "flex min-h-16 flex-col items-center justify-center gap-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] no-underline";
          return (
            <>
              <a href={telHref} className={`${item} text-wine`}><Icon name="phone" />Call</a>
              <WaLink message={BOOK_MESSAGE} className={`${item} bg-wine text-ivory`}><Icon name="wa" />WhatsApp</WaLink>
              <a href={directionsUrl} target="_blank" rel="noopener" className={`${item} text-wine`}><Icon name="pin" />Directions</a>
            </>
          );
        })()}
      </nav>

      <RevealObserver />
    </>
  );
}
