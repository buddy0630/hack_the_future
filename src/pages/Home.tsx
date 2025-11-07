import { useState, useMemo, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { FilterBar } from '../components/FilterBar';
import { IssueCard } from '../components/IssueCard';
import { FilterState, Issue } from '../lib/types';
import { TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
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

	// Filter and sort issues
	const filteredIssues = useMemo(() => {
		let result = [...issues];

		// Apply filters
		if (filters.status !== 'all') {
			result = result.filter((issue) => issue.status === filters.status);
		}
		if (filters.category !== 'all') {
			result = result.filter((issue) => issue.category === filters.category);
		}
		if (filters.district !== 'all') {
			result = result.filter((issue) => issue.district === filters.district);
		}

		// Apply sorting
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
		<div className="bg-neutral-100">
			<Hero />

			<div className="container mx-auto px-4 py-6 md:py-8">
				{/* Trending Section */}
				<section className="mb-6 md:mb-8">
					<div className="flex items-center gap-2 mb-4 md:mb-6">
						<TrendingUp className="h-5 w-5 text-red-600" aria-hidden="true" />
						<h2 className="text-neutral-900">Top Issues</h2>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
						{trendingIssues.map((issue) => (
							<IssueCard key={issue.id} issue={issue} onVote={handleVote} featured />
						))}
					</div>
				</section>

				{/* Main Feed */}
				<section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
					{/* Main Content */}
					<div className="lg:col-span-3">
						<div className="mb-4">
							<h2 className="text-neutral-900">Latest Issues</h2>
						</div>

						<div className="bg-white border border-neutral-300 mb-6">
							<div className="p-3 md:p-4 border-b border-neutral-200">
								<FilterBar
									filters={filters}
									onFilterChange={handleFilterChange}
									onReset={handleReset}
								/>
							</div>

							{filteredIssues.length === 0 ? (
								<div className="text-center py-12 md:py-16">
									<p className="text-neutral-600 mb-4">
										No issues found matching your filters.
									</p>
									<button
										onClick={handleReset}
										className="text-blue-600 hover:text-blue-700 underline"
									>
										Clear filters
									</button>
								</div>
							) : (
								<div>
									{filteredIssues.map((issue) => (
										<IssueCard key={issue.id} issue={issue} onVote={handleVote} />
									))}
								</div>
							)}
						</div>
					</div>

					{/* Sidebar */}
					<aside className="lg:col-span-1">
						<div className="bg-white border border-neutral-300 p-4 md:p-6 sticky top-20">
							<h3 className="text-neutral-900 mb-4">Quick Stats</h3>
							<div className="space-y-4">
								<div>
									<div className="text-blue-600 mb-1 text-xl">{stats.totalIssues}</div>
									<p className="text-neutral-600 text-sm">Active Issues</p>
								</div>
								<div className="border-t border-neutral-200 pt-4">
									<div className="text-blue-600 mb-1 text-xl">
										{stats.inProcess}
									</div>
									<p className="text-neutral-600 text-sm">In Progress</p>
								</div>
								<div className="border-t border-neutral-200 pt-4">
									<div className="text-green-600 mb-1 text-xl">
										{stats.fixed}
									</div>
									<p className="text-neutral-600 text-sm">Resolved</p>
								</div>
								<div className="border-t border-neutral-200 pt-4">
									<div className="text-blue-600 mb-1 text-xl">
										{stats.totalVotes}
									</div>
									<p className="text-neutral-600 text-sm">Total Votes</p>
								</div>
							</div>
						</div>
					</aside>
				</section>
			</div>
		</div>
	);
}