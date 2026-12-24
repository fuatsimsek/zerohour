# ZeroHour

**Hundreds of vulnerabilities are published every day. ZeroHour tells you which one to look at first.**

[Open the site](https://fuatsimsek.github.io/zerohour/en/) | [Türkçe README](README.md) | [System status](https://fuatsimsek.github.io/zerohour/en/durum.html)

![ZeroHour home page](docs/home.jpg)

ZeroHour is a free early warning system that scans the official CVE list every 15 minutes. It is built for SOC and blue
teams. For every important vulnerability it answers these questions on one page:

- Is it really used in attacks, and since when?
- Is there working exploit code, and how trustworthy is it?
- Which version fixes it, and how do I patch?
- What should I look for in my SIEM?

## What it does for you

| If you want | Go to |
|---|---|
| To know if anything is urgent today | [Home](https://fuatsimsek.github.io/zerohour/en/) |
| Only the products you use | **My products** on the home page. The list stays in your browser |
| A summary for your team or manager | [Bulletin](https://fuatsimsek.github.io/zerohour/en/bulten.html), copy it as text in one click |
| One vendor's vulnerabilities | [Vendors](https://fuatsimsek.github.io/zerohour/en/ureticiler.html), each with its own feed |
| SIEM rules | [Detection](https://fuatsimsek.github.io/zerohour/en/tespit.html): Sigma, Splunk, QRadar and Sentinel |
| To hear about new ones | [Follow](https://fuatsimsek.github.io/zerohour/en/takip.html) |
| The data in a program | [Data and API](https://fuatsimsek.github.io/zerohour/en/veri.html), no key needed |
| To know what KEV, EPSS or SSVC mean | [How it works](https://fuatsimsek.github.io/zerohour/en/yontem.html) |

## How it works

New and changed records come from the official CVE list, without waiting for NVD analysis. Each record is enriched with
exploitation in the wild (CISA KEV and SSVC), exploitation likelihood (FIRST EPSS), public exploits (PoC-in-GitHub,
trickest/cve, Exploit-DB), Metasploit modules, Nuclei templates and package fixes (GitHub Advisory Database), then scored
from 0 to 100. Important ones get an article in Turkish and English.

Published articles are re-checked. If exploit code or attacks appear later, the article is updated and moves to the top.

**What raises the score most?** In order: exploitation in the wild, CISA reporting active exploitation, a Metasploit module,
a credible PoC, and high EPSS. CVSS alone is not enough: a CVSS 10 flaw nobody uses is less urgent than a CVSS 8 flaw used
in attacks today.

**PoC confidence.** Some public PoCs are fake and some carry malware. ZeroHour does not run the code; it rates each one from
its source, repository facts and common signs of fakes.

## Using the data

| Address | Contents |
|---|---|
| [`api/latest.json`](https://fuatsimsek.github.io/zerohour/api/latest.json) | Newest 300 articles |
| [`api/kev.json`](https://fuatsimsek.github.io/zerohour/api/kev.json) | Exploited in the wild only |
| [`api/latest.csv`](https://fuatsimsek.github.io/zerohour/api/latest.csv) | As a table (Excel, SIEM lookup) |
| `api/cve/CVE-….json` | Details of one CVE |
| [`en/rss.xml`](https://fuatsimsek.github.io/zerohour/en/rss.xml), [`en/rss-acil.xml`](https://fuatsimsek.github.io/zerohour/en/rss-acil.xml), [`en/rss-kev.xml`](https://fuatsimsek.github.io/zerohour/en/rss-kev.xml) | For reader apps: all, urgent, exploited |

Field descriptions and examples are on the [Data and API](https://fuatsimsek.github.io/zerohour/en/veri.html) page.

## Good to know

- Free. No account, key, ads, cookies or visitor tracking.
- Text is generated from source data with templates, not by AI, and every article links to its sources.
- Detection rules are generic drafts. They have not been tested on a live SIEM; try them in your own environment first.
- Found wrong data? [Report it](https://github.com/fuatsimsek/zerohour/issues/new/choose). Always confirm decisions with the vendor advisory.

## About this repository

It holds only the runner that publishes the site, and the documentation. The source code is private. See
[CHANGELOG.md](CHANGELOG.md) for changes and [SECURITY.md](SECURITY.md) for reporting a security issue.

© 2026 Fuat Şimşek. All rights reserved. Data belongs to its owners: CVE records to the CVE Program, KEV and SSVC to CISA,
EPSS to FIRST. CVE is a registered trademark of MITRE.
