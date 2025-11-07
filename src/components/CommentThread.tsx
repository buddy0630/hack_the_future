import { useState } from 'react';
import { Comment } from '../lib/types';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { MessageSquare, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment: (author: string, text: string, image?: string) => void;
}

export function CommentThread({ comments, onAddComment }: CommentThreadProps) {
  const [isComposing, setIsComposing] = useState(false);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    onAddComment(author.trim(), text.trim());
    setAuthor('');
    setText('');
    setIsComposing(false);
    toast.success('Comment added successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
        <h2 className="flex items-center gap-2 text-neutral-900">
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
          {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
        </h2>
        {!isComposing && (
          <Button onClick={() => setIsComposing(true)} size="sm" className="bg-blue-600 hover:bg-blue-700">
            Add Comment
          </Button>
        )}
      </div>

      {/* Comment Composer */}
      {isComposing && (
        <form onSubmit={handleSubmit} className="bg-neutral-50 border border-neutral-200 p-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="comment-author">Your Name</Label>
              <Input
                id="comment-author"
                type="text"
                placeholder="Enter your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
                className="mt-1.5 border-neutral-300"
              />
            </div>
            <div>
              <Label htmlFor="comment-text">Your Comment</Label>
              <Textarea
                id="comment-text"
                placeholder="Share your thoughts or additional information..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
                rows={4}
                className="mt-1.5 border-neutral-300"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4" aria-hidden="true" />
                Post Comment
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsComposing(false);
                  setAuthor('');
                  setText('');
                }}
                className="border-neutral-300"
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-12 bg-neutral-50 border border-neutral-200">
            <MessageSquare className="h-12 w-12 mx-auto mb-4 text-neutral-400" aria-hidden="true" />
            <p className="text-neutral-600">No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="border-b border-neutral-200 pb-6 last:border-b-0"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white" aria-hidden="true">
                      {comment.author[0].toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-neutral-900">{comment.author}</span>
                    <span className="text-neutral-500">
                      {formatCommentDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="text-neutral-700 whitespace-pre-wrap leading-relaxed">{comment.text}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatCommentDate(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}