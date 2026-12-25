import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-navy pb-24 pt-[150px] text-white lg:pb-32 lg:pt-[190px]">
      <div className="shell">
        <p className="label-overline text-champagne">Error 404</p>
        <h1 className="mt-5 max-w-xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.06]">
          This address is not on our books
        </h1>
        <p className="mt-5 max-w-md text-[14px] leading-relaxed text-white/60">
          The page you were looking for has moved or never existed. Our current portfolio is a
          short walk away.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center gap-2 rounded-[5px] bg-white px-5 text-[13px] font-medium text-navy transition-colors hover:bg-ivory"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            to="/properties"
            className="inline-flex h-11 items-center rounded-[5px] border border-white/35 px-5 text-[13px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
          >
            Browse properties
          </Link>
        </div>
      </div>
    </section>
  );
}
