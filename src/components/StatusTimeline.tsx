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
    classes: {
      border: 'border-blue-600',
      background: 'bg-blue-50',
      text: 'text-blue-600',
      connector: 'bg-blue-300',
    },
  },
  'in-process': {
    label: 'In Process',
    icon: Clock,
    classes: {
      border: 'border-amber-600',
      background: 'bg-amber-50',
      text: 'text-amber-600',
      connector: 'bg-amber-200',
    },
  },
  fixed: {
    label: 'Fixed',
    icon: Check,
    classes: {
      border: 'border-green-600',
      background: 'bg-green-50',
      text: 'text-green-600',
      connector: 'bg-green-200',
    },
  },
  'not-fixed': {
    label: 'Not Fixed',
    icon: X,
    classes: {
      border: 'border-red-600',
      background: 'bg-red-50',
      text: 'text-red-600',
      connector: 'bg-red-200',
    },
  },
};

export function StatusTimeline({ statusHistory, currentStatus }: StatusTimelineProps) {
  const allStatuses: IssueStatus[] = ['new', 'in-process', 'fixed'];
  if (currentStatus === 'not-fixed') {
    allStatuses[2] = 'not-fixed';
  }

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-neutral-900">Status Timeline</h3>
      <div className="mt-6 space-y-6">
        {allStatuses.map((status, index) => {
          const config = statusConfig[status];
          const Icon = config.icon;
          const update = statusHistory.find((u) => u.status === status);
          const isActive = update !== undefined;
          const isCurrent = status === currentStatus;
          const isLast = index === allStatuses.length - 1;

          return (
            <div key={status} className="flex gap-4">
              <div className="relative flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                    isActive ? `${config.classes.border} ${config.classes.background}` : 'border-neutral-300 bg-neutral-50'
                  } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}
                >
                  <Icon
                    className={`h-5 w-5 ${isActive ? config.classes.text : 'text-neutral-400'}`}
                    aria-hidden="true"
                  />
                </div>
                {!isLast && (
                  <div
                    className={`mt-2 h-12 w-0.5 ${isActive ? config.classes.connector : 'bg-neutral-200'}`}
                  />
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="mb-1 flex items-baseline gap-2">
                  <h4 className={isActive ? 'text-neutral-900' : 'text-neutral-500'}>{config.label}</h4>
                  {isCurrent && (
                    <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600">
                      Current
                    </span>
                  )}
                </div>
                {update ? (
                  <>
                    <p className="text-sm text-neutral-600">
                      {update.date.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                    {update.note && (
                      <p className="mt-2 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm text-neutral-700">
                        {update.note}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-neutral-500">Pending</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
