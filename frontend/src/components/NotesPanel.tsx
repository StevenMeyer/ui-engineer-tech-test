"use client";

import { useState } from "react";
import styled from "styled-components";
import {
  Button,
  Panel,
  EmptyState,
  MessageCard,
  MessageThread,
  TextArea,
  FieldLabel,
  FieldStatus,
  VisuallyHidden,
} from "./ui";
import { useSubmitNoteMutation } from "@/lib/api/tradesApi";
import { formatDateTime } from "@/lib/format";
import { BREAK_STATUSES, type Note, type TradeStatus } from "@/lib/schemas";

// The reference's comment composer (`.cwrap` / `.cbox` / `.cbar`).
const Form = styled.form`
  display: grid;
  gap: var(--space-8);
  margin-top: var(--space-stack-tight);
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-8);
`;

const Count = styled.span`
  margin-left: auto;
  flex: 0 0 auto;
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
`;

interface NotesPanelProps {
  tradeId: string;
  status: TradeStatus;
  notes: Note[];
  /** Hide the caption when something else (a tab) already names the panel. */
  hideTitle?: boolean;
}

const MAX_LENGTH = 500;

export function NotesPanel({
  tradeId,
  status,
  notes,
  hideTitle,
}: NotesPanelProps) {
  const [draft, setDraft] = useState("");
  const [submitNote, { isLoading, error }] = useSubmitNoteMutation();

  const canSubmit = BREAK_STATUSES.has(status);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    submitNote({ tradeId, content: draft }).then((result) => {
      if (!("error" in result)) {
        setDraft("");
      }
    });
  };

  return (
    <Panel title="Notes" count={notes.length} hideTitle={hideTitle}>
      {notes.length === 0 ? (
        <EmptyState
          align="start"
          size="sm"
          title="No notes yet"
          description={
            canSubmit
              ? "Add the first note to help inform future agentic processes."
              : "Notes can be added once this trade enters a break status."
          }
        />
      ) : (
        <MessageThread>
          {notes.map((n) => (
            <li key={n.id}>
              <MessageCard
                kind="Note"
                time={{
                  label: formatDateTime(n.created_at),
                  dateTime: n.created_at,
                  prefix: "Added",
                }}
                body={n.content}
                bodyDivider={false}
              />
            </li>
          ))}
        </MessageThread>
      )}

      {canSubmit ? (
        <Form onSubmit={onSubmit}>
          <Field>
            <FieldLabel htmlFor="note">Add a note</FieldLabel>
            <TextArea
              id="note"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add a note…"
              maxLength={MAX_LENGTH}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "note-limit note-error" : "note-limit"}
            />
            <VisuallyHidden id="note-limit">
              Up to {MAX_LENGTH} characters.
            </VisuallyHidden>
          </Field>
          <Bar>
            {/* The limit is described on the textarea; a per-keystroke count
                read as "12 slash 500" would only be noise. */}
            <Count aria-hidden="true">
              {draft.length}/{MAX_LENGTH}
            </Count>
            <Button type="submit">Save note</Button>
          </Bar>
          {error ? (
            <FieldStatus id="note-error" $tone="danger" role="alert">
              {"status" in error
                ? `Request failed (${error.status}).`
                : "Something went wrong. Please try again."}
            </FieldStatus>
          ) : null}
          {isLoading ? null : null}
        </Form>
      ) : null}
    </Panel>
  );
}
