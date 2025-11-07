import { useState, useMemo, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Hero } from '../components/Hero';
import { FilterBar } from '../components/FilterBar';
import { IssueCard } from '../components/IssueCard';
import { FilterState, Issue } from '../lib/types';
import { fetchIssues, getTrendingIssues as apiGetTrendingIssues, voteIssue, getMetaStats } from '../lib/api';

const initialFilters: FilterState = {
  status: 'all',
  category: 'all',
  district: 'all',
  sort: 'attention',
  search: '',
};

export function Home() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [trendingIssues, setTrendingIssues] = useState<Issue[]>([]);
  const [stats, setStats] = useState({ totalIssues: 0, inProcess: 0, fixed: 0, totalVotes: 0 });

  useEffect(() => {
    (async () => {
      const [fetched, trending, meta] = await Promise.all([
        fetchIssues(),
        apiGetTrendingIssues(),
        getMetaStats(),
      ]);
      setIssues(fetched);
      setTrendingIssues(trending);
      setStats(meta);
    })();
  }, []);

  const filteredIssues = useMemo(() => {
    let result = [...issues];

    if (filters.status !== 'all') {
      result = result.filter((issue) => issue.status === filters.status);
    }
    if (filters.category !== 'all') {
      result = result.filter((issue) => issue.category === filters.category);
    }
    if (filters.district !== 'all') {
      result = result.filter((issue) => issue.district === filters.district);
    }

    if (filters.sort === 'newest') {
      result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return result;
  }, [issues, filters]);

  const handleVote = async (issueId: string) => {
    const updated = await voteIssue(issueId, true);
    if (updated) {
      setIssues((prev) => prev.map((i) => (i.id === issueId ? updated : i)));
      toast.success(updated.hasVoted ? 'Vote recorded!' : 'Vote removed');
      const meta = await getMetaStats();
      setStats(meta);
    }
  };

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
    toast.success('Filters reset');
  };

  return (
    <div className="space-y-12">
      <Hero />

      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-red-600">Community buzz</p>
            <h2 className="text-2xl font-bold text-neutral-900">Top Issues</h2>
            <p className="text-sm text-neutral-600">Issues rising fastest based on votes and comments.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <TrendingUp className="h-4 w-4 text-red-600" aria-hidden="true" />
            Updated hourly
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8 xl:col-span-9 xl:grid-cols-3">
            {trendingIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} onVote={handleVote} featured />
            ))}
          </div>
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900">Quick stats</h3>
              <dl className="mt-6 space-y-5 text-sm text-neutral-600">
                <div className="flex items-center justify-between">
                  <dt>Active issues</dt>
                  <dd className="text-xl font-semibold text-blue-600">{stats.totalIssues}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>In progress</dt>
                  <dd className="text-xl font-semibold text-blue-600">{stats.inProcess}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Resolved</dt>
                  <dd className="text-xl font-semibold text-green-600">{stats.fixed}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>Total votes</dt>
                  <dd className="text-xl font-semibold text-blue-600">{stats.totalVotes}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900">Latest Issues</h2>
          <p className="text-sm text-neutral-600">Filter and prioritize the issues that matter to you most.</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <FilterBar filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
          {filteredIssues.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
              <p className="text-neutral-600">No issues match these filters.</p>
              <button
                onClick={handleReset}
                className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} onVote={handleVote} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
