"use client";

import styled from "styled-components";
import { useId } from "react";
import { VisuallyHidden } from "./VisuallyHidden";

// The reference's email-thread card: `messageCardHTML({card:true})`, which is a
// `.frame[data-inset="loose"]` holding a head (sender, address · time), the
// subject, then To/Cc facts and the message body under a divider.
export const MessageThread = styled.ol`
  display: grid;
  gap: var(--space-stack-tight);
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Frame = styled.article`
  min-width: 0;
  overflow: hidden;
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
`;

/* .frame-headrow > .frame-head (loose inset) */
const Head = styled.header`
  display: flex;
  align-items: flex-start;
  gap: var(--space-stack-tight);
  min-width: 0;
  padding: var(--space-16);
`;

/* .message-card-from */
const From = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: var(--line-height-16);
`;

const Truncate = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/* .message-card-w */
const Who = styled(Truncate)`
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
`;

/* .message-card-a */
const Line = styled(Truncate)`
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  font-variant-numeric: tabular-nums;
`;

const Sep = styled.span`
  margin: 0 var(--space-4);
`;

/* .frame-keep > .message-card-s */
const Subject = styled.p`
  margin: 0;
  padding: 0 var(--space-16) var(--space-16);
  color: var(--fg-default);
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--text-body-compact-weight);
  overflow-wrap: anywhere;
`;

/* .frame-body (loose inset, under a head) */
const FrameBody = styled.div`
  padding: 0 var(--space-16) var(--space-16);
`;

/* .message-card-h */
const Facts = styled.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-2) var(--space-stack-tight);
  margin: 0 0 var(--space-stack-tight);
  color: var(--fg-tertiary);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);

  > div {
    display: contents;
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
`;

/* .message-card-b */
const Body = styled.p<{ $divided: boolean }>`
  margin: 0;
  ${({ $divided }) =>
    $divided
      ? `padding-top: var(--space-row-y);
         border-top: var(--border-width-hairline) solid var(--border-divider);`
      : ""}
  color: var(--fg-secondary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

interface MessageCardProps {
  /** Announced before the head, e.g. "Email" or "Note", to name the card. */
  kind: string;
  who?: string;
  /** Sender address or similar, shown before the time on the second line. */
  address?: string;
  /** `prefix` is read before the time by screen readers, e.g. "Sent". */
  time?: { label: string; dateTime?: string; prefix?: string };
  facts?: { label: string; value: string }[];
  subject?: string | null;
  body?: string | null;
  /** The reference rules the body off from the head; short notes can opt out. */
  bodyDivider?: boolean;
}

export function MessageCard({
  kind,
  who,
  address,
  time,
  facts = [],
  subject,
  body,
  bodyDivider = true,
}: MessageCardProps) {
  // The head doubles as the card's accessible name, so a screen reader moving
  // through the thread hears e.g. "Email from Jane Doe, jane@… Sent 12 Feb…".
  const headId = useId();
  const timeEl = time ? (
    <time dateTime={time.dateTime}>
      {time.prefix ? <VisuallyHidden>{time.prefix} </VisuallyHidden> : null}
      {time.label}
    </time>
  ) : null;
  const hasBody = facts.length > 0 || !!body;
  return (
    <Frame aria-labelledby={headId}>
      <Head id={headId}>
        <From>
          <VisuallyHidden>{who ? `${kind} from ` : `${kind}, `}</VisuallyHidden>
          {who ? <Who>{who}</Who> : null}
          {address || timeEl ? (
            <Line>
              {who ? <VisuallyHidden>, </VisuallyHidden> : null}
              {address}
              {address && timeEl ? (
                <>
                  <Sep aria-hidden="true">·</Sep>
                  <VisuallyHidden>, </VisuallyHidden>
                </>
              ) : null}
              {timeEl}
            </Line>
          ) : null}
        </From>
      </Head>
      {subject ? (
        <Subject>
          <VisuallyHidden>Subject: </VisuallyHidden>
          {subject}
        </Subject>
      ) : null}
      {hasBody ? (
        <FrameBody>
          {facts.length > 0 ? (
            <Facts>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </Facts>
          ) : null}
          {body ? <Body $divided={bodyDivider}>{body}</Body> : null}
        </FrameBody>
      ) : null}
    </Frame>
  );
}
