import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../lib/mock-data';
import { Comment, Issue } from '../lib/types';
import { StatusPill } from '../components/StatusPill';
import { VoteButton } from '../components/VoteButton';
import { CommentThread } from '../components/CommentThread';
import { StatusTimeline } from '../components/StatusTimeline';
import { Button } from '../components/ui/button';
import { ArrowLeft, MapPin, Calendar, User, Share2, Flag } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { fetchIssueById, fetchCommentsByIssue, voteIssue, addComment } from '../lib/api';

export function IssueDetail() {
	const { id } = useParams<{ id: string }>();
	const [issue, setIssue] = useState<Issue | undefined>(undefined);
	const [comments, setComments] = useState<Comment[]>([]);
	const [hasVoted, setHasVoted] = useState(false);
	const [voteCount, setVoteCount] = useState(0);

	useEffect(() => {
		if (!id) return;
		(async () => {
			const [fetchedIssue, fetchedComments] = await Promise.all([
				fetchIssueById(id),
				fetchCommentsByIssue(id),
			]);
			setIssue(fetchedIssue);
			setComments(fetchedComments);
			setHasVoted(!!fetchedIssue?.hasVoted);
			setVoteCount(fetchedIssue?.votes ?? 0);
		})();
	}, [id]);

	// Get related issues placeholder: compute later if needed via API; keep empty for now
	const relatedIssues = useMemo(() => {
		return [] as Issue[];
	}, []);

	if (!issue) {
		return (
			<div className="container mx-auto px-4 py-12">
				<div className="text-center py-16 bg-white border border-neutral-300">
					<h1 className="text-neutral-900 mb-4">Issue Not Found</h1>
					<p className="text-neutral-600 mb-6">
						The issue you're looking for doesn't exist or has been removed.
					</p>
					<Button asChild>
						<Link to="/">
							<ArrowLeft className="h-4 w-4 mr-2" />
							Back to Home
						</Link>
					</Button>
				</div>
			</div>
		);
	}

	const category = CATEGORIES.find((c) => c.value === issue.category);

	const handleVote = async () => {
		const updated = await voteIssue(issue.id, true);
		if (updated) {
			setHasVoted(!!updated.hasVoted);
			setVoteCount(updated.votes);
			setIssue(updated);
			toast.success(updated.hasVoted ? 'Vote recorded!' : 'Vote removed');
		}
	};

	const handleShare = () => {
		if (navigator.share) {
			navigator.share({
				title: issue.title,
				text: issue.description,
				url: window.location.href,
			});
		} else {
			navigator.clipboard.writeText(window.location.href);
			toast.success('Link copied to clipboard!');
		}
	};

	const handleReport = () => {
		toast.success('Issue reported to moderators');
	};

	const handleAddComment = async (author: string, text: string) => {
		if (!id) return;
		const newComment = await addComment(id, author, text);
		setComments((prev) => [...prev, newComment]);
	};

	return (
		<div className="bg-neutral-100 min-h-screen">
			<div className="container mx-auto px-4 py-4 md:py-8">
				{/* Back Button */}
				<Button variant="ghost" asChild className="mb-4 md:mb-6 gap-2">
					<Link to="/">
						<ArrowLeft className="h-4 w-4" />
						Back to Issues
					</Link>
				</Button>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
					{/* Main Content */}
					<div className="lg:col-span-2 space-y-4 md:space-y-6">
						{/* Header */}
						<article className="bg-white border border-neutral-300 p-4 md:p-6 lg:p-8">
							<div className="mb-4 md:mb-6">
								{category && (
									<span className="text-neutral-600 uppercase tracking-wide text-xs mb-3 block">
										{category.label}
									</span>
								)}
								<h1 className="text-neutral-900 mb-3 md:mb-4">{issue.title}</h1>
							</div>

							{/* Meta Info */}
							<div className="flex flex-wrap gap-3 md:gap-4 text-neutral-600 text-sm mb-4 md:mb-6 pb-4 md:pb-6 border-b border-neutral-200">
								<div className="flex items-center gap-2">
									<User className="h-3.5 w-3.5" aria-hidden="true" />
									<span>By {issue.author}</span>
								</div>
								<div className="flex items-center gap-2">
									<Calendar className="h-3.5 w-3.5" aria-hidden="true" />
									<span>
										{issue.createdAt.toLocaleDateString('en-US', {
											year: 'numeric',
											month: 'long',
											day: 'numeric',
										})}
									</span>
								</div>
								<div className="flex items-center gap-2">
									<MapPin className="h-3.5 w-3.5" aria-hidden="true" />
									<span>{issue.location}</span>
								</div>
							</div>

							{/* Status & Actions */}
							<div className="flex flex-wrap items-center gap-2 md:gap-3 mb-6 md:mb-8 pb-4 md:pb-6 border-b border-neutral-200">
								<StatusPill status={issue.status} />
								<VoteButton
									votes={voteCount}
									hasVoted={hasVoted}
									onVote={handleVote}
									size="md"
								/>
								<Button variant="outline" size="sm" onClick={handleShare} className="gap-2 border-neutral-300">
									<Share2 className="h-4 w-4" aria-hidden="true" />
									<span className="hidden sm:inline">Share</span>
								</Button>
								<Button variant="outline" size="sm" onClick={handleReport} className="gap-2 border-neutral-300 text-red-600 hover:text-red-700">
									<Flag className="h-4 w-4" aria-hidden="true" />
									<span className="hidden sm:inline">Report</span>
								</Button>
							</div>

							{/* Description */}
							<div className="prose max-w-none">
								<p className="text-neutral-800 leading-relaxed whitespace-pre-wrap">
									{issue.description}
								</p>
							</div>

							{/* Tags */}
							{issue.tags && issue.tags.length > 0 && (
								<div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-neutral-200">
									<div className="flex flex-wrap gap-2">
										{issue.tags.map((tag) => (
											<span
												key={tag}
												className="px-2.5 py-1 bg-neutral-200 text-neutral-700 uppercase tracking-wide text-xs"
											>
												{tag}
											</span>
										))}
									</div>
								</div>
							)}
						</article>

						{/* Map Placeholder */}
						<div className="bg-white border border-neutral-300 p-4 md:p-6">
							<h2 className="text-neutral-900 mb-4">Location</h2>
							<div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border border-neutral-200">
								<div className="text-center p-4">
									<MapPin className="h-10 w-10 md:h-12 md:w-12 mx-auto mb-3 text-blue-600" aria-hidden="true" />
									<p className="text-neutral-700">{issue.location}</p>
									<p className="text-neutral-600 text-sm">{issue.district}</p>
								</div>
							</div>
						</div>

						{/* Comments */}
						<div className="bg-white border border-neutral-300 p-4 md:p-6">
							<CommentThread comments={comments} onAddComment={handleAddComment} />
						</div>
					</div>

					{/* Sidebar */}
					<div className="space-y-4 md:space-y-6">
						{/* Status Timeline */}
						{issue.statusHistory && (
							<StatusTimeline
								statusHistory={issue.statusHistory}
								currentStatus={issue.status}
							/>
						)}

						{/* Related Issues (placeholder removed in service refactor) */}
					</div>
				</div>
			</div>
		</div>
	);
}