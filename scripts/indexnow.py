"""Tell Bing and other IndexNow search engines (indexnow.org) about every page in the live sitemap.
ChatGPT search and Copilot draw on Bing's index, so new or changed pages are picked up sooner.
Run after a deploy that adds or changes pages:  python3 scripts/indexnow.py
The key file public/e0d45fef86bc4e13c9f77d2d4f9e9b5c.txt must stay on the site."""
import json, re, urllib.request

KEY = "e0d45fef86bc4e13c9f77d2d4f9e9b5c"
HOST = "ronipaul.com"
sitemap = urllib.request.urlopen(f"https://{HOST}/sitemap.xml", timeout=30).read().decode()
urls = re.findall(r"<loc>(.*?)</loc>", sitemap)
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls[:10000]}).encode()
# Bing shares IndexNow submissions with the other participating engines.
req = urllib.request.Request("https://www.bing.com/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "ronipaul-indexnow/1.0"})
with urllib.request.urlopen(req, timeout=30) as r:
    print(f"IndexNow: submitted {len(urls)} URLs, HTTP {r.status}")
