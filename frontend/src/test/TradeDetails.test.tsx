import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { TradeDetails } from "@/components/TradeMetadata";
import type { TradeDetail } from "@/lib/schemas";
import { renderWithProviders } from "./helpers";

const trade = (over: Partial<TradeDetail>): TradeDetail => ({
  id: "00000000-0000-0000-0000-000000000000",
  trade_id: "TRD-1",
  counterparty_name: "Acme",
  status: "confirmed",
  currency_code: "USD",
  notional_amount: 1_000_000,
  trade_date: "2026-02-12",
  maturity_date: "2027-02-12",
  product_type: "Swap",
  has_notes: false,
  emails: [],
  notes: [],
  ...over,
});

const maturityValue = () =>
  screen.getByText("Maturity").nextElementSibling as HTMLElement;

describe("TradeDetails", () => {
  it("shows the maturity date when there is one", () => {
    renderWithProviders(<TradeDetails trade={trade({})} />);
    expect(maturityValue()).toHaveTextContent("12 Feb 2027");
  });

  it('says "Unknown" rather than a dash when maturity is missing', () => {
    renderWithProviders(<TradeDetails trade={trade({ maturity_date: null })} />);
    expect(maturityValue()).toHaveTextContent(/^Unknown$/);
    expect(maturityValue()).toHaveAttribute("data-muted");
  });
});
