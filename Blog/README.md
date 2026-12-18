# Writing and publishing blog posts

The public blog list and post pages are built from the Markdown files in `_posts`. To add or edit posts without changing code, use the hosted Pages CMS editor:

1. Open [Pages CMS](https://app.pagescms.org) and sign in with GitHub.
2. Install/authorize the Pages CMS GitHub App for the `shisui16/heavenslawn` repository.
3. Open the **Blog posts** collection. Choose **New blog post** to add one, or open an entry to edit it.
4. Fill in the title, date, category, excerpt, image, and article body using the form and rich-text editor.
5. Save. Pages CMS commits the Markdown file to GitHub; GitHub Pages rebuilds the site and publishes the change.

Images uploaded through the editor are stored in `Blog/uploads`. The same post data supplies the blog cards on both `index.html` and `blog.html`.

Both entry points link directly to the same post page. The post layout includes links back to the blog at the top and bottom of each article.

The original Quarto source and generated HTML are retained as an archive. The live version of “Propagation of Errors” is managed in `_posts`; edit that entry in Pages CMS for changes to appear on the site. `posts.local.js` is only a fallback for opening files directly with `file://`; the deployed site uses the Jekyll-generated `Blog/posts.json`.
