import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="py-10 sm:py-12 lg:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Trending now
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
            Join the movement to fix local issues and strengthen our community
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-700">
            Voice your concerns, vote on what matters, and collaborate with neighbors to create real
            change. Your community needs your voice.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 rounded-lg bg-blue-600 px-6 text-base hover:bg-blue-700">
              <Link to="/post" className="inline-flex items-center gap-2">
                Report an Issue
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-lg px-6 text-base text-neutral-900 hover:bg-neutral-50"
            >
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[16/10] rounded-2xl border border-neutral-200 bg-gradient-to-br from-blue-50 to-white p-6">
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-blue-600">Community impact</p>
                <p className="mt-2 text-3xl font-semibold text-neutral-900">1,200+</p>
                <p className="text-sm text-neutral-600">issues tracked citywide</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-white/80 p-4 text-center">
                  <p className="text-2xl font-semibold text-blue-600">320</p>
                  <p className="text-neutral-600">Resolved</p>
                </div>
                <div className="rounded-xl bg-white/80 p-4 text-center">
                  <p className="text-2xl font-semibold text-blue-600">4.8k</p>
                  <p className="text-neutral-600">Votes this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
