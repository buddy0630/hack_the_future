import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, Share2, Flag } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { CATEGORIES } from '../lib/mock-data';
import { Comment, Issue } from '../lib/types';
import { StatusPill } from '../components/StatusPill';
import { VoteButton } from '../components/VoteButton';
import { CommentThread } from '../components/CommentThread';
import { StatusTimeline } from '../components/StatusTimeline';
import { Button } from '../components/ui/button';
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

  if (!issue) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-neutral-900">Issue not found</h1>
        <p className="mt-3 text-neutral-600">The issue you’re looking for is unavailable.</p>
        <Button asChild className="mt-6">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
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
    try {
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
    } catch (err) {
      toast.error('Unable to share right now');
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
    <div className="space-y-6">
      <Button variant="ghost" asChild className="inline-flex gap-2 text-neutral-600 hover:text-neutral-900">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Back to Issues
        </Link>
      </Button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8 xl:col-span-9">
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-6 space-y-3">
              {category && (
                <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {category.label}
                </span>
              )}
              <h1 className="text-3xl font-semibold text-neutral-900">{issue.title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4" aria-hidden="true" /> By {issue.author}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {issue.createdAt.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {issue.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-b border-neutral-200 py-4">
              <StatusPill status={issue.status} />
              <VoteButton votes={voteCount} hasVoted={hasVoted} onVote={handleVote} size="md" />
              <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleReport}
                className="gap-2 text-red-600 hover:text-red-700"
              >
                <Flag className="h-4 w-4" aria-hidden="true" />
                Report
              </Button>
            </div>

            <div className="prose mt-6 max-w-none text-neutral-800">
              <p className="leading-relaxed">{issue.description}</p>
            </div>

            {issue.tags && issue.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {issue.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900">Location</h2>
            <div className="mt-4 aspect-video rounded-2xl border border-dashed border-neutral-300 bg-gradient-to-br from-blue-50 to-white">
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-neutral-600">
                <MapPin className="h-10 w-10 text-blue-600" aria-hidden="true" />
                <p className="font-medium text-neutral-900">{issue.location}</p>
                <p className="text-sm text-neutral-600">{issue.district}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <CommentThread comments={comments} onAddComment={handleAddComment} />
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 self-start">
          {issue.statusHistory && (
            <StatusTimeline statusHistory={issue.statusHistory} currentStatus={issue.status} />
          )}
        </aside>
      </div>
    </div>
  );
}
