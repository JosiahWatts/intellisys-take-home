import { SearchBar } from "#/features/search/components/search-bar/search-bar";
import { header } from "./header.css";

export function Header() {
  return (
    <header className={header}>
      <span>NewsRoom</span>
      <SearchBar />
    </header>
  );
}
