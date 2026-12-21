"use client";

import { Panel, EmptyState, MessageCard, MessageThread } from "./ui";
import { formatDateTime } from "@/lib/format";
import type { Email, EmailRecipient } from "@/lib/schemas";

interface EmailsPanelProps {
  emails: Email[];
  /** Hide the caption when something else (a tab) already names the panel. */
  hideTitle?: boolean;
}

const names = (rs: EmailRecipient[]) => rs.map((r) => r.name).join(", ");

// Undated (or unparseable) emails sort as oldest. A finite floor keeps the
// comparator from returning NaN when two of them meet.
const sentAt = (e: Email) => {
  const t = e.sent_at ? Date.parse(e.sent_at) : NaN;
  return Number.isNaN(t) ? Number.MIN_SAFE_INTEGER : t;
};

// Newest first, as the reference's thread is. The API's order isn't
// guaranteed, so sort by sent_at; undated emails go last, in API order.
const newestFirst = (emails: Email[]) =>
  [...emails].sort((a, b) => sentAt(b) - sentAt(a));

export function EmailsPanel({ emails, hideTitle }: EmailsPanelProps) {
  return (
    <Panel title="Email thread" count={emails.length} hideTitle={hideTitle}>
      {emails.length === 0 ? (
        <EmptyState
          align="start"
          size="sm"
          title="No emails on this trade"
          description="Emails from the counterparty will appear here once received."
        />
      ) : (
        <MessageThread>
          {newestFirst(emails).map(
            ({ id, from_name, from_address, to, cc, subject, body, sent_at }) => (
              <li key={id}>
                <MessageCard
                  kind="Email"
                  who={from_name}
                  address={from_address}
                  time={
                    sent_at
                      ? {
                          label: formatDateTime(sent_at),
                          dateTime: sent_at,
                          prefix: "Sent",
                        }
                      : undefined
                  }
                  facts={[
                    { label: "To", value: names(to) },
                    { label: "Cc", value: names(cc) },
                  ].filter((f) => f.value)}
                  subject={subject}
                  body={body}
                />
              </li>
            ),
          )}
        </MessageThread>
      )}
    </Panel>
  );
}
