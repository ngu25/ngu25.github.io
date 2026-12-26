# ngu25.github.io

Personal hardware engineering portfolio, projects archive, blog, and Off the Bench space for **Navadeep Ganesh**.

## Quick Content Update Guide (No HTML Needed)

| What to Update | File to Edit |
| :--- | :--- |
| **New blog post or ride story** | Add a Markdown file in `_posts/YYYY-MM-DD-title.md` (topics auto-group into **Hardware**, **Tech Notes**, **Travel**, **Reading**; tag `rides` or `cycling` to auto-add under **Off the Bench → Ride Stories**) |
| **Landing hero text, Core Focus, Featured Spaces** | `_data/home.yml` |
| **Live "Tune In" (`NGU DD.MM MHz`) status** | `_data/now.yml` |
| **Projects (auto-sorted newest first, supports `url-e14` & `url-github`)** | `_data/projects.yml` |
| **External Element14 / Medium articles** | `_data/external_writing.yml` |
| **Experience, Skills & Tools, Publications, Awards** | `_data/resume.yml` |
| **Site links, Goodreads ID, Formspree, Analytics** | `_config.yml` |

## Local Preview

```powershell
bundle exec jekyll serve --config _config.yml,_config-dev.yml
```
