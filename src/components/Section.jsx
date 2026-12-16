import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  children,
  titleTone = "default",
}) {
  const titleToneClassName =
    titleTone === "orange"
      ? "text-orange-600"
      : titleTone === "green"
        ? "text-green-500"
        : "";

  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-24">
      <Reveal>
        <h2
          className={`mb-8 text-3xl font-bold tracking-tight sm:mb-10 md:text-4xl ${titleToneClassName}`}
        >
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
