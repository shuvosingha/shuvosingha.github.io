# Shuvo Singha: academic website (Jekyll + GitHub Pages)

Blog-first static site. No backend, no paid services. Content lives in Markdown and YAML files.

## Structure
- `_posts/` blog articles · `_projects/` research projects · `_data/` profile, categories, publications, presentations, posters
- `assets/images/`, `assets/documents/` · `about/`, `projects/`, `work/` pages · `_config.yml` site settings

All text marked **PLACEHOLDER** is sample content: replace or delete it. Nothing was invented beyond your CV.

## 1. Change profile information
Edit `_data/profile.yml` (name, title, links, photo path; add your ORCID iD) and `_config.yml` (`email`, `url`). The biography and experience text is in `about/index.html`. Put your photo in `assets/images/` and update `photo:`.

## 2. Add a blog post
Create `_posts/YYYY-MM-DD-short-title.md`:
```
---
title: "Title"
subtitle: "Optional"
date: 2026-12-10
updated: 2026-12-12      # optional
category: One Health      # one of _data/categories.yml
tags: [AMR, field research]
excerpt: "One or two sentences."
author: Shuvo Singha
featured_image: /assets/images/photo.jpg   # optional
published: true           # false = draft (hidden)
---
Write in Markdown. End with a "## References" section.
```
Archive, filters, search index, reading time and related articles update automatically.

## 3. Add a project
Copy a file in `_projects/`, edit the fields. `order:` sets its position in the Projects dropdown. Delete a file to remove the project.

## 4. Add a publication
Add a line at the top of `_data/publications.yml` (same format as the others). Presentations: `_data/presentations.yml`.

## 5. Upload a poster or presentation
Put the PDF in `assets/documents/`, then add an entry to `_data/posters.yml` with `pdf: /assets/documents/your-file.pdf`. It gets an inline preview and a download link.

## 6. Newsletter
Static hosting cannot store emails, so the form posts to a provider. Without configuration it shows a "not configured" message and never claims success.
Buttondown example: create a free account, then set in `_config.yml`:
`newsletter_endpoint: "https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME"`
Mailchimp: use the form action URL from Audience > Signup forms > Embedded forms. The form field is named `email`.

## 7. Deploy
1. Create a GitHub repo (`USERNAME.github.io` for a root URL) and push these files to `main`.
2. Repo Settings > Pages > Source: **GitHub Actions** (workflow included in `.github/workflows/pages.yml`).
3. Set `url` (and `baseurl` if the repo is not `USERNAME.github.io`) in `_config.yml`.
4. Every push to `main` rebuilds the site. Local preview: `bundle install && bundle exec jekyll serve`.

## 8. Custom domain
Settings > Pages > Custom domain, enter it, and tick Enforce HTTPS. At your registrar add a CNAME record `www` → `USERNAME.github.io` (and A records to GitHub's Pages IPs for the apex domain; see GitHub docs). Then set `url:` in `_config.yml` to the new domain.
