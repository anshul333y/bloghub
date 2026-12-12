import { Link } from "react-router";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function Navbar() {
  return (
    <nav className="border-b border-black/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-serif text-3xl font-bold tracking-tight">
          Blog<span className="text-[#66836A]">Hub</span>
        </Link>

        <div className="flex items-center gap-5">
          <Link
            to="/signin"
            className="text-sm text-gray-700 transition hover:text-[#66836A]"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="rounded-full bg-black px-5 py-2.5 text-sm text-white transition hover:bg-[#66836A]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl flex-1 items-center gap-12 px-6 py-10 md:grid-cols-2">
      <div>
        <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#66836A]">
          A HOME FOR CURIOUS MINDS
        </p>

        <h1 className="font-serif text-6xl leading-[1.05] tracking-tight text-[#242424] lg:text-8xl">
          Ideas are meant to be{" "}
          <span className="italic text-[#66836A]">shared.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg leading-8 text-gray-600">
          Discover stories, perspectives and ideas from people who love to
          think, create and explore.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            to="/signup"
            className="flex items-center gap-3 rounded-full bg-black px-7 py-4 text-sm text-white transition hover:bg-[#66836A]"
          >
            Start reading <ArrowIcon />
          </Link>

          <Link
            to="/signin"
            className="text-sm text-gray-700 underline underline-offset-4 hover:text-[#66836A]"
          >
            Start writing
          </Link>
        </div>
      </div>

      <div className="relative flex min-h-85 items-center justify-center overflow-hidden bg-[#E9E8D9] lg:min-h-105">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full border-35] border-[#C5D1B8]" />

        <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-[#A9B89D]" />

        <div className="relative z-10 max-w-xs -rotate-3 border border-black/10 bg-[#FAF9F6] p-8 shadow-xl">
          <span className="text-xs tracking-widest text-[#66836A]">
            THE DAILY THOUGHT
          </span>

          <p className="mt-6 font-serif text-4xl leading-tight text-[#242424]">
            "Every great idea starts with a question."
          </p>

          <div className="mt-8 h-px bg-black/20" />

          <p className="mt-4 text-xs tracking-widest text-gray-500">
            READ · THINK · CREATE
          </p>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    number: "01",
    title: "Thoughtful Writing",
    description: "A quiet space to turn your ideas into stories worth sharing.",
  },
  {
    number: "02",
    title: "Stories That Matter",
    description:
      "Publish your perspective and give your ideas a place to be discovered.",
  },
  {
    number: "03",
    title: "A Curious Community",
    description:
      "Explore fresh perspectives and learn from people around the world.",
  },
];

function Features() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 pb-10 md:grid-cols-3">
      {features.map((feature) => (
        <div key={feature.number} className="border-t border-black/15 pt-5">
          <span className="font-serif text-sm text-[#66836A]">
            {feature.number}
          </span>

          <h3 className="mt-4 font-serif text-2xl text-[#242424]">
            {feature.title}
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-[#FAF9F6] text-[#242424]">
      <Navbar />
      <Hero />
      <Features />
    </main>
  );
}
