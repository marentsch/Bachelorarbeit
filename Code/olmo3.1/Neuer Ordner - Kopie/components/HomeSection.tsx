import type { SiteMeta } from "../types";

export default function HomeSection({ siteTitle, siteMeta }: {
  siteTitle: string;
  siteMeta: SiteMeta;
}) {
  return (
    <section className="mb-10 text-center py-12">
      <h1 className="text-4xl font-bold mb-4">{siteTitle}</h1>
      <p className="text-xl mb-6 max-w-2xl">{siteMeta.description}</p>
    </section>
  );
}