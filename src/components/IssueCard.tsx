import { Link } from 'react-router-dom';
import { MapPin, MessageSquare, Calendar } from 'lucide-react';
import { Issue } from '../lib/types';
import { StatusPill } from './StatusPill';
import { VoteButton } from './VoteButton';
import { CATEGORIES } from '../lib/mock-data';

interface IssueCardProps {
  issue: Issue;
  onVote: (issueId: string) => void;
  featured?: boolean;
}

export function IssueCard({ issue, onVote, featured = false }: IssueCardProps) {
  const category = CATEGORIES.find((c) => c.value === issue.category);
  const timeAgo = getTimeAgo(issue.createdAt);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow ${
        featured ? 'shadow-lg' : 'shadow-sm hover:shadow-md'
      }`}
    >
      <Link to={`/issue/${issue.id}`} className="block">
        <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 to-blue-50 p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-blue-200 p-4 text-sm text-neutral-600">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-blue-700">
              <span>{category?.label ?? 'Issue'}</span>
              <span>{issue.district}</span>
            </div>
            <div className="text-right text-sm font-medium text-neutral-700">{issue.location}</div>
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
              {category?.label ?? 'Issue'}
            </p>
            <Link to={`/issue/${issue.id}`} className="mt-1 block text-xl font-semibold text-neutral-900">
              <span className="line-clamp-2 leading-snug group-hover:text-blue-600">{issue.title}</span>
            </Link>
          </div>
          <StatusPill status={issue.status} size="sm" />
        </div>
        <p className="mt-2 text-sm text-neutral-600 line-clamp-3">{issue.description}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {issue.district}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {timeAgo}
          </span>
        </div>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-neutral-200 pt-4 text-sm text-neutral-600">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                {issue.commentCount}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                {timeAgo}
              </span>
            </div>
            <VoteButton
              votes={issue.votes}
              hasVoted={issue.hasVoted}
              onVote={() => onVote(issue.id)}
              size="sm"
            />
          </div>
        </div>
      </div>
    </article>
  );
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}
