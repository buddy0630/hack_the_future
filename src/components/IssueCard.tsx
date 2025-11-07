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

  if (featured) {
    return (
      <article className="bg-white border border-neutral-300 overflow-hidden hover:shadow-lg transition-shadow">
        <Link to={`/issue/${issue.id}`} className="block">
          <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
            <div className="text-center p-4">
              {category && (
                <div className="text-4xl mb-2" aria-hidden="true">{category.icon}</div>
              )}
              <p className="text-neutral-600 text-sm">{issue.location}</p>
            </div>
          </div>
        </Link>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            {category && (
              <span className="text-neutral-600 uppercase tracking-wide text-xs">{category.label}</span>
            )}
            <StatusPill status={issue.status} size="sm" />
          </div>
          <Link to={`/issue/${issue.id}`} className="block group mb-2">
            <h3 className="text-neutral-900 group-hover:text-blue-600 transition-colors leading-tight">
              {issue.title}
            </h3>
          </Link>
          <p className="text-neutral-600 text-sm line-clamp-2 mb-3">
            {issue.description}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-neutral-200">
            <div className="flex items-center gap-3 text-neutral-600 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {timeAgo}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                {issue.commentCount}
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
      </article>
    );
  }

  return (
    <article className="bg-white border-b border-neutral-300 p-4 md:p-6 hover:bg-neutral-50 transition-colors">
      <div className="flex gap-4 md:gap-6">
        {/* Thumbnail */}
        <Link to={`/issue/${issue.id}`} className="hidden sm:block flex-shrink-0">
          <div className="w-32 md:w-40 h-24 md:h-28 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border border-neutral-200">
            {category && (
              <span className="text-2xl md:text-3xl" aria-hidden="true">{category.icon}</span>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
            <div className="flex-1 min-w-0">
              {category && (
                <span className="text-neutral-600 uppercase tracking-wide text-xs inline-block mb-2">
                  {category.label}
                </span>
              )}
              <Link to={`/issue/${issue.id}`} className="block group">
                <h3 className="text-neutral-900 group-hover:text-blue-600 transition-colors mb-2">
                  {issue.title}
                </h3>
              </Link>
              <p className="text-neutral-600 text-sm line-clamp-2 mb-3">
                {issue.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-neutral-600 text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="truncate">{issue.location}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {timeAgo}
                </span>
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  {issue.commentCount}
                </span>
              </div>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end gap-2">
              <StatusPill status={issue.status} size="sm" />
              <VoteButton
                votes={issue.votes}
                hasVoted={issue.hasVoted}
                onVote={() => onVote(issue.id)}
                size="sm"
              />
            </div>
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