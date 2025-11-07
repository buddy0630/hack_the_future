import { ReactNode } from 'react';
import { FilterState, IssueCategory, IssueStatus, SortOption } from '../lib/types';
import { CATEGORIES, DISTRICTS } from '../lib/mock-data';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { X } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onReset: () => void;
}

export function FilterBar({ filters, onFilterChange, onReset }: FilterBarProps) {
  const hasActiveFilters =
    filters.status !== 'all' ||
    filters.category !== 'all' ||
    filters.district !== 'all' ||
    filters.sort !== 'attention';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <FilterField label="Status" controlId="status-filter">
          <Select
            value={filters.status}
            onValueChange={(value) => onFilterChange({ status: value as IssueStatus | 'all' })}
          >
            <SelectTrigger id="status-filter" className="border-neutral-300">
              <SelectValue placeholder="All status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="in-process">In Process</SelectItem>
              <SelectItem value="fixed">Fixed</SelectItem>
              <SelectItem value="not-fixed">Not Fixed</SelectItem>
            </SelectContent>
          </Select>
        </FilterField>

        <FilterField label="Category" controlId="category-filter">
          <Select
            value={filters.category}
            onValueChange={(value) => onFilterChange({ category: value as IssueCategory | 'all' })}
          >
            <SelectTrigger id="category-filter" className="border-neutral-300">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FilterField>

        <FilterField label="District" controlId="district-filter">
          <Select value={filters.district} onValueChange={(value) => onFilterChange({ district: value })}>
            <SelectTrigger id="district-filter" className="border-neutral-300">
              <SelectValue placeholder="All districts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {DISTRICTS.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FilterField>

        <FilterField label="Sort" controlId="sort-filter">
          <Select value={filters.sort} onValueChange={(value) => onFilterChange({ sort: value as SortOption })}>
            <SelectTrigger id="sort-filter" className="border-neutral-300">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="attention">Most Attention</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="nearest">Nearest</SelectItem>
            </SelectContent>
          </Select>
        </FilterField>

        {hasActiveFilters && (
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={onReset}
              size="sm"
              className="w-full gap-2 border-neutral-300 text-sm font-medium"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Reset
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterField({
  label,
  controlId,
  children,
}: {
  label: string;
  controlId: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={controlId} className="text-sm font-medium text-neutral-700">
        {label}
      </label>
      {children}
    </div>
  );
}
