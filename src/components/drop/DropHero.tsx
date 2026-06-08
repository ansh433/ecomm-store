import { siteConfig } from "@/config/site";

const letterDirections = ["bottom", "bottom", "left", "top", "bottom", "right"];

export function DropHero() {
  return (
    <section className="drop-hero" aria-labelledby="drop-hero-title">
      <div className="drop-hero__brandline">
        <h1 className="drop-hero__wordmark" id="drop-hero-title" aria-label={siteConfig.brandName}>
          {siteConfig.brandName.split("").map((letter, index) => (
            <span
              className="drop-hero__letter-mask"
              data-hero-letter-mask
              data-direction={letterDirections[index] ?? "bottom"}
              aria-hidden="true"
              key={`${letter}-${index}`}
            >
              <span className="drop-hero__letter" data-hero-letter>
                {letter}
              </span>
            </span>
          ))}
        </h1>
        <span className="drop-hero__registered" aria-hidden="true">
          R
        </span>
      </div>
      <div className="drop-hero__notes" aria-label="Drop notes">
        <div className="drop-hero__note">
          <strong>COLD</strong>
        </div>
        <div className="drop-hero__note">
          <strong>GEAR</strong>
        </div>
        <div className="drop-hero__note">
          <strong>
            <span>Technical layer</span>
            <span>Heavyweight basics</span>
            <span>Small run accessories</span>
          </strong>
        </div>
        <div className="drop-hero__note">
          <strong>Worldwide ready</strong>
        </div>
      </div>
    </section>
  );
}
