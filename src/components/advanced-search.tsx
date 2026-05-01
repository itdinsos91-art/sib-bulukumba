'use client';

import { useState } from 'react';
import { Search, X, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

export interface FilterOption {
  value: string;
  label: string;
}

export interface SearchFilters {
  keyword?: string;
  category?: string;
  opd?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  scoreMin?: string;
  scoreMax?: string;
  hasDocuments?: boolean;
  hasEvaluations?: boolean;
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  categories?: FilterOption[];
  opds?: FilterOption[];
  statuses?: FilterOption[];
  placeholder?: string;
}

export function AdvancedSearch({
  onSearch,
  categories = [],
  opds = [],
  statuses = [],
  placeholder = 'Cari...',
}: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({});
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [keyword, setKeyword] = useState('');

  const handleSearch = () => {
    onSearch({ ...filters, keyword: keyword || undefined });
  };

  const handleClear = () => {
    setFilters({});
    setKeyword('');
    onSearch({});
  };

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== undefined && v !== ''
  ).length;

  const updateFilter = (key: keyof SearchFilters, value: string | undefined) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder={placeholder}
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-10"
          />
        </div>
        <Popover open={showAdvanced} onOpenChange={setShowAdvanced}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="relative">
              <Filter className="h-4 w-4 mr-2" />
              Filter
              {activeFiltersCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 max-h-[80vh] overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <h3 className="font-semibold">Filter Lanjutan</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className="text-xs"
                >
                  Reset
                </Button>
              </div>

              <div className="space-y-4 pt-2">
                {/* Category Filter */}
                {categories.length > 0 && (
                  <div className="space-y-2">
                    <Label>Kategori</Label>
                    <Select
                      value={filters.category}
                      onValueChange={(value) =>
                        updateFilter('category', value || undefined)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Semua Kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Semua Kategori</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat.value} value={cat.value}>
                            {cat.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* OPD Filter */}
                {opds.length > 0 && (
                  <div className="space-y-2">
                    <Label>OPD</Label>
                    <Select
                      value={filters.opd}
                      onValueChange={(value) =>
                        updateFilter('opd', value || undefined)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Semua OPD" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Semua OPD</SelectItem>
                        {opds.map((opd) => (
                          <SelectItem key={opd.value} value={opd.value}>
                            {opd.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Status Filter */}
                {statuses.length > 0 && (
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={filters.status}
                      onValueChange={(value) =>
                        updateFilter('status', value || undefined)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Semua Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Semua Status</SelectItem>
                        {statuses.map((status) => (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Date Range */}
                <div className="space-y-2">
                  <Label>Tanggal</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Input
                        type="date"
                        value={filters.dateFrom || ''}
                        onChange={(e) =>
                          updateFilter('dateFrom', e.target.value || undefined)
                        }
                        className="text-sm"
                      />
                      <span className="text-xs text-gray-500">Dari</span>
                    </div>
                    <div>
                      <Input
                        type="date"
                        value={filters.dateTo || ''}
                        onChange={(e) =>
                          updateFilter('dateTo', e.target.value || undefined)
                        }
                        className="text-sm"
                      />
                      <span className="text-xs text-gray-500">Sampai</span>
                    </div>
                  </div>
                </div>

                {/* Score Range */}
                <div className="space-y-2">
                  <Label>Skor</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Min"
                        value={filters.scoreMin || ''}
                        onChange={(e) =>
                          updateFilter('scoreMin', e.target.value || undefined)
                        }
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Max"
                        value={filters.scoreMax || ''}
                        onChange={(e) =>
                          updateFilter('scoreMax', e.target.value || undefined)
                        }
                        className="text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Checkbox Filters */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasDocuments"
                      checked={filters.hasDocuments}
                      onCheckedChange={(checked) =>
                        updateFilter(
                          'hasDocuments',
                          checked ? 'true' : undefined
                        )
                      }
                    />
                    <Label htmlFor="hasDocuments" className="cursor-pointer">
                      Memiliki Dokumen
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasEvaluations"
                      checked={filters.hasEvaluations}
                      onCheckedChange={(checked) =>
                        updateFilter(
                          'hasEvaluations',
                          checked ? 'true' : undefined
                        )
                      }
                    />
                    <Label htmlFor="hasEvaluations" className="cursor-pointer">
                      Sudah Dinilai
                    </Label>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {activeFiltersCount > 0 && (
                <div className="pt-4 border-t">
                  <Label className="text-xs text-gray-500 mb-2 block">
                    Filter Aktif ({activeFiltersCount})
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {filters.category && (
                      <Badge variant="secondary" className="gap-1">
                        Kategori: {filters.category}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('category', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.opd && (
                      <Badge variant="secondary" className="gap-1">
                        OPD: {filters.opd}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('opd', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.status && (
                      <Badge variant="secondary" className="gap-1">
                        Status: {filters.status}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('status', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.dateFrom && (
                      <Badge variant="secondary" className="gap-1">
                        Dari: {filters.dateFrom}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('dateFrom', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.dateTo && (
                      <Badge variant="secondary" className="gap-1">
                        Sampai: {filters.dateTo}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('dateTo', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.scoreMin && (
                      <Badge variant="secondary" className="gap-1">
                        Min: {filters.scoreMin}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('scoreMin', undefined)}
                        />
                      </Badge>
                    )}
                    {filters.scoreMax && (
                      <Badge variant="secondary" className="gap-1">
                        Max: {filters.scoreMax}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => updateFilter('scoreMax', undefined)}
                        />
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              <Button onClick={handleSearch} className="w-full">
                Terapkan Filter
              </Button>
            </div>
          </PopoverContent>
        </Popover>
        <Button onClick={handleSearch}>
          <Search className="h-4 w-4 mr-2" />
          Cari
        </Button>
        {(keyword || activeFiltersCount > 0) && (
          <Button variant="outline" onClick={handleClear}>
            <X className="h-4 w-4 mr-2" />
            Reset
          </Button>
        )}
      </div>

      {/* Quick Filter Tags */}
      {(keyword || activeFiltersCount > 0) && (
        <div className="flex flex-wrap gap-2">
          {keyword && (
            <Badge variant="secondary" className="gap-1">
              "{keyword}"
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => {
                  setKeyword('');
                  onSearch({ ...filters, keyword: undefined });
                }}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
