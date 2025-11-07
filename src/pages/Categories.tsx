import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../lib/mock-data';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, TrendingUp } from 'lucide-react';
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

	// Get issue count per category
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
		<div className="container mx-auto px-4 py-12">
			{/* Header */}
			<div className="max-w-3xl mx-auto text-center mb-12">
				<h1 className="text-neutral-900 mb-4">Issue Categories</h1>
				<p className="text-neutral-600 mb-8">
					Browse issues by category to find topics that matter most to you. Vote and comment to help prioritize community needs.
				</p>

				{/* Search */}
				<div className="relative max-w-md mx-auto">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" aria-hidden="true" />
					<Input
						type="search"
						placeholder="Search categories..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="pl-10"
						aria-label="Search categories"
					/>
				</div>
			</div>

			{/* Categories Grid */}
			{filteredCategories.length === 0 ? (
				<div className="text-center py-16 bg-white rounded-xl border border-neutral-200">
					<p className="text-neutral-600">No categories found matching your search.</p>
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredCategories.map((category) => (
						<Card
							key={category.value}
							className="p-6 hover:shadow-lg transition-all hover:border-blue-300 group"
						>
							<Link to={`/?category=${category.value}`}>
								<div className="text-center">
									{/* Icon */}
									<div className="text-5xl mb-4 group-hover:scale-110 transition-transform" aria-hidden="true">
										{category.icon}
									</div>

									{/* Title */}
									<h2 className="text-neutral-900 mb-2 group-hover:text-blue-600 transition-colors">
										{category.label}
									</h2>

									{/* Stats */}
									<div className="flex items-center justify-center gap-4 text-neutral-600 mb-4">
										<div className="flex items-center gap-1">
											<span className="text-blue-600">{category.issueCount}</span>
											<span>issues</span>
										</div>
										<div className="flex items-center gap-1">
											<TrendingUp className="h-4 w-4 text-orange-600" aria-hidden="true" />
											<span>{category.totalVotes}</span>
										</div>
									</div>

									{/* CTA */}
									<Button variant="outline" className="w-full group-hover:bg-blue-50 group-hover:border-blue-300">
										Browse Issues
									</Button>
								</div>
							</Link>
						</Card>
					))}
				</div>
			)}

			{/* Quick Stats */}
			<div className="mt-16 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-200 p-8">
				<h2 className="text-neutral-900 text-center mb-8">Community Impact</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					<div className="text-center">
						<div className="text-blue-600 mb-2">{issues.length}</div>
						<p className="text-neutral-600">Total Issues Reported</p>
					</div>
					<div className="text-center">
						<div className="text-blue-600 mb-2">
							{issues.reduce((sum, issue) => sum + issue.votes, 0)}
						</div>
						<p className="text-neutral-600">Community Votes</p>
					</div>
					<div className="text-center">
						<div className="text-blue-600 mb-2">
							{issues.filter((i) => i.status === 'fixed').length}
						</div>
						<p className="text-neutral-600">Issues Resolved</p>
					</div>
				</div>
			</div>

			{/* CTA */}
			<div className="mt-12 text-center">
				<p className="text-neutral-600 mb-4">
					Don't see your issue category? Post it anyway!
				</p>
				<Button asChild size="lg">
					<Link to="/post">Post an Issue</Link>
				</Button>
			</div>
		</div>
	);
}
