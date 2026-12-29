import { SITE_NAME, SITE_TAGLINE } from "@/lib/navigation";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-racing-green sm:text-4xl">
          {SITE_NAME}
        </h1>
        <p className="text-lg text-forest-green">{SITE_TAGLINE}</p>
      </div>

      <p className="text-base leading-relaxed text-dark-text">
        [Short introduction placeholder outlining professional background,
        current interests and areas of work.]
      </p>

    </div>
  );
}
