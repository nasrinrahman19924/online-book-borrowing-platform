import Link from "next/link";

export default function Banner() {
  return (
    <section className="hero min-h-[60vh] bg-base-200">
      <div className="hero-content text-center">
        <div>
          <h1 className="text-5xl font-bold">Find Your Next Read</h1>
          <p className="py-6">Explore thousands of books instantly.</p>
          <Link href="/all-books" className="btn btn-primary">
            Browse Now
          </Link>
        </div>
      </div>
    </section>
  );
}