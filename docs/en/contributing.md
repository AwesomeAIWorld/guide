---
title: Contributing
---

# Contributing

Every article on this site is a Markdown file in the GitHub repository. The **Edit on GitHub** link at the top and bottom of each page opens that article's source file directly.

## Edit an article

1. Click "Edit on GitHub" at the top right of the article.
2. Edit the content on GitHub's website and submit a Pull Request.
3. Once merged, GitHub Actions automatically rebuilds and publishes the site.

## Add a tool

Under `docs/`, create a directory named after the tool's English name, for example `docs/gemini/`:

```text
docs/gemini/
├── index.md          # Tool overview; the frontmatter determines the home page card
├── 01-getting-started.md
├── 02-xxx.md
└── 03-xxx.md
```

Example frontmatter for `index.md`:

```yaml
---
title: Gemini
description: Google's multimodal AI assistant
category: Chat      # The home page filter buttons group by this field
vendor: Google
tags: [Chat, Multimodal]
---
```

Chapter files are sorted by file name, and sidebar titles come from each file's `title` (or its first H1). No configuration changes are needed: the sidebar and home page cards are generated automatically.

## Writing conventions

- The Chinese version lives in `docs/<tool>/` and the English version in `docs/en/<tool>/`, with the same file names.
- Each chapter focuses on one thing, and opens with one sentence explaining "what you'll be able to do after reading."
- For information that changes easily, such as prices, quotas, and version numbers, note the date or link to the official source.
