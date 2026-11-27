import restaurantImage from '../assets/restaurant.jpg'
import workshopImage from '../assets/workshop.jpg'

export function RestaurantMock() {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#08070c]"
      style={{ containerType: 'inline-size' }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={restaurantImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.55]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,7,12,0.62) 0%, rgba(8,7,12,0.34) 34%, rgba(8,7,12,0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 80% 18%, rgba(192,132,252,0.26), transparent 56%)',
          }}
        />

        {/* Nav */}
        <div className="relative flex items-center justify-between gap-[1.5cqw] px-[4cqw] pt-[3.2cqw]">
          <div className="flex items-center gap-[1.2cqw]">
            <span className="grid h-[3.4cqw] w-[3.4cqw] place-items-center rounded-[0.9cqw] border border-white/20 bg-white/10 text-[1.5cqw] text-white/85">
              ✦
            </span>
            <span className="whitespace-nowrap font-display text-[1.85cqw] font-semibold tracking-[0.05em] text-white/92">
              Saffron &amp; Smoke
            </span>
          </div>
          <div className="hidden items-center gap-[2.2cqw] text-[1.3cqw] text-white/55 @[420px]:flex">
            <span className="text-white/90">Home</span>
            <span>Menu</span>
            <span>About</span>
            <span>Contact</span>
          </div>
          <div className="flex items-center gap-[1.1cqw]">
            <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-white/18 px-[1.5cqw] py-[0.65cqw] text-[1.15cqw] leading-[1.7] text-white/70 @[700px]:inline-flex">
              EN · မြန်မာ
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#c084fc]/90 px-[1.7cqw] py-[0.7cqw] text-[1.15cqw] font-semibold text-[#130820]">
              Reserve
            </span>
          </div>
        </div>

        {/* Hero copy */}
        <div className="relative mt-[6.4cqw] px-[4cqw]">
          <p className="text-[1.1cqw] tracking-[0.34em] text-[#cbb7ff]/90">
            YANGON · MODERN BURMESE KITCHEN
          </p>
          <h4 className="mt-[1.5cqw] max-w-[48cqw] font-display text-[4.2cqw] font-semibold leading-[1.08] text-white">
            Tea leaf, charcoal &amp; slow evenings.
          </h4>
          <p className="mt-[1.3cqw] max-w-[38cqw] text-[1.35cqw] leading-[1.7] text-white/55">
            Seasonal plates, open fire, and a room that glows after dark.
          </p>
          <div className="mt-[2.2cqw] flex items-center gap-[1.2cqw]">
            <span className="rounded-full bg-white/92 px-[2cqw] py-[0.85cqw] text-[1.2cqw] font-semibold text-[#0b0710]">
              View Menu
            </span>
            <span className="rounded-full border border-white/20 px-[2cqw] py-[0.85cqw] text-[1.2cqw] text-white/75">
              Book a table
            </span>
          </div>
        </div>

        {/* AI assistant pill */}
        <div className="absolute right-[4cqw] top-[12.6cqw] rounded-full border border-[#a78bfa]/40 bg-[#130d20]/80 px-[1.8cqw] py-[0.85cqw] text-[1.1cqw] text-[#ddd0ff] backdrop-blur-[6px]">
          ✦ AI menu assistant
        </div>

        {/* Menu strip */}
        <div className="absolute inset-x-[4cqw] bottom-[3cqw] flex gap-[1.3cqw]">
          {[
            ['Tea Leaf Salad', '8'],
            ['Mohinga', '7'],
            ['Grilled Prawns', '14'],
          ].map(([name, price]) => (
            <div
              key={name}
              className="flex-1 rounded-[1.3cqw] border border-white/10 bg-white/[0.06] px-[1.5cqw] py-[1.1cqw] backdrop-blur-[6px]"
            >
              <p className="text-[1.15cqw] text-white/50">Signature</p>
              <div className="mt-[0.5cqw] flex items-baseline justify-between gap-[1cqw]">
                <p className="text-[1.25cqw] font-medium text-white/88">{name}</p>
                <p className="text-[1.15cqw] text-[#c9b6ff]">${price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ServiceMock() {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#07080d]"
      style={{ containerType: 'inline-size' }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={workshopImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.5]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,8,13,0.66) 0%, rgba(7,8,13,0.4) 32%, rgba(7,8,13,0.95) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 22% 82%, rgba(96,165,250,0.26), transparent 58%)',
          }}
        />

        {/* Nav */}
        <div className="relative flex items-center justify-between gap-[1.5cqw] px-[4cqw] pt-[3.2cqw]">
          <div className="flex items-center gap-[1.2cqw]">
            <span className="grid h-[3.2cqw] w-[3.2cqw] place-items-center rounded-full border border-[#60a5fa]/40 bg-[#60a5fa]/15 text-[1.4cqw] text-[#bfdbff]">
              ⌂
            </span>
            <span className="whitespace-nowrap font-display text-[1.75cqw] font-semibold tracking-[0.04em] text-white/92">
              Evergreen Home Services
            </span>
          </div>
          <div className="hidden items-center gap-[2cqw] text-[1.25cqw] text-white/50 @[440px]:flex">
            <span className="text-white/85">Services</span>
            <span>Pricing</span>
            <span>Gallery</span>
            <span>Reviews</span>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full bg-white/90 px-[1.8cqw] py-[0.7cqw] text-[1.15cqw] font-semibold text-[#08101c]">
            Book a visit
          </span>
        </div>

        <div className="relative mt-[5cqw] grid grid-cols-[1.25fr_0.85fr] items-start gap-[2.6cqw] px-[4cqw]">
          <div>
            <p className="text-[1.05cqw] tracking-[0.3em] text-[#a8c8ff]/85">
              LOCAL · VETTED · ON TIME
            </p>
            <h4 className="mt-[1.4cqw] max-w-[40cqw] font-display text-[3.6cqw] font-semibold leading-[1.1] text-white">
              Reliable home services, booked in minutes.
            </h4>
            <p className="mt-[1.2cqw] max-w-[34cqw] text-[1.3cqw] leading-[1.7] text-white/55">
              Repairs, maintenance and small installations by local professionals.
            </p>
            <div className="mt-[2cqw] flex items-center gap-[1.1cqw]">
              <span className="rounded-full bg-[#7db4ff] px-[1.9cqw] py-[0.8cqw] text-[1.15cqw] font-semibold text-[#061021]">
                Book an appointment
              </span>
              <span className="rounded-full border border-white/18 px-[1.9cqw] py-[0.8cqw] text-[1.15cqw] text-white/70">
                See pricing
              </span>
            </div>
          </div>

          <div className="rounded-[1.3cqw] border border-white/12 bg-white/[0.06] p-[1.8cqw] backdrop-blur-[8px]">
            <p className="text-[1.05cqw] uppercase tracking-[0.2em] text-white/45">Starting at</p>
            <p className="mt-[0.6cqw] font-display text-[3.2cqw] font-semibold text-white">
              $45
              <span className="ml-[0.4cqw] text-[1.2cqw] font-normal text-white/45">/ visit</span>
            </p>
            <div className="mt-[1.3cqw] space-y-[0.9cqw]">
              {[
                ['Plumbing repair', '$45'],
                ['Light electrical', '$60'],
                ['Furniture assembly', '$40'],
              ].map(([label, price]) => (
                <div key={label} className="flex items-center justify-between gap-[1cqw]">
                  <span className="text-[1.15cqw] text-white/65">{label}</span>
                  <span className="text-[1.1cqw] text-white/85">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Review strip (clearly labelled sample content) */}
        <div className="absolute inset-x-[4cqw] bottom-[3cqw] flex items-center gap-[1.6cqw] rounded-[1.2cqw] border border-white/10 bg-white/[0.05] px-[1.8cqw] py-[1.1cqw] backdrop-blur-[6px]">
          <div className="flex items-center gap-[0.35cqw] text-[#f0b8ff]">
            {[0, 1, 2, 3, 4].map((star) => (
              <span key={star} className="text-[1.1cqw]">
                ★
              </span>
            ))}
          </div>
          <p className="text-[1.2cqw] text-white/70">
            “On time, tidy, and explained everything before starting.”
          </p>
          <span className="ml-auto rounded-full border border-white/15 px-[1.2cqw] py-[0.4cqw] text-[0.95cqw] uppercase tracking-[0.16em] text-white/40">
            Sample review
          </span>
        </div>
      </div>
    </div>
  )
}
