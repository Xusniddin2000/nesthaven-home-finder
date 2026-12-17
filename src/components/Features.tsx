import { ShieldCheck, Clock3, UsersRound, BadgeCheck } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Tekshirilgan e’lonlar", description: "Har bir mulk va mulkdor ma’lumotlari e’lon joylashishidan oldin tekshiriladi." },
  { icon: Clock3, title: "Tezkor javob", description: "Ko‘rish so‘rovlari tez yetkaziladi, savollaringizga mutaxassislar yordam beradi." },
  { icon: UsersRound, title: "Insoniy yordam", description: "Qidiruvdan shartnoma imzolashgacha tajribali maslahatchi yoningizda bo‘ladi." },
  { icon: BadgeCheck, title: "Shaffof shartlar", description: "Narx, qulayliklar va joylashuv haqida muhim ma’lumotlarni oldindan bilasiz." },
];

const Features = () => (
  <section className="border-y border-border bg-card py-16 sm:py-20" aria-labelledby="features-heading">
    <div className="section-shell">
      <div className="mb-10 max-w-2xl">
        <span className="eyebrow">Nega NestHaven</span>
        <h2 id="features-heading" className="section-heading">Ishonch har bir qadamda</h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="group">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <feature.icon className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-extrabold tracking-tight">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
