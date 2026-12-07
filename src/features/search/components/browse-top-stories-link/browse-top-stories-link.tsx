import { Link } from "@tanstack/react-router";
import { button } from "#/components/ui/button/button.css";
import { Icon } from "#/components/ui/icon/icon";

export function BrowseTopStoriesLink() {
  return (
    <Link to="/" className={button({ variant: "link" })}>
      Or browse top stories
      <Icon type="arrowRight" size={14} />
    </Link>
  );
}
