import { Rule } from "@/components/shared/decor";
import { InlineWord } from "@/components/shared/inline-word";

const about = [
  <>
    i&apos;m a full stack developer from the philippines. i build full-stack
    web apps with{" "}
    <InlineWord
      href="https://www.typescriptlang.org"
      icon="/icons/typescript.png"
    >typescript</InlineWord>,{" "}
    <InlineWord
      href="https://react.dev"
      icon="/icons/react.svg"
    >react</InlineWord>,{" "}
    <InlineWord
      href="https://nextjs.org"
      icon="/icons/nextjs.png"
      tile
    >next.js</InlineWord>{" "}
    and{" "}
    <InlineWord
      href="https://nodejs.org"
      icon="/icons/node.png"
      plain
    >node</InlineWord>, and i also do open source work in{" "}
    <InlineWord
      href="https://www.rust-lang.org"
      icon="/icons/rust.svg"
      plain
    >rust</InlineWord>.
  </>,
  <>
    lately i&apos;ve been building{" "}
    <InlineWord
      href="https://github.com/getshrike/shrike"
      icon="/icons/shrike.svg"
      preview="/projects/shrike-live.webp"
    >shrike</InlineWord>, an open source cli that deletes dead code ai tools
    leave behind, and{" "}
    <InlineWord
      href="https://requo.app"
      icon="/icons/requo.svg"
      preview="/projects/requo-light.webp"
    >requo</InlineWord>, software for service businesses to manage inquiries
    and send quotes.
  </>,
];

export function About() {
  return (
    <section id="about" className="w-full scroll-mt-20 px-5 sm:px-6">
      <div className="flex items-baseline justify-between gap-4 pt-4 pb-3">
        <h2 className="font-serif text-[30px] leading-[1.1] tracking-[-0.01em]">
          about
        </h2>
      </div>
      <Rule />
      <div className="flex flex-col gap-3.5 pt-[22px] pb-[30px] text-[15px] leading-[1.75] text-body [&_strong]:font-medium [&_strong]:text-foreground">
        {about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
