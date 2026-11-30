/**
 * Rehype plugin: on the How Stocks Are Made page, all nine step files share the same subheadings
 * ("What happens", "Who is involved", …), which would give the page nine identical ids. For files under
 * how-stocks-are-made/steps/ (English and translations) the headings get the step in front:
 * "02-share-capital.md" + "What happens" → id "step-02-what-happens". Other files are left alone
 * (Astro adds their ids as usual; it keeps ids that are already set).
 */
import type { Element, Root, Text } from 'hast';

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

const textOf = (node: Element): string =>
  node.children.map((c) => (c.type === 'text' ? (c as Text).value : c.type === 'element' ? textOf(c as Element) : '')).join('');

export function rehypeStepHeadingIds() {
  return (tree: Root, file?: { path?: string }) => {
    const m = file?.path?.match(/how-stocks-are-made[\\/]steps[\\/](\d+)-/);
    if (!m) return;
    const prefix = `step-${m[1]}`;
    const walk = (node: Root | Element) => {
      for (const child of node.children) {
        if (child.type !== 'element') continue;
        if (/^h[1-6]$/.test(child.tagName)) child.properties = { ...child.properties, id: `${prefix}-${slug(textOf(child))}` };
        walk(child);
      }
    };
    walk(tree);
  };
}
