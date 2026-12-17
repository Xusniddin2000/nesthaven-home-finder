import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, Clock3 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const [emailError, setEmailError] = useState("");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") || "");
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setEmailError("To‘g‘ri email manzilini kiriting.");
      return;
    }
    setEmailError("");
    form.reset();
    toast.success("Email manzilingiz qabul qilindi", { description: "Bu namoyish rejimi — obuna xizmati hali ulanmagan." });
  };

  return (
    <footer className="border-t border-border bg-card">
      <div className="section-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1.2fr] lg:gap-12">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">Yangi uyni topishni sodda, xavfsiz va yoqimli tajribaga aylantiradigan ko‘chmas mulk platformasi.</p>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Clock3 className="h-4 w-4 text-primary" /> Har kuni 09:00–20:00</div>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider">Sahifalar</h2>
          <ul className="mt-5 space-y-3 text-sm font-medium text-muted-foreground">
            <li><Link to="/" className="inline-flex min-h-8 items-center hover:text-primary">Bosh sahifa</Link></li>
            <li><Link to="/?view=search" className="inline-flex min-h-8 items-center hover:text-primary">Barcha uylar</Link></li>
            <li><Link to="/?view=favorites" className="inline-flex min-h-8 items-center hover:text-primary">Saralanganlar</Link></li>
            <li><Link to="/?view=history" className="inline-flex min-h-8 items-center hover:text-primary">Ko‘rilgan uylar</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider">Aloqa</h2>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span>Toshkent shahri,<br />Amir Temur ko‘chasi, 15</span></li>
            <li><a href="tel:+998901234567" className="flex min-h-8 items-center gap-3 hover:text-primary"><Phone className="h-5 w-5 text-primary" />+998 90 123 45 67</a></li>
            <li><a href="mailto:info@nesthaven.uz" className="flex min-h-8 items-center gap-3 break-all hover:text-primary"><Mail className="h-5 w-5 shrink-0 text-primary" />info@nesthaven.uz</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wider">Yangi uylardan xabardor bo‘ling</h2>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">Haftalik tanlangan e’lonlar va foydali maslahatlarni email orqali oling.</p>
          <form onSubmit={subscribe} className="mt-5" noValidate>
            <label htmlFor="newsletter-email" className="sr-only">Email manzilingiz</label>
            <div className="flex gap-2">
              <Input id="newsletter-email" name="email" type="email" placeholder="Email manzilingiz" className="h-12 min-w-0" onChange={() => setEmailError("")} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? "newsletter-error" : undefined} />
              <Button type="submit" size="icon" className="h-12 w-12" aria-label="Yangiliklarga obuna bo‘lish"><Send /></Button>
            </div>
            {emailError && <p id="newsletter-error" className="mt-2 text-xs font-semibold text-destructive">{emailError}</p>}
          </form>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="section-shell flex flex-col gap-3 py-6 text-xs font-medium text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NestHaven. Barcha huquqlar himoyalangan.</p>
          <p>Uy topish — yangi hayotni boshlash.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
