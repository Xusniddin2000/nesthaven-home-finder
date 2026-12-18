import { Shield, Clock, Users, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Ishonchli xizmat",
    description: "100% tekshirilgan mulklar va ishonchli mulkdorlar bilan ishlash kafolati.",
  },
  {
    icon: Clock,
    title: "Tezkor jarayon",
    description: "24 soat ichida ko'rishni tashkil etamiz va tez shartnoma imzolaymiz.",
  },
  {
    icon: Users,
    title: "Professional yordam",
    description: "Tajribali mutaxassislarimiz har qadamda yordam berishadi.",
  },
  {
    icon: Award,
    title: "Sifat kafolati",
    description: "Faqat yuqori sifatli va standartlarga javob beruvchi mulklar.",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Nega bizni tanlashadi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
            Afzalliklarimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6 bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl gradient-hero flex items-center justify-center shadow-button mb-5">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
