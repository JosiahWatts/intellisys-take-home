import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from "./search-bar";

function getInput() {
  return screen.getByRole("searchbox", { name: "Search news" });
}

describe("SearchBar", () => {
  it("shows a clear button once there is text, which empties and refocuses the input", async () => {
    const user = userEvent.setup();
    render(<SearchBar />);

    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();

    await user.type(getInput(), "climate");
    await user.click(screen.getByRole("button", { name: "Clear search" }));

    expect(getInput()).toHaveValue("");
    expect(getInput()).toHaveFocus();
    expect(screen.queryByRole("button", { name: "Clear search" })).not.toBeInTheDocument();
  });

  it("submits the trimmed query with the button or the Enter key", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(getInput(), "  climate policy  ");
    await user.click(screen.getByRole("button", { name: "Search" }));
    await user.type(getInput(), "{Enter}");

    expect(onSearch).toHaveBeenCalledTimes(2);
    expect(onSearch).toHaveBeenNthCalledWith(1, "climate policy");
    expect(onSearch).toHaveBeenNthCalledWith(2, "climate policy");
  });

  it("ignores empty and whitespace-only queries", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.click(screen.getByRole("button", { name: "Search" }));
    await user.type(getInput(), "   {Enter}");

    expect(onSearch).not.toHaveBeenCalled();
  });

  it("doesn't submit while a search is pending", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar defaultValue="climate" onSearch={onSearch} pending />);

    expect(screen.getByRole("button", { name: "Search" })).toHaveAttribute("aria-disabled", "true");

    await user.type(getInput(), "{Enter}");

    expect(onSearch).not.toHaveBeenCalled();
  });
});
