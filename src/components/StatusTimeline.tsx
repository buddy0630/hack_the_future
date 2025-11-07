import { StatusUpdate, IssueStatus } from '../lib/types';
import { Check, Clock, X, AlertCircle } from 'lucide-react';

interface StatusTimelineProps {
  statusHistory: StatusUpdate[];
  currentStatus: IssueStatus;
}

const statusConfig = {
  new: {
    label: 'Reported',
    icon: AlertCircle,
    color: 'blue',
  },
  'in-process': {
    label: 'In Process',
    icon: Clock,
    color: 'amber',
  },
  fixed: {
    label: 'Fixed',
    icon: Check,
    color: 'green',
  },
  'not-fixed': {
    label: 'Not Fixed',
    icon: X,
    color: 'red',
  },
};

export function StatusTimeline({ statusHistory, currentStatus }: StatusTimelineProps) {
  // Create a timeline with all possible statuses
  const allStatuses: IssueStatus[] = ['new', 'in-process', 'fixed'];
  
  // If current status is not-fixed, replace fixed with not-fixed
  if (currentStatus === 'not-fixed') {
    allStatuses[2] = 'not-fixed';
  }

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <h3 className="text-neutral-900 mb-6">Status Timeline</h3>
      
      <div className="space-y-6">
        {allStatuses.map((status, index) => {
          const config = statusConfig[status];
          const Icon = config.icon;
          const update = statusHistory.find((u) => u.status === status);
          const isActive = update !== undefined;
          const isCurrent = status === currentStatus;
          const isLast = index === allStatuses.length - 1;

          return (
            <div key={status} className="flex gap-4">
              {/* Icon */}
              <div className="relative flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                    isActive
                      ? `border-${config.color}-600 bg-${config.color}-50`
                      : 'border-neutral-300 bg-neutral-50'
                  } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isActive ? `text-${config.color}-600` : 'text-neutral-400'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                {!isLast && (
                  <div
                    className={`w-0.5 h-12 mt-2 ${
                      isActive ? `bg-${config.color}-300` : 'bg-neutral-200'
                    }`}
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <h4
                    className={`${
                      isActive ? 'text-neutral-900' : 'text-neutral-500'
                    }`}
                  >
                    {config.label}
                  </h4>
                  {isCurrent && (
                    <span className="text-blue-600 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200">
                      Current
                    </span>
                  )}
                </div>
                {update ? (
                  <>
                    <p className="text-neutral-600 mb-1">
                      {update.date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    {update.note && (
                      <p className="text-neutral-700 bg-neutral-50 rounded-lg p-3 border border-neutral-200">
                        {update.note}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-neutral-500">Pending</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
