import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, CheckCircle2, KeyRound, MapPin, Quote, Search, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

const locations = [
  { name: "Chilonzor", city: "Toshkent", count: "128 ta e’lon", image: property1 },
  { name: "Mirzo Ulug‘bek", city: "Toshkent", count: "96 ta e’lon", image: property2 },
  { name: "Samarqand", city: "Tarixiy shahar", count: "84 ta e’lon", image: property3 },
  { name: "Yakkasaroy", city: "Toshkent", count: "64 ta e’lon", image: property4 },
];

const steps = [
  { icon: Search, number: "01", title: "Mos uyni toping", text: "Joylashuv, narx va xonalar bo‘yicha qidiring. Saralanganlarga saqlab, variantlarni solishtiring." },
  { icon: CalendarCheck, number: "02", title: "Ko‘rishga yoziling", text: "Yoqqan uyni tanlang va o‘zingizga qulay vaqt uchun ko‘rish so‘rovini yuboring." },
  { icon: KeyRound, number: "03", title: "Yangi uyingizga ko‘ching", text: "Mulkdor bilan bog‘laning, shartlarni kelishing va yangi manzilingizdan rohatlaning." },
];

const testimonials = [
  { name: "Madina Karimova", role: "Dizayner, Toshkent", text: "Qidiruv juda qulay. Bir hafta ichida Chilonzordan aynan byudjetimga mos, yorug‘ va shinam kvartira topdim.", initials: "MK" },
  { name: "Javohir Rahimov", role: "IT mutaxassis, Toshkent", text: "Rasmlar va tavsif haqiqatga mos chiqdi. Ko‘rishga yozilish jarayoni ham tez, ham tushunarli bo‘ldi.", initials: "JR" },
  { name: "Nilufar Azizova", role: "Oila bilan, Samarqand", text: "Oilamiz uchun keng hovli topdik. Saralanganlar ro‘yxati variantlarni bir joyda saqlashga katta yordam berdi.", initials: "NA" },
];

const HomeSections = () => (
  <>
    <section className="bg-secondary/60 py-20 sm:py-24" aria-labelledby="locations-heading">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl">
          <span className="eyebrow"><MapPin className="h-4 w-4" /> Sizga yaqin hududlar</span>
          <h2 id="locations-heading" className="section-heading">Mashhur manzillarni kashf eting</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Yashash uslubingizga mos hududni tanlang — har birida o‘ziga xos imkoniyatlar bor.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => (
            <Link
              key={location.name}
              to={`/?view=search&location=${encodeURIComponent(location.name)}`}
              className={`group relative overflow-hidden rounded-2xl shadow-card focus-visible:ring-2 focus-visible:ring-ring ${index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="aspect-[4/3]">
                <img src={location.image} alt={`${location.name} hududidagi uy`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-hero-scrim/90 via-hero-scrim/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-hero-foreground">
                <div>
                  <p className="text-lg font-extrabold">{location.name}</p>
                  <p className="mt-1 text-xs font-medium text-hero-foreground/75">{location.city} · {location.count}</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-hero-foreground/15 backdrop-blur-md transition-transform group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-24" aria-labelledby="steps-heading">
      <div className="section-shell">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Oddiy va tushunarli</span>
          <h2 id="steps-heading" className="section-heading">Uch qadamda yangi uyingiz</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Murakkab jarayonlarsiz — qidiruvdan kalitni olishgacha bo‘lgan yo‘lda yoningizdamiz.</p>
        </div>
        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-border md:block" />
          {steps.map((step) => (
            <article key={step.number} className="relative rounded-2xl border border-border bg-card p-7 text-center shadow-card">
              <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-button">
                <step.icon className="h-8 w-8" />
                <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-card bg-accent text-xs font-extrabold text-accent-foreground">{step.number}</span>
              </div>
              <h3 className="text-xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-primary py-16 text-primary-foreground sm:py-20" aria-label="NestHaven statistikasi">
      <div className="section-shell grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
        {[
          ["5 000+", "Tekshirilgan e’lon"],
          ["2 500+", "Baxtli mijoz"],
          ["50+", "Shahar va hudud"],
          ["4.9/5", "O‘rtacha baho"],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">{value}</p>
            <p className="mt-2 text-sm font-medium text-primary-foreground/75">{label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="py-20 sm:py-24" aria-labelledby="testimonials-heading">
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow"><Quote className="h-4 w-4" /> Mijozlar tajribasi</span>
            <h2 id="testimonials-heading" className="section-heading">Yangi uy, yangi hikoyalar</h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold"><Star className="h-5 w-5 fill-warning text-warning" /> 4.9 · 860+ fikr</div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <div className="mb-5 flex gap-1" aria-label="5 yulduz">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-4 w-4 fill-warning text-warning" />)}
              </div>
              <blockquote className="text-base font-medium leading-7 text-foreground">“{testimonial.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-sm font-extrabold text-primary">{testimonial.initials}</span>
                <span><span className="block text-sm font-bold">{testimonial.name}</span><span className="mt-1 block text-xs text-muted-foreground">{testimonial.role}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    <section id="about" className="scroll-mt-24 pb-20 sm:pb-24">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground shadow-panel sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[48px] border-primary-foreground/10" />
          <div className="relative max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-primary-foreground/75"><CheckCircle2 className="h-5 w-5" /> Keyingi manzilingiz shu yerda</span>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">Orzuingizdagi uyni bugun topishni boshlang</h2>
            <p className="mt-4 leading-7 text-primary-foreground/75">Minglab variantlar orasidan o‘zingizga mosini tanlang. NestHaven qidiruvni oson qiladi.</p>
          </div>
          <Button asChild size="xl" variant="secondary" className="relative mt-8 shrink-0 lg:mt-0">
            <Link to="/?view=search">Uylarni ko‘rish <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default HomeSections;
