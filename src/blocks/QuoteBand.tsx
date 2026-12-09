import ButtonLink from "../core/ButtonLink";
import { text } from "../theme/text";

export default function QuoteBand() {
  return (
    <section className="grid gap-4 bg-forest px-5 py-12 text-mint sm:grid-cols-[1fr_auto] sm:items-center sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:py-18">
      <div className="grid gap-3">
        <h2 className={text({ variant: "display-l", className: "max-sm:tracking-[-1px]" })}>
          Ready when you are.
        </h2>
        <p
          className={text({
            variant: "body-l",
            className: "text-cream max-sm:text-base max-sm:leading-[1.55]",
          })}
        >
          Free estimate · reply within 24 hours
        </p>
      </div>
      <ButtonLink to="/quote" variant="accent">
        Get a quote
      </ButtonLink>
    </section>
  );
}
