import { IssueStatus } from '../lib/types';

interface StatusPillProps {
  status: IssueStatus;
  size?: 'sm' | 'md';
}

const statusConfig = {
  new: {
    label: 'New',
    className: 'bg-blue-600 text-white',
  },
  'in-process': {
    label: 'In Process',
    className: 'bg-amber-600 text-white',
  },
  fixed: {
    label: 'Fixed',
    className: 'bg-green-600 text-white',
  },
  'not-fixed': {
    label: 'Not Fixed',
    className: 'bg-red-600 text-white',
  },
};

export function StatusPill({ status, size = 'md' }: StatusPillProps) {
  const config = statusConfig[status];
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1';

  return (
    <span
      className={`inline-flex items-center rounded font-medium uppercase tracking-wide ${config.className} ${sizeClasses}`}
      role="status"
      aria-label={`Status: ${config.label}`}
    >
      {config.label}
    </span>
  );
}