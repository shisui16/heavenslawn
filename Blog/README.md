# Writing and publishing blog posts

The public blog list and post pages are built from the Markdown files in `_posts`. To add or edit posts without changing code, use the hosted Pages CMS editor:

1. Open [Pages CMS](https://app.pagescms.org) and sign in with GitHub.
2. Install/authorize the Pages CMS GitHub App for the `shisui16/heavenslawn` repository.
3. Open the **Blog posts** collection. Choose **New blog post** to add one, or open an entry to edit it.
4. Fill in the title, date, category, excerpt, image, and article body.
   The article body is Markdown. In its editor, use **Source** mode for raw
   Markdown, equations, and Mermaid code blocks; the visual editor is fine for
   ordinary headings, lists, links, and images.
5. Save. Pages CMS commits the Markdown file to GitHub; GitHub Pages rebuilds the site and publishes the change.

## Equations, plots, and diagrams

The post template renders LaTeX with KaTeX. Use `$...$` or `\(...\)` for
inline math and `$$...$$` or `\[...\]` on separate lines for display math.
In Pages CMS, keep equations inside these delimiters and edit their LaTeX in
**Source** mode. The field is configured to preserve delimited math when
switching between Editor and Source; write LaTeX commands with single
backslashes (for example, `\frac`, not `\\frac`).
For example:

```markdown
The uncertainty is $\sigma_f = \sqrt{\sum_i (\partial f/\partial x_i)^2\sigma_i^2}$.

$$
\frac{\Delta f}{f} =
\sqrt{\left(\frac{\Delta x}{x}\right)^2 +
      \left(\frac{\Delta y}{y}\right)^2}
$$
```

Upload scientific plots as images with the article editor's image button; they
are saved in `Blog/uploads` and inserted into the Markdown body. For simple
charts or flow diagrams, use a fenced Mermaid block in **Source** mode:

````markdown
```mermaid
xychart-beta
  x-axis [1, 2, 3, 4]
  y-axis "y" 0 --> 10
  line [2, 5, 3, 8]
```
````

The CMS editor has **Display equation** and **Mermaid chart** snippets available
from its `/` menu. Preview a saved post after publishing to check equations,
images, and diagrams.

Images uploaded through the editor are stored in `Blog/uploads`. The same post data supplies the blog cards on both `index.html` and `blog.html`.

Both entry points link directly to the same post page. The post layout includes links back to the blog at the top and bottom of each article.

The original Quarto source and generated HTML are retained as an archive. The live version of “Propagation of Errors” is managed in `_posts`; edit that entry in Pages CMS for changes to appear on the site. `posts.local.js` is only a fallback for opening files directly with `file://`; the deployed site uses the Jekyll-generated `Blog/posts.json`.
