import Image from "next/image";
import headshot from "@/public/Headshot.jpg";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/navigation";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-racing-green sm:text-[2.75rem] sm:leading-[1.1]">
            {SITE_NAME}
          </h1>
          <p className="text-lg text-forest-green sm:text-xl">{SITE_TAGLINE}</p>
        </div>

        <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-full">
          <Image
            src={headshot}
            alt={SITE_NAME}
            fill
            sizes="240px"
            preload
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="space-y-5 text-base leading-relaxed text-dark-text sm:text-lg">
        <p>
          By training I&apos;m a mechanical engineer with a PhD from Imperial College London. I spent
          several years in the nuclear industry, working on the high-temperature
          structural integrity of alloys for both fission (Sizewell B power station) and fusion
          (the STEP programme).
        </p>

        <p>
          I’m now moving into data science and AI engineering, with a particular
          interest in AI safety and biosecurity. You can see some of my recent work
          on the Projects page.
        </p>
      </div>
    </div>
  );
}