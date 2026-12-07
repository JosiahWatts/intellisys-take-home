import { useIsFetching } from "@tanstack/react-query";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { SearchBar } from "#/features/search/components/search-bar/search-bar";
import { Logo } from "../logo/logo";
import { header, logoLink } from "./header.css";

export function Header() {
  const navigate = useNavigate();
  const { q } = useSearch({ strict: false });
  // Only a new search counts; loading more pages shouldn't disable the search button.
  const isSearching =
    useIsFetching({
      queryKey: ["news", "search"],
      predicate: (query) => query.state.status === "pending",
    }) > 0;

  return (
    <header className={header}>
      <Link to="/" className={logoLink}>
        <Logo size="lg" />
      </Link>
      <SearchBar
        defaultValue={q}
        pending={isSearching}
        onSearch={(q) =>
          navigate({
            to: "/search",
            search: { q },
          })
        }
      />
    </header>
  );
}
