import { FC, ReactNode } from "react";

import styled from "@emotion/styled";

import { ArticleAfterTitle, ArticleText } from "../../pages/ArticlePage";
import { parseArticle } from "./parseArticle";

/**
 * Renders the small text format the admin writes articles in:
 *
 *   ## Subheading
 *   A paragraph. Blank lines separate paragraphs.
 *   - list item, **bold** works anywhere
 *
 * Everything becomes React elements (no innerHTML), so article text can never
 * inject markup into the page.
 */

const inline = (text: string): ReactNode[] =>
  text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : (
        part
      ),
    );

export const ArticleBody: FC<{ source: string }> = ({ source }) => (
  <>
    {parseArticle(source).map((block, i) => {
      if (block.kind === "heading") {
        return (
          <ArticleAfterTitle key={i}>{inline(block.text)}</ArticleAfterTitle>
        );
      }
      if (block.kind === "list") {
        return (
          <BulletList key={i}>
            {block.items.map((item, j) => (
              <li key={j}>
                <ArticleText>{inline(item)}</ArticleText>
              </li>
            ))}
          </BulletList>
        );
      }
      return <ArticleText key={i}>{inline(block.text)}</ArticleText>;
    })}
  </>
);

/* "- " lines: a gradient dot before each item, on the site and in the
   admin preview alike */
const BulletList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: var(--space-3) 0 var(--space-5);
  padding: 0;

  li {
    position: relative;
    padding-left: var(--space-5);
  }

  li::before {
    content: "";
    position: absolute;
    left: 2px;
    top: 0.7em;
    width: 8px;
    height: 8px;
    border-radius: var(--radius-full);
    background: var(--gradient-accent);
  }
`;
