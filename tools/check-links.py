"""Checks the built site (public/): every internal href, src and poster points to a file
that exists, and every #fragment to an id on its page. Run after `hugo --minify`."""
import glob, os, re, sys, urllib.parse

root = "public"
base = re.search(r'^baseURL = "([^"]+)"', open("hugo.toml").read(), re.M).group(1)
prefix = urllib.parse.urlparse(base).path
bad, n = set(), 0
for f in glob.glob(f"{root}/**/*.html", recursive=True):
    for m in re.finditer(r'(?:href|src|poster)="?([^" >]+)', open(f).read()):
        u = m.group(1)
        if u.startswith(base):
            u = u[len(base) - len(prefix):]
        elif u.startswith(("http", "mailto", "data:")):
            continue
        path, _, frag = u.partition("#")
        if not path:
            continue
        n += 1
        if path.startswith(prefix):
            p = path[len(prefix):]
        elif path.startswith("/"):
            bad.add((f, u)); continue
        else:
            p = os.path.relpath(os.path.join(os.path.dirname(f), path), root)
        fp = os.path.join(root, urllib.parse.unquote(p))
        if os.path.isdir(fp):
            fp = os.path.join(fp, "index.html")
        if not os.path.exists(fp):
            bad.add((f, u)); continue
        if frag and fp.endswith(".html") and not re.search(r'id="?' + re.escape(frag) + r'[" >]', open(fp).read()):
            bad.add((f, u))
print(f"{n} links checked, {len(bad)} broken")
for f, u in sorted(bad):
    print(f"  {f}: {u}")
sys.exit(1 if bad else 0)
