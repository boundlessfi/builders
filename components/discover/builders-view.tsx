"use client";

import { getCountryDataList } from "countries-list";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";

import { BuilderCardSkeleton } from "@/components/cards/builder-card-skeleton";
import { Activity01Icon, CodeIcon, GlobeIcon } from "@/components/icons";
import { HowToGetListedDialog } from "@/components/discover/how-to-get-listed-dialog";
import { Section } from "@/components/marketing/section";
import { Skeleton } from "@/components/ui/skeleton";
import { showQueryError } from "@/lib/query-error";

import {
  ActiveFilterSummary,
  type ActiveFilterChip,
} from "./active-filter-summary";
import { BuildersGrid } from "./builders-grid";
import { BuildersSortSelect } from "./builders-sort-select";
import { StatsBanner } from "./stats-banner";
import { DiscoverToolbar } from "./discover-toolbar";
import {
  FilterRail,
  formatLabel,
  hasActiveFilters,
  type FilterSectionConfig,
  type FilterValue,
} from "./filter-rail";
import { FilterSheet } from "./filter-sheet";
import {
  BUILDERS_PAGE_SIZE,
  BUILDERS_SEARCH_PARAM,
  DEFAULT_BUILDER_SORT,
  parseBuildersQueryParams,
  readBuilderFilters,
  readBuilderPage,
  readBuilderSort,
  useBuilderFilters,
  useBuilders,
  type BuilderSort,
  type BuildersQueryParams,
} from "./use-builders";

const SEARCH_DEBOUNCE_MS = 300;
const BANNER_TITLE = 'Discover the people building what is next';
const BANNER_HELP = 'Builders appear here once their profile is complete and they have shipped work on Boundless.';
const BANNER_HELP_LINK = 'How to get listed';

function buildQuery(
  search: string,
  filters: FilterValue,
  page: number,
  sort: BuilderSort,
): string {
  const next = new URLSearchParams();
  if (search) next.set(BUILDERS_SEARCH_PARAM, search);
  for (const skill of filters.skills ?? []) next.append("skills", skill);
  if (filters.country?.[0]) next.set("country", filters.country[0]);
  if (filters.status?.[0]) next.set("status", filters.status[0]);
  if (page > 1) next.set("page", String(page));
  if (sort !== DEFAULT_BUILDER_SORT) next.set("sort", sort);
  return next.toString();
}

const EMPTY_FILTERS: FilterValue = {
  skills: [],
  country: [],
  status: [],
};

/** ISO alpha-2 code -> country name, for friendlier facet labels. */
const COUNTRY_NAMES = new Map<string, string>(
  getCountryDataList().map((country) => [country.iso2, country.name]),
);

export function countryLabel(code: string): string | undefined {
  return COUNTRY_NAMES.get(code.toUpperCase());
}

/**
 * The `/builders` directory. Owns the search, filter, sort, and page state and
 * feeds it to `useBuilders`, so the rail, the sheet, and the grid all read
 * from one source. `railOpen` drives the desktop sidebar toggle; `sheetOpen`
 * drives the mobile full-screen sheet, which renders the exact same
 * `FilterRail` instance configuration under a distinct `idPrefix`.
 */
export function BuildersView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get(BUILDERS_SEARCH_PARAM) ?? "";
  const filters = useMemo(() => readBuilderFilters(searchParams), [searchParams]);
  const page = readBuilderPage(searchParams);
  const sort = readBuilderSort(searchParams);

  const [searchInput, setSearchInput] = useState(search);
  const [railOpen, setRailOpen] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isNavigating, startNavigation] = useTransition();
  const [helpDialogOpen, setHelpDialogOpen] = useState(false);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  // The box is the one control not driven straight from the URL, because typing
  // has to stay off the network until the visitor pauses. `committed` remembers
  // the term this view last wrote, so a URL change we caused never clobbers what
  // is still being typed, while a back or forward navigation does resync the box.
  const [committed, setCommitted] = useState(search);
  const [lastUrlSearch, setLastUrlSearch] = useState(search);
  if (search !== lastUrlSearch) {
    setLastUrlSearch(search);
    if (search !== committed) {
      setCommitted(search);
      setSearchInput(search);
    }
  }

  const navigate = useCallback(
    (
      nextSearch: string,
      nextFilters: FilterValue,
      nextPage: number,
      mode: "push" | "replace",
      nextSort: BuilderSort = sort,
    ) => {
      const query = buildQuery(nextSearch, nextFilters, nextPage, nextSort);
      const href = query ? `/builders?${query}` : "/builders";
      // `scroll: false` so narrowing the list does not yank the page to the top.
      startNavigation(() => {
        if (mode === "replace") router.replace(href, { scroll: false });
        else router.push(href, { scroll: false });
      });
    },
    [router, sort],
  );

  // Search uses replace so a debounced keystroke does not add a history entry.
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === search) return;
    const timer = setTimeout(() => {
      setCommitted(trimmed);
      // Read the live query string rather than the values captured when this
      // timer was scheduled. Choosing a sort mid-debounce navigates, and the
      // captured copy would replace that fresh URL with a stale one, silently
      // reverting the sort. Everything except the term is carried through
      // exactly as it stands at fire time.
      const next = new URLSearchParams(window.location.search);
      if (trimmed) next.set(BUILDERS_SEARCH_PARAM, trimmed);
      else next.delete(BUILDERS_SEARCH_PARAM);
      // Narrowing the list invalidates the page number.
      next.delete("page");
      const query = next.toString();
      router.replace(query ? `/builders?${query}` : "/builders", {
        scroll: false,
      });
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, search, router]);

  const applyFilters = (next: FilterValue) => {
    navigate(search, next, 1, "push");
  };

  const applySort = (next: BuilderSort) => {
    navigate(search, filters, 1, "push", next);
  };

  // Page changes bring the top of the results into view. Search, filters and
  // sort keep the page where it is.
  const scrollToResults = () => {
    resultsTopRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  };

  const changePage = (next: number) => {
    scrollToResults();
    navigate(search, filters, next, "push");
  };

  const params = useMemo<BuildersQueryParams>(
    () => parseBuildersQueryParams(searchParams),
    [searchParams]
  );

  const buildersQuery = useBuilders(params);
  const { data, isPending, isPlaceholderData, isFetching, refetch } = buildersQuery;
  const isError = showQueryError(buildersQuery);
  const total = data?.pagination.total;
  // Navigation can still be pending before the query key changes. Never show
  // that old count or placeholder data as final. A background refresh of the
  // same filters keeps its count, so the label does not flicker.
  let resultsLabel = "Done";
  if (isNavigating || isPending || isPlaceholderData) {
    resultsLabel = "Loading builders…";
  } else if (!isError && total !== undefined) {
    resultsLabel = total === 0
      ? "No builders found"
      : `Show ${total} ${total === 1 ? "builder" : "builders"}`;
  }
  const facetsQuery = useBuilderFilters();
  const {
    data: facets,
    isPending: facetsPending,
    isFetching: facetsFetching,
    refetch: refetchFacets,
  } = facetsQuery;
  const facetsError = showQueryError(facetsQuery);

  const filterSections = useMemo<FilterSectionConfig[]>(() => {
    if (!facets) return [];
    return [
      {
        group: "skills",
        selection: "multi",
        title: "Skills",
        icon: CodeIcon,
        kind: "facet",
        items: facets.skills,
      },
      {
        group: "country",
        selection: "single",
        title: "Country",
        icon: GlobeIcon,
        kind: "facet",
        items: facets.countries.map((item) => ({
          ...item,
          label: countryLabel(item.value) ?? item.value,
        })),
      },
      {
        group: "status",
        selection: "single",
        title: "Status",
        icon: Activity01Icon,
        kind: "enum",
        items: facets.statuses,
      },
    ];
  }, [facets]);

  const activeChips = useMemo<ActiveFilterChip[]>(() => {
    const chips: ActiveFilterChip[] = [];
    for (const skill of filters.skills ?? []) {
      chips.push({ group: "skills", value: skill, label: skill });
    }
    const country = filters.country?.[0];
    if (country) {
      chips.push({
        group: "country",
        value: country,
        label: countryLabel(country) ?? country,
      });
    }
    const status = filters.status?.[0];
    if (status) {
      chips.push({
        group: "status",
        value: status,
        label: formatLabel(status),
      });
    }
    return chips;
  }, [filters]);

  const removeFilter = useCallback(
    (group: string, value: string) => {
      const nextFilters: FilterValue = {
        ...filters,
        [group]: (filters[group] ?? []).filter((entry) => entry !== value),
      };
      navigate(search, nextFilters, 1, "push");
    },
    [filters, navigate, search]
  );

  const reset = () => {
    setCommitted("");
    setSearchInput("");
    navigate("", EMPTY_FILTERS, 1, "push");
  };

  // A shared link can name a page that no longer exists (the directory shrank,
  // or the filters narrowed it). Without this the grid shows its empty state and
  // the pagination is not rendered, so there is no way back.
  const totalPages = data?.pagination.totalPages ?? 0;
  useEffect(() => {
    if (!isPlaceholderData && totalPages > 0 && page > totalPages) {
      navigate(search, filters, totalPages, "replace");
    }
  }, [isPlaceholderData, page, totalPages, search, filters, sort, navigate]);

  return (
    <Section
      className="pt-4 pb-16 lg:pt-4 lg:pb-16"
      innerClassName="flex flex-col gap-8"
    >
      <StatsBanner
        title={BANNER_TITLE}
        subtitle="Meet the builders making an impact across the Boundless ecosystem."
        subtitleWithLink={{
          text: BANNER_HELP,
          linkText: BANNER_HELP_LINK,
          onLinkClick: () => setHelpDialogOpen(true),
        }}
      />

      <div ref={resultsTopRef} className="scroll-mt-20">
        <DiscoverToolbar
          filtersOpen={railOpen}
          onToggleFilters={() => setRailOpen((open) => !open)}
          onOpenMobileFilters={() => setSheetOpen(true)}
          filtersActive={hasActiveFilters(filters)}
          onReset={reset}
          query={searchInput}
          onQueryChange={setSearchInput}
          placeholder="Search builders, skills, or locations"
          sort={<BuildersSortSelect value={sort} onChange={applySort} />}
        />
      </div>

      <div className="flex items-start gap-6">
        {railOpen ? (
          <aside className="hidden w-[260px] shrink-0 lg:block">
            <FilterRail
              idPrefix="rail"
              sections={filterSections}
              value={filters}
              onChange={applyFilters}
              isPending={facetsPending}
              isError={facetsError}
              onRetry={() => void refetchFacets()}
              isRetrying={facetsFetching}
            />
          </aside>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <ActiveFilterSummary
            total={data?.pagination.total}
            isPending={isPending}
            isError={isError}
            chips={activeChips}
            onRemove={removeFilter}
          />
          <BuildersGrid
            data={data}
            isPending={isPending}
            isPlaceholderData={isPlaceholderData}
            isError={isError}
            onRetry={() => void refetch()}
            isRetrying={isFetching}
            isNarrowed={hasActiveFilters(filters) || search.length > 0}
            page={page}
            pageSize={BUILDERS_PAGE_SIZE}
            onPageChange={changePage}
            getPageHref={(next) => {
              const query = buildQuery(search, filters, next, sort);
              return query ? `/builders?${query}` : "/builders";
            }}
            onPageLinkClick={scrollToResults}
            onHelpClick={() => setHelpDialogOpen(true)}
          />
        </div>
      </div>

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onReset={reset}
        resultsLabel={resultsLabel}
      >
        <FilterRail
          idPrefix="sheet"
          sections={filterSections}
          value={filters}
          onChange={applyFilters}
          isPending={facetsPending}
          isError={facetsError}
          onRetry={() => void refetchFacets()}
          isRetrying={facetsFetching}
        />
      </FilterSheet>

      <HowToGetListedDialog
        open={helpDialogOpen}
        onOpenChange={setHelpDialogOpen}
      />
    </Section>
  );
}

/** Initial route and Suspense fallback. Keep the same page geometry as the
 * directory, including its desktop rail and mobile toolbar. The live view
 * continues to use keepPreviousData for filter, sort and pagination changes.
 */
export function BuildersViewFallback() {
  return (
    <Section
      className='pt-4 pb-16 lg:pt-4 lg:pb-16'
      innerClassName='flex flex-col gap-8'
    >
      <StatsBanner
        title={BANNER_TITLE}
        subtitle='Meet the builders making an impact across the Boundless ecosystem.'
        subtitleWithLink={{
          text: BANNER_HELP,
          linkText: BANNER_HELP_LINK,
        }}
      />
      <p role='status' className='sr-only'>Loading builders</p>
      <div aria-hidden='true' className='flex items-center gap-3'>
        <Skeleton className='hidden h-10 w-32 shrink-0 rounded-full lg:block' />
        <Skeleton className='h-[42px] min-w-0 flex-1 rounded-full' />
        <Skeleton className='size-10 shrink-0 rounded-full lg:hidden' />
        <Skeleton className='h-10 w-28 shrink-0 rounded-full' />
      </div>
      <div aria-hidden='true' className='flex items-start gap-6'>
        <div className='hidden w-[260px] shrink-0 lg:block'>
          <div className='flex flex-col gap-3 py-4'>
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className='h-4 w-full' />
            ))}
          </div>
        </div>
        <div className='flex min-w-0 flex-1 flex-col gap-4'>
          <div className='flex h-5 items-center'>
            <Skeleton className='h-4 w-20 shrink-0' />
          </div>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
            {Array.from({ length: BUILDERS_PAGE_SIZE }, (_, index) => (
              <BuilderCardSkeleton key={index} showStats={false} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
