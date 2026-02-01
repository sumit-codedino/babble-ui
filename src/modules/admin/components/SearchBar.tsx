import { ChevronDownIcon } from "@/components/icons";
import SearchIcon from "@/components/icons/SearchIcon";
import FilterIcon from "@/components/icons/FilterIcon";
import { ExportIcon } from "@/components/icons";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterBy?: string;
  onFilter?: () => void;
  onExport?: () => void;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  filterBy = "Session Name",
}: SearchBarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
      {/* Search Input */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg border border-border bg-card-bg w-full sm:w-auto sm:min-w-[300px] shadow-modern-sm">
        <div className="flex items-center gap-2.5">
          <SearchIcon stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="font-sf-pro text-sm text-foreground bg-transparent outline-none flex-1 min-w-0 font-semibold placeholder:text-text-secondary"
          />
        </div>
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="font-sf-pro text-xs text-foreground whitespace-nowrap font-semibold">
            by {filterBy}
          </span>
          <ChevronDownIcon className="w-4 h-4 text-foreground" stroke="currentColor" />
        </div>
      </div>
    </div>
  );
}
