import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

interface VoteButtonProps {
  votes: number;
  hasVoted?: boolean;
  onVote: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export function VoteButton({ votes, hasVoted = false, onVote, size = 'md' }: VoteButtonProps) {
  const [isVoted, setIsVoted] = useState(hasVoted);
  const [voteCount, setVoteCount] = useState(votes);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleVote = () => {
    if (!isVoted) {
      setIsVoted(true);
      setVoteCount((prev) => prev + 1);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 300);
    } else {
      setIsVoted(false);
      setVoteCount((prev) => prev - 1);
    }
    onVote();
  };

  const sizeClasses = {
    sm: 'h-8 px-2 gap-1',
    md: 'h-10 px-3 gap-1.5',
    lg: 'h-12 px-4 gap-2',
  };

  const iconSize = {
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <Button
      variant={isVoted ? 'default' : 'outline'}
      className={`${sizeClasses[size]} transition-all duration-200`}
      onClick={handleVote}
      aria-label={isVoted ? `Voted. ${voteCount} votes` : `Vote for this issue. ${voteCount} votes`}
      aria-pressed={isVoted}
    >
      <ArrowUp
        className={`${iconSize[size]} transition-transform ${isVoted ? 'fill-current' : ''}`}
        aria-hidden="true"
      />
      <motion.span
        key={voteCount}
        initial={isAnimating ? { scale: 1.3, y: -5 } : false}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.3, type: 'spring' }}
      >
        {voteCount}
      </motion.span>
    </Button>
  );
}
