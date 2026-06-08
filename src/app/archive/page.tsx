import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { drops } from "@/data/drops";
import { getDropProgress } from "@/lib/commerce";

export default function ArchivePage() {
  return (
    <>
      <section className="page-intro">
        <span>Archive / Past And Future Windows</span>
        <h1>DROP LOG</h1>
        <p>Every release lives as data, so the archive can be re-ordered, renamed, or replaced cleanly.</p>
      </section>
      <section className="archive-list" aria-label="Drop archive">
        {drops.map((drop) => {
          const progress = getDropProgress(drop.id);

          return (
            <article className="archive-row" key={drop.id}>
              <div>
                <span>{drop.status.toUpperCase()}</span>
                <h2>{drop.title}</h2>
              </div>
              <p>{drop.summary}</p>
              <div>
                <span>{new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(drop.releaseAt))}</span>
                <span>
                  {progress.itemCount} items / {progress.soldOutCount} sold out
                </span>
              </div>
              <Link href="/shop" aria-label={`View ${drop.title}`}>
                <ArrowUpRight size={22} strokeWidth={2.6} />
              </Link>
            </article>
          );
        })}
      </section>
    </>
  );
}
