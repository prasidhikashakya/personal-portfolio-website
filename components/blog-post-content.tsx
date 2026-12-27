import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./blog-post-content.module.css";

type Props = { markdown: string };

function parseTableRow(line: string) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function renderInline(text: string, prefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    parts.push(href.startsWith("/")
      ? <Link key={`${prefix}-${match.index}`} href={href}>{label}</Link>
      : <a key={`${prefix}-${match.index}`} href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length ? parts : [text];
}

export function BlogPostContent({ markdown }: Props) {
  const lines = markdown.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }

    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      const text = heading[2];
      blocks.push(heading[1].length === 2 ? <h2 key={key++}>{text}</h2> : <h3 key={key++}>{text}</h3>);
      index += 1;
      continue;
    }

    const isTable = line.startsWith("|") && index + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[index + 1].trim());
    if (isTable) {
      const headers = parseTableRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) rows.push(parseTableRow(lines[index++]));
      blocks.push(<div className={styles.articleTableWrap} key={key++}><table className={styles.articleTable}><thead><tr>{headers.map((cell) => <th key={cell}>{cell}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }

    const listMatch = line.match(/^(-|\d+\.)\s+(.+)$/);
    if (listMatch) {
      const ordered = /^\d/.test(listMatch[1]);
      const items: string[] = [];
      while (index < lines.length) {
        const item = lines[index].trim().match(/^(-|\d+\.)\s+(.+)$/);
        if (!item || /^\d/.test(item[1]) !== ordered) break;
        items.push(item[2]);
        index += 1;
      }
      const listKey = key++;
      blocks.push(ordered ? <ol key={listKey}>{items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `ol-${listKey}-${itemIndex}`)}</li>)}</ol> : <ul key={listKey}>{items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `ul-${listKey}-${itemIndex}`)}</li>)}</ul>);
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !/^(#{2,3})\s+/.test(lines[index].trim()) && !/^(-|\d+\.)\s+/.test(lines[index].trim()) && !lines[index].trim().startsWith("|")) paragraph.push(lines[index++].trim());
    const text = paragraph.join(" ");
    blocks.push(<p key={key}>{renderInline(text, `p-${key++}`)}</p>);
  }

  return <>{blocks}</>;
}
