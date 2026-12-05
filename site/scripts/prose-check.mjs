#!/usr/bin/env node
// Checks customer copy against WRITING.md and DOCTRINE.md. Zero dependencies.
// Other repositories vendor this file byte for byte, so it holds no repository paths:
// the caller names the scope on the command line.
//
// Usage: node scripts/prose-check.mjs [--all] [--base <ref>] [--exclude <path>]... <path>...
//   <path>      a file or a directory; directories are walked for .md, .mdx and .html
//   --exclude   drop a file or a directory from the scope (repeatable)
//   --base      compare with the merge base of this ref
//               (default origin/$GITHUB_BASE_REF, else origin/main)
//   --all       report every finding, not only those on lines added since the base
// Exit: 0 clean, 1 findings, 2 usage or git error.
// To keep a line that names a banned word on purpose, put prose-check-ignore in a comment on it.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Rule data. Edit here when WRITING.md or DOCTRINE.md changes.
// Each term is a regular-expression fragment matched as a whole word, case-insensitive.
// A hyphen counts as part of the word, so "just-in-time" and "transform-origin" do not match.
export const WORD_RULES = [
  {
    id: 'em-dash',
    message: 'em dash; use a period, a colon or a comma (WRITING.md §12)',
    pattern: /[^\n—]{0,20}—[^\n—]{0,20}/g,
  },
  {
    id: 'ai-vocabulary',
    message: 'AI vocabulary; say the specific thing (WRITING.md §12)',
    terms: [
      'delv(?:e|es|ed|ing)', 'robust(?:ly|ness)?', 'seamless(?:ly)?', 'comprehensive(?:ly)?',
      'leverag(?:e|es|ed|ing)', 'unlock(?:s|ed|ing)?', 'supercharg(?:e|es|ed|ing)',
      'elevat(?:e|es|ed|ing)',
      // "a log transform of x" is a noun; "transforms your pricing" is the marketing verb.
      '(?<!\\b(?:a|an|the|this|that|each|log|logit|linear|inverse|monotone|monotonic|affine|fourier|css)\\s+)transform(?:s|ed|ing)?(?!\\s+of\\b)',
      'transformative', 'empower(?:s|ed|ing|ment)?', 'game-chang(?:er|ers|ing)',
      'cutting-edge', 'revolutioni[sz](?:e|es|ed|ing)', 'AI-powered', 'agentic',
    ],
  },
  {
    id: 'forbidden-word',
    message: 'forbidden word (WRITING.md §9)',
    terms: [
      'just', 'simply', 'easily', 'quickly', 'effortlessly',
      'please', 'sorry', 'oops', 'whoops', 'uh-oh',
      'hey', 'hi there', 'friend', 'folks', "y'all",
      "let's", "we'll", 'let me', "I'll",
      'amazing', 'awesome', 'great', 'wonderful', 'perfect',
      "you've got this", "you're all set", 'way to go',
    ],
  },
  {
    id: 'singular-first-person',
    message: 'singular first person; the house voice is "we" and "our"',
    // "I'll" and "let me" are reported once, as forbidden words.
    terms: ['my', '(?<!\\blet\\s+)me', 'mine', 'myself', "I'm", "I've", "I'd"],
  },
];

export const MAX_SENTENCES_PER_BLOCK = 4;

// DOCTRINE.md "Pages": a Reference page keeps its lede under 40 words and each caption under 25.
// A Reference page marks its <main> with the class "ref". Front doors and chapters carry a
// whole-page budget instead, so these limits do not apply to them.
export const BUDGETS = [
  { id: 'lede-budget', classes: ['lede'], tags: [], limit: 40 },
  { id: 'caption-budget', classes: ['caption'], tags: ['figcaption'], limit: 25 },
];
export const REFERENCE_PAGE = /<main\b[^>]*\bclass\s*=\s*["'](?:[^"']*\s)?ref(?:\s[^"']*)?["']/i;

// Words that end with a period but do not end a sentence.
export const ABBREVIATIONS = [
  'e.g', 'i.e', 'etc', 'vs', 'cf', 'approx', 'al', 'fig', 'no', 'nos', 'vol', 'p', 'pp',
  'mr', 'mrs', 'ms', 'dr', 'st', 'jr', 'sr', 'inc', 'ltd', 'co', 'corp', 'u.s', 'u.k', 'a.m', 'p.m',
];

export const SUPPRESS_MARKER = 'prose-check-ignore';
const EXTENSIONS = new Set(['.md', '.mdx', '.html']);
// Attributes whose values a reader sees or hears.
const VISIBLE_ATTRIBUTES = ['alt', 'title', 'placeholder', 'aria-label']
  .map((name) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));

const WORD_EDGE_BEFORE = '(?<![\\p{L}\\p{N}_\'’-])';
const WORD_EDGE_AFTER = '(?![\\p{L}\\p{N}_-]|[\'’]\\p{L})';
function termPattern(terms) {
  const body = terms.map((t) => t.replace(/'/g, "['’]").replace(/ /g, '\\s+')).join('|');
  return new RegExp(`${WORD_EDGE_BEFORE}(?:${body})${WORD_EDGE_AFTER}`, 'giu');
}
const COMPILED_WORD_RULES = WORD_RULES.map((rule) => ({
  ...rule,
  pattern: rule.pattern ?? termPattern(rule.terms),
}));

// ---------- text masking ----------
// Every step keeps each newline, so an offset in the result maps back to its source line.

const blank = (text) => text.replace(/[^\n]+/g, ' ');
const newlinesOf = (text) => text.replace(/[^\n]/g, '');

const ENTITIES = {
  mdash: '—', ndash: '–', nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', middot: '·', times: '×',
};
function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (_, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return code === 10 || code > 0x10ffff ? ' ' : String.fromCodePoint(code);
    }
    return ENTITIES[name.toLowerCase()] ?? ' ';
  });
}

function blankFencedCode(text) {
  let fence = null;
  return text.split('\n').map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (marker && marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      return '';
    }
    if (marker) { fence = marker; return ''; }
    return line;
  }).join('\n');
}

// Regions no rule reads: code, scripts, styles, comments and quoted blocks.
function maskShared(raw, filePath) {
  const isMarkdown = /\.mdx?$/i.test(filePath);
  let text = raw
    .replace(/<!--[\s\S]*?-->/g, blank)
    // <s> and <del> show a string as wrong, so they quote it rather than use it.
    .replace(/<(script|style|pre|code|textarea|blockquote|s|del)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, blank);
  if (!isMarkdown) return text;
  text = text.replace(/^---\n[\s\S]*?\n---(?=\n)/, blank);
  text = blankFencedCode(text)
    .replace(/``[^\n]*?``|`[^`\n]*`/g, ' ')
    .replace(/^[ \t]*>.*$/gm, '')
    .replace(/^[ \t]*\[[^\]\n]+\]:[ \t]*\S.*$/gm, '');
  // MDX: module lines and JSX expressions are code.
  if (/\.mdx$/i.test(filePath)) text = text.replace(/^(?:import|export)\s.*$/gm, '').replace(/\{[^{}\n]*\}/g, ' ');
  return text;
}

const TAG = /<\/?[a-z][a-z0-9-]*(?:[^>"']|"[^"]*"|'[^']*')*>|<![^>]*>/gi;
function visibleAttributeText(tag) {
  const values = [];
  for (const attribute of VISIBLE_ATTRIBUTES) {
    const m = tag.match(attribute);
    if (m) values.push(m[1] ?? m[2]);
  }
  return values.length ? ` ${values.join(' ')} ` : ' ';
}

// Text a reader sees, with links reduced to their words. keepAttributes adds alt text and labels.
function readable(text, { keepAttributes = false } = {}) {
  return decodeEntities(
    text
      .replace(/\]\((?:[^()\n]|\([^()\n]*\))*\)/g, ']')
      .replace(TAG, (tag) => (keepAttributes ? visibleAttributeText(tag).replace(/\n/g, ' ') : ' ') + newlinesOf(tag)),
  ).replace(/\b(?:https?:\/\/|www\.|mailto:)[^\s<>"'\])]+/gi, ' ');
}

const QUOTED = /"(?:[^"\n]|\n(?![ \t]*\n)){0,400}"|“(?:[^”\n]|\n(?![ \t]*\n)){0,400}”/g;
function voiceText(shared) {
  const withoutQuotes = shared.replace(/<q\b[^>]*>[\s\S]*?<\/q\s*>/gi, blank);
  return readable(withoutQuotes, { keepAttributes: true }).replace(QUOTED, blank);
}

// ---------- structure ----------

function lineIndex(text) {
  const starts = [0];
  for (let i = text.indexOf('\n'); i !== -1; i = text.indexOf('\n', i + 1)) starts.push(i + 1);
  return (offset) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= offset) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  };
}

// Yields each element with one of these tag names, matching nested elements of the same name.
// The HTML must close each element it checks: an unclosed <p> or <li> runs to the end of the file.
function* elements(html, tags) {
  const open = new RegExp(`<(${tags.join('|')})\\b((?:[^>"']|"[^"]*"|'[^']*')*)>`, 'gi');
  for (let m = open.exec(html); m; m = open.exec(html)) {
    const tag = m[1].toLowerCase();
    const scan = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    scan.lastIndex = open.lastIndex;
    let depth = 1;
    let end = html.length;
    let innerEnd = html.length;
    for (let s = scan.exec(html); s; s = scan.exec(html)) {
      depth += s[1] ? -1 : 1;
      if (depth === 0) { innerEnd = s.index; end = scan.lastIndex; break; }
    }
    yield { tag, attrs: m[2], start: m.index, inner: html.slice(open.lastIndex, innerEnd), end };
  }
}

function classesOf(attrs) {
  const m = attrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  return (m?.[1] ?? m?.[2] ?? '').split(/\s+/).filter(Boolean);
}

const ABBREVIATION_SET = new Set(ABBREVIATIONS);
export function countSentences(text) {
  const clean = text.replace(/\s+/g, ' ').trim();
  let count = 0;
  let lastEnd = 0;
  const end = /([\p{L}\p{N}.]*)([.!?…]+)["'”’)\]*_]*(?=\s+["'“‘(\[*_]*\p{Lu}|$)/gu;
  for (const m of clean.matchAll(end)) {
    const word = m[1].toLowerCase().replace(/\.$/, '');
    const abbreviation = m[2] === '.' && (ABBREVIATION_SET.has(word) || /^(?:\p{L}\.)*\p{L}$/u.test(word));
    if (abbreviation) continue;
    count += 1;
    lastEnd = m.index + m[0].length;
  }
  return count + (/\p{L}/u.test(clean.slice(lastEnd)) ? 1 : 0);
}

const wordCount = (text) => (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%-]*/gu) ?? []).length;
const normalizeHeading = (text) => readable(text).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const HTML_BLOCK_START = /^\s*<\/?(?:div|p|ul|ol|li|dl|dd|dt|table|tr|td|th|section|article|aside|header|footer|nav|main|details|summary|figure|figcaption|h[1-6]|img|br|hr|picture|video)\b/i;
const LIST_ITEM = /^\s*(?:[-*+]|\d+[.)])\s+/;
const MD_HEADING = /^ {0,3}(#{1,6})[ \t]+(.*?)[ \t#]*$/;

// Markdown paragraphs and list items, each with the source lines it covers.
function markdownBlocks(shared) {
  const blocks = [];
  let current = null;
  const close = () => { if (current) blocks.push(current); current = null; };
  shared.split('\n').forEach((line, i) => {
    const lineNo = i + 1;
    if (!line.trim() || MD_HEADING.test(line)) { close(); return; }
    if (/^\s*\|/.test(line)) {
      close();
      for (const cell of line.split('|')) blocks.push({ text: cell, start: lineNo, end: lineNo });
      return;
    }
    if (LIST_ITEM.test(line) || HTML_BLOCK_START.test(line)) close();
    if (!current) current = { text: '', start: lineNo, end: lineNo, html: HTML_BLOCK_START.test(line) };
    current.text += `${line.replace(LIST_ITEM, '')}\n`;
    current.end = lineNo;
  });
  close();
  return blocks.filter((b) => !b.html);
}

function headingFindings(shared, isMarkdown, lineOf) {
  const headings = [];
  if (isMarkdown) {
    shared.split('\n').forEach((line, i) => {
      const m = line.match(MD_HEADING);
      if (m) headings.push({ text: m[2], line: i + 1 });
    });
  }
  for (const el of elements(shared, ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])) {
    headings.push({ text: el.inner, line: lineOf(el.start) });
  }
  headings.sort((a, b) => a.line - b.line);
  const seen = new Map();
  const findings = [];
  for (const h of headings) {
    const key = normalizeHeading(h.text);
    if (!key) continue;
    if (seen.has(key)) {
      findings.push({ line: h.line, lines: [seen.get(key), h.line], rule: 'duplicate-heading',
        message: `heading repeats line ${seen.get(key)}`, match: key });
    } else seen.set(key, h.line);
  }
  return findings;
}

function blockFindings(shared, isMarkdown, lineOf) {
  const blocks = isMarkdown ? markdownBlocks(shared) : [];
  for (const el of elements(shared, ['p', 'li', 'dd'])) {
    const inner = el.tag === 'li' ? el.inner.split(/<(?:ul|ol)\b/i)[0] : el.inner;
    blocks.push({ text: inner, start: lineOf(el.start), end: lineOf(el.end) });
  }
  const findings = [];
  for (const b of blocks) {
    // Button labels are not sentences, and quoted speech is someone else's sentences.
    const text = readable(b.text.replace(/<button\b[^>]*>[\s\S]*?<\/button\s*>/gi, blank)).replace(QUOTED, blank);
    const n = countSentences(text);
    if (n > MAX_SENTENCES_PER_BLOCK) {
      findings.push({ line: b.start, lines: range(b.start, b.end), rule: 'sentences-per-block',
        message: `${n} sentences in one block; keep it to ${MAX_SENTENCES_PER_BLOCK}`, match: snippet(text) });
    }
  }
  return findings;
}

function budgetFindings(shared, lineOf) {
  if (!REFERENCE_PAGE.test(shared)) return [];
  const findings = [];
  const tags = ['p', 'div', 'span', 'figcaption', 'small', 'li', 'td', 'dd', 'header', 'section'];
  for (const el of elements(shared, tags)) {
    const classes = classesOf(el.attrs);
    const budget = BUDGETS.find((b) => b.tags.includes(el.tag) || b.classes.some((c) => classes.includes(c)));
    if (!budget) continue;
    const text = readable(el.inner);
    const words = wordCount(text);
    if (words >= budget.limit) {
      const start = lineOf(el.start);
      findings.push({ line: start, lines: range(start, lineOf(el.end)), rule: budget.id,
        message: `${words} words; keep it under ${budget.limit} (DOCTRINE.md Pages)`, match: snippet(text) });
    }
  }
  return findings;
}

function wordFindings(voice) {
  const lineOf = lineIndex(voice);
  const findings = [];
  for (const rule of COMPILED_WORD_RULES) {
    rule.pattern.lastIndex = 0;
    for (const m of voice.matchAll(rule.pattern)) {
      const line = lineOf(m.index + m[0].search(/\S|$/));
      findings.push({ line, lines: [line], rule: rule.id, message: rule.message, match: m[0].replace(/\s+/g, ' ').trim() });
    }
  }
  return findings;
}

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const snippet = (text) => {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > 60 ? `${flat.slice(0, 57)}...` : flat;
};

/** Findings for one file's text. Each finding: { line, lines, rule, message, match }. */
export function checkText(raw, filePath) {
  const isMarkdown = /\.mdx?$/i.test(filePath);
  const shared = maskShared(raw, filePath);
  const lineOf = lineIndex(shared);
  const suppressed = new Set();
  raw.split('\n').forEach((line, i) => { if (line.includes(SUPPRESS_MARKER)) suppressed.add(i + 1); });
  return [
    ...wordFindings(voiceText(shared)),
    ...blockFindings(shared, isMarkdown, lineOf),
    ...headingFindings(shared, isMarkdown, lineOf),
    ...(isMarkdown ? [] : budgetFindings(shared, lineOf)),
  ]
    .filter((f) => !f.lines.some((l) => suppressed.has(l)))
    .sort((a, b) => a.line - b.line || a.rule.localeCompare(b.rule));
}

// ---------- scope and git ----------

class UsageError extends Error {}
// Git reports real paths; resolving symlinks here keeps excludes and output paths comparable.
const realPath = (p) => (existsSync(p) ? realpathSync(p) : path.resolve(p));

function parseArgs(argv) {
  const opts = { all: false, base: null, excludes: [], paths: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') opts.all = true;
    else if (arg === '--base' || arg === '--exclude') {
      const value = argv[i += 1];
      if (!value) throw new UsageError(`${arg} needs a value`);
      if (arg === '--base') opts.base = value; else opts.excludes.push(realPath(value));
    } else if (arg.startsWith('--')) throw new UsageError(`unknown option ${arg}`);
    else opts.paths.push(arg);
  }
  if (!opts.paths.length) throw new UsageError('name at least one file or directory to check');
  for (const p of opts.paths) if (!existsSync(p)) throw new UsageError(`no such file or directory: ${p}`);
  opts.base ??= `origin/${process.env.GITHUB_BASE_REF || 'main'}`;
  return opts;
}

function inScope(absPath, excludes) {
  if (!EXTENSIONS.has(path.extname(absPath).toLowerCase())) return false;
  return !excludes.some((ex) => absPath === ex || absPath.startsWith(ex + path.sep));
}

function walk(target, out) {
  if (statSync(target).isFile()) { out.push(realPath(target)); return; }
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const child = path.join(target, entry.name);
    if (entry.isDirectory()) walk(child, out); else if (entry.isFile()) out.push(realPath(child));
  }
}

function git(args, cwd = process.cwd()) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (error) {
    throw new UsageError(`git ${args.join(' ')} failed: ${String(error.stderr || error.message).trim()}`);
  }
}

// Lines added since the merge base of base, per absolute path; untracked files count in full.
function addedLines(paths, base) {
  const root = git(['rev-parse', '--show-toplevel']).trim();
  try {
    git(['rev-parse', '--verify', '--quiet', `${base}^{commit}`]);
  } catch {
    throw new UsageError(`base ref ${base} not found; fetch it or pass --base <ref>`);
  }
  const added = new Map();
  // A rename entry carries the old and the new path. The per-file diff names both, so git pairs
  // them and counts only the lines the branch changed, not the whole file as new.
  const status = git(['diff', '--merge-base', base, '-M', '--name-status', '-z', '--diff-filter=AMR', '--', ...paths]);
  const fields = status.split('\0');
  for (let i = 0; i + 1 < fields.length;) {
    const names = fields.slice(i + 1, i + (fields[i].startsWith('R') ? 3 : 2));
    i += names.length + 1;
    const name = names.at(-1);
    const pathspecs = names.map((n) => `:(literal)${n}`);
    const diff = git(['diff', '--merge-base', base, '-M', '-U0', '--no-color', '--no-ext-diff', '--', ...pathspecs], root);
    const lines = new Set();
    for (const [, start, count] of diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)) {
      for (let n = 0; n < Number(count ?? 1); n += 1) lines.add(Number(start) + n);
    }
    added.set(path.join(root, name), lines);
  }
  const untracked = git(['ls-files', '-z', '--others', '--exclude-standard', '--full-name', '--', ...paths]);
  for (const name of untracked.split('\0').filter(Boolean)) added.set(path.join(root, name), 'all');
  return added;
}

export function run(argv, write = (s) => process.stdout.write(s), warn = (s) => process.stderr.write(s)) {
  let opts;
  let files;
  let added = null;
  try {
    opts = parseArgs(argv);
    if (opts.all) {
      files = [];
      for (const p of opts.paths) walk(p, files);
    } else {
      added = addedLines(opts.paths, opts.base);
      files = [...added.keys()];
    }
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    warn(`prose-check: ${error.message}\n`);
    return 2;
  }
  files = [...new Set(files)].filter((f) => inScope(f, opts.excludes) && existsSync(f)).sort();
  const cwd = realPath(process.cwd());
  let total = 0;
  for (const file of files) {
    const keep = added?.get(file);
    const findings = checkText(readFileSync(file, 'utf8'), file)
      .filter((f) => !added || keep === 'all' || f.lines.some((l) => keep.has(l)));
    for (const f of findings) write(`${path.relative(cwd, file)}:${f.line}: ${f.rule}: ${f.message} (${f.match})\n`);
    total += findings.length;
  }
  const mode = opts.all ? 'all lines' : `lines added since ${opts.base}`;
  warn(`prose-check: ${total} finding(s) in ${files.length} file(s), ${mode}\n`);
  return total ? 1 : 0;
}

// Compare real paths, so the guard holds when a caller runs this file through a symlink.
if (process.argv[1] && realPath(process.argv[1]) === realPath(fileURLToPath(import.meta.url))) {
  process.exitCode = run(process.argv.slice(2));
}
