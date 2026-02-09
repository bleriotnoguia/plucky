import { getDictionary } from "@/lib/dictionaries";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Features } from "@/components/Features";
import { LockboxSection } from "@/components/LockboxSection";
import { Resources } from "@/components/Resources";
import { Community } from "@/components/Community";
import { Testimonials } from "@/components/Testimonials";
import { CtaSection } from "@/components/CtaSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <main>
      <Hero dict={dict.hero} />
      <About dict={dict.about} />
      <Features dict={dict.features} />
      <LockboxSection dict={dict.lockbox} />
      <Resources dict={dict.resources} />
      <Community dict={dict.community} />
      <Testimonials dict={dict.testimonials} />
      <CtaSection dict={dict.cta} />
    </main>
  );
}
