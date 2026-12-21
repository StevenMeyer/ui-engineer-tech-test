import { describe, it, expect } from "vitest";
import { screen, within } from "@testing-library/react";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";
import type { Email } from "@/lib/schemas";
import { renderWithProviders } from "./helpers";

const email = (over: Partial<Email>): Email => ({
  id: 1,
  from_name: "Jane Doe",
  from_address: "jane@cpty.example",
  to: [{ name: "Ops" }],
  cc: [],
  subject: "Confirm terms",
  body: "Please confirm.",
  sent_at: "2026-02-12T10:00:00Z",
  ...over,
});

describe("EmailsPanel", () => {
  it("names each email by sender, address and sent time", () => {
    renderWithProviders(<EmailsPanel emails={[email({})]} />);
    const card = screen.getByRole("article", {
      name: /^Email from Jane Doe\s*, jane@cpty\.example\s*, Sent 12 Feb 2026/,
    });
    expect(within(card).getByText("To")).toBeInTheDocument();
    expect(within(card).getByText(/Subject:/)).toBeInTheDocument();
  });

  it("leaves out the sent time, and its label, when an email is undated", () => {
    renderWithProviders(<EmailsPanel emails={[email({ sent_at: null })]} />);
    const card = screen.getByRole("article", {
      name: /^Email from Jane Doe\s*, jane@cpty\.example\s*$/,
    });
    expect(card).not.toHaveTextContent(/Sent|—/);
    expect(card.querySelector("time")).toBeNull();
  });

  it("lists emails newest first, undated last", () => {
    renderWithProviders(
      <EmailsPanel
        emails={[
          email({ id: 1, from_name: "Oldest", sent_at: "2026-02-10T10:00:00Z" }),
          email({ id: 2, from_name: "Undated", sent_at: null }),
          email({ id: 3, from_name: "Newest", sent_at: "2026-02-12T10:00:00Z" }),
        ]}
      />,
    );
    const names = screen
      .getAllByRole("article")
      .map((a) => a.getAttribute("aria-labelledby"))
      .map((id) => document.getElementById(id!)!.textContent);
    expect(names.map((n) => n!.match(/from (\w+)/)![1])).toEqual([
      "Newest",
      "Oldest",
      "Undated",
    ]);
  });
});

describe("NotesPanel accessibility", () => {
  it("names each note by when it was added and describes the length limit", () => {
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[
          {
            id: 1,
            trade_id: "00000000-0000-0000-0000-000000000000",
            content: "Chased cpty",
            created_at: "2026-02-12T10:00:00Z",
          },
        ]}
      />,
    );
    expect(
      screen.getByRole("article", { name: /^Note, Added 12 Feb 2026/ }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/add a note/i)).toHaveAccessibleDescription(
      "Up to 500 characters.",
    );
  });
});
