# heavenslawn
My own personal website to update all my work at one place

## Private LaTeX library

The library is an unlinked, noindex page. It reads files from the private
`LaTeXfiles` GitHub repository only after a fine-grained access token is
entered, and refuses to open a public repository. The token is stored in this
browser encrypted with the passphrase, using the vault helper shared with the
finance app.

Create a separate fine-grained token for `LaTeXfiles` with **Contents: read**
only; the finance app's token is scoped to a different repository. Never put a
token or document content in this public website repository.

To generate HTML conversions, run this from the website repository root with
Git and Quarto installed:

```powershell
.\scripts\publish-latex-library.ps1
```

The script defaults to the sibling `..\LaTeXfiles` clone and writes conversions
next to their TeX sources. Commit and push those HTML files (and any source files
that are only local) to the **private** repository. Do not copy the documents
into this public site repository.
