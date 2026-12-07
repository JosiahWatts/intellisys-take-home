import { type FormEvent, useId, useRef, useState } from "react";
import { Button } from "#/components/ui/button/button";
import { Icon } from "#/components/ui/icon/icon";
import { visuallyHidden } from "#/styles/utilities.css";
import { clearButton, searchField, searchForm, searchIcon, searchInput } from "./search-bar.css";

export interface SearchBarProps {
  defaultValue?: string;
  onSearch?: (query: string) => void;
  pending?: boolean;
}

export function SearchBar({ defaultValue = "", onSearch, pending = false }: SearchBarProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(defaultValue);

  // The header never remounts, so reset the text when the URL's query changes (back button, links).
  const [prevDefaultValue, setPrevDefaultValue] = useState(defaultValue);
  if (defaultValue !== prevDefaultValue) {
    setPrevDefaultValue(defaultValue);
    setQuery(defaultValue);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (pending || !trimmedQuery) {
      return;
    }

    onSearch?.(trimmedQuery);
  }

  function handleClear() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <search>
      <form className={searchForm} onSubmit={handleSubmit}>
        <div className={searchField}>
          <Icon type="search" size={14} className={searchIcon} />

          <label htmlFor={inputId} className={visuallyHidden}>
            Search news
          </label>

          <input
            ref={inputRef}
            id={inputId}
            type="search"
            className={searchInput}
            placeholder="Search news"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          {query && (
            <Button
              variant="ghost"
              className={clearButton}
              aria-label="Clear search"
              leftIcon={<Icon type="x" size={14} />}
              onClick={handleClear}
            />
          )}
        </div>

        <Button type="submit" disabled={pending} focusableWhenDisabled>
          Search
        </Button>
      </form>
    </search>
  );
}
