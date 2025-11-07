import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp } from 'lucide-react';
import { CATEGORIES } from '../lib/mock-data';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { fetchIssues } from '../lib/api';
import { Issue } from '../lib/types';

export function Categories() {
  const [searchQuery, setSearchQuery] = useState('');
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    (async () => {
      const fetched = await fetchIssues();
      setIssues(fetched);
    })();
  }, []);

  const categoryStats = CATEGORIES.map((category) => {
    const issuesInCat = issues.filter((issue) => issue.category === category.value);
    const totalVotes = issuesInCat.reduce((sum, issue) => sum + issue.votes, 0);
    return {
      ...category,
      issueCount: issuesInCat.length,
      totalVotes,
    };
  }).sort((a, b) => b.issueCount - a.issueCount);

  const filteredCategories = categoryStats.filter((cat) =>
    cat.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-neutral-900">Issue Categories</h1>
        <p className="mt-3 text-neutral-600">
          Browse issues by category to find topics that matter most to you. Vote and comment to help prioritize
          community needs.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <label htmlFor="category-search" className="sr-only">
            Search categories
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
            <Input
              id="category-search"
              type="search"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center text-neutral-600">
          No categories found matching your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCategories.map((category) => (
            <Card
              key={category.value}
              className="group flex h-full flex-col rounded-2xl border border-neutral-200 p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <Link to={`/?category=${category.value}`} className="flex flex-1 flex-col text-center">
                <div className="text-5xl transition-transform group-hover:scale-110" aria-hidden="true">
                  {category.icon}
                </div>
                <h2 className="mt-4 text-xl font-semibold text-neutral-900 group-hover:text-blue-600">
                  {category.label}
                </h2>
                <div className="mt-4 flex items-center justify-center gap-4 text-sm text-neutral-600">
                  <span className="inline-flex items-center gap-1">
                    <span className="font-semibold text-blue-600">{category.issueCount}</span>
                    issues
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-orange-500" aria-hidden="true" />
                    {category.totalVotes}
                  </span>
                </div>
                <Button variant="outline" className="mt-6 w-full">
                  Browse Issues
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      )}

      <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-10 text-center">
        <h2 className="text-2xl font-semibold text-neutral-900">Community Impact</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ImpactStat label="Total Issues Reported" value={issues.length.toString()} />
          <ImpactStat
            label="Community Votes"
            value={issues.reduce((sum, issue) => sum + issue.votes, 0).toString()}
          />
          <ImpactStat
            label="Issues Resolved"
            value={issues.filter((i) => i.status === 'fixed').length.toString()}
          />
        </div>
      </div>

      <div className="text-center">
        <p className="text-neutral-600">Don’t see your issue category? Post it anyway!</p>
        <Button asChild size="lg" className="mt-4">
          <Link to="/post">Post an Issue</Link>
        </Button>
      </div>
    </div>
  );
}

function ImpactStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm">
      <p className="text-3xl font-semibold text-blue-600">{value}</p>
      <p className="mt-2 text-sm text-neutral-600">{label}</p>
    </div>
  );
}
