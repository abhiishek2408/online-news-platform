import os, re

ROOT = r"C:\Users\hp\Desktop\NewsWebsite\frontend\src"
USER = os.path.join(ROOT, "components", "user")

files = []
for dirpath, dirs, fnames in os.walk(ROOT):
    for f in fnames:
        if f.endswith((".jsx", ".js", ".css")):
            files.append(os.path.join(dirpath, f))

def is_user_file(p):
    return USER in p or p.endswith("App.js")

# ---------- exact pre-replacements (before generic handling) ----------
exact_global = [
    # App.js cookie banner: solid navy banner + solid red Accept button
    ("bg-gradient-to-r from-purple-700 via-pink-600 to-yellow-400", "bg-ink"),
    ("bg-white text-purple-700 font-bold shadow-md hover:bg-purple-100", "bg-accent text-white font-bold shadow-md hover:bg-accent-dark"),
    # invalid class fix
    ("border-t border-gradient-to-r from-transparent via-purple-300 dark:via-purple-700 to-transparent",
     "border-t border-gray-300 dark:border-gray-700"),
    # WeatherPage dead class
    ("animate-spin-slow", "animate-pulse"),
    # Footer placeholder contact
    ("contact@tagdiv.com", "contact@newsalpha.com"),
    # Navbar logo emoji -> nothing (wordmark below carries brand)
    ('<span className="text-3xl mr-2">🌐</span>', ''),
    # ReviewForm broken relative endpoint -> real backend
    ("fetch('/api/comments'", "fetch('https://online-news-platform-backend.onrender.com/api/comments'"),
]

GRAD_TOKEN = re.compile(r"(?:dark:|hover:|group-hover[^:\s]*:|dark:group-hover[^:\s]*:)?(?:bg-gradient-to-[a-z]+|from-[a-zA-Z]+-[\w/%]+|via-[a-zA-Z]+-[\w/%]+|to-[a-zA-Z]+-[\w/%]+)")
STOP_TOKEN = re.compile(r"\b(?:dark:|hover:|group-hover[^:\s]*:|dark:group-hover[^:\s]*:)?(?:from|via|to)-[a-zA-Z]+-[\w/%]+")

def process_line(line):
    if "from-black" in line or "animate-shimmer" in line:
        return line
    if "gradient" not in line and not re.search(r"\b(?:from|via|to)-(purple|pink|yellow|blue|indigo|fuchsia)-", line):
        return line
    if not re.search(r"(purple|pink|yellow|blue|indigo|fuchsia|gray|white)", line):
        return line
    # gradient text headings
    if "bg-clip-text" in line:
        line = GRAD_TOKEN.sub("", line)
        line = line.replace("text-transparent", "text-gray-900 dark:text-white")
        return re.sub(r"\s+", " ", line).strip() if False else line
    # button-like?
    buttonish = ("rounded-full" in line or "<button" in line or "font-bold" in line
                 or "font-semibold" in line or "px-" in line)
    if "bg-gradient" in line:
        if buttonish:
            # first bg-gradient token -> solid red; strip all stop tokens
            line = re.sub(r"(?:dark:|hover:)?bg-gradient-to-[a-z]+", "bg-accent hover:bg-accent-dark", line, count=1)
            line = STOP_TOKEN.sub("", line)
        else:
            # cards / containers: drop gradient entirely (solid bg-* nearby remains)
            line = GRAD_TOKEN.sub("", line)
    else:
        # only stop tokens present (e.g. ternary continuations)
        if re.search(r"(purple|pink|yellow|blue|indigo|fuchsia)-", line):
            line = STOP_TOKEN.sub("", line)
    return line

purple_map = [
    (r"purple-400", "accent"), (r"purple-500", "accent"), (r"purple-600", "accent"),
    (r"purple-700", "ink-700"), (r"purple-800", "ink-800"), (r"purple-900", "ink-900"),
    (r"purple-300", "gray-300"), (r"purple-200", "accent-soft"), (r"purple-100", "gray-100"),
    (r"purple-50", "gray-50"),
    (r"pink-400", "accent"), (r"pink-500", "accent"), (r"pink-600", "accent"),
    (r"pink-700", "accent-dark"), (r"pink-800", "accent-dark"), (r"pink-900", "accent-dark"),
    (r"pink-300", "accent"), (r"pink-200", "accent-soft"), (r"pink-100", "accent-soft"),
    (r"pink-50", "accent-soft"),
    (r"indigo-\d+", "ink-800"), (r"blue-600", "ink-700"),
]

changed = []
for path in files:
    with open(path, encoding="utf-8") as f:
        text = f.read()
    orig = text
    for a, b in exact_global:
        text = text.replace(a, b)
    # remove shine-sweep overlays inside buttons
    text = re.sub(r'<div className="absolute inset-0 w-1/2[^"]*"[^>]*></div>\s*', "", text)
    # remove artificial loading delays in user components
    if is_user_file(path):
        text = re.sub(r",\s*4000\);", ", 0);", text)
        text = re.sub(r",\s*2000\);", ", 0);", text)
    # line-wise gradient handling
    text = "\n".join(process_line(l) for l in text.split("\n"))
    # purple/pink -> ink/accent tokens (user-facing files only; admin button already solided)
    if is_user_file(path):
        for pat, rep in purple_map:
            text = re.sub(pat, rep, text)
    if text != orig:
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        changed.append(os.path.relpath(path, ROOT))

print("CHANGED FILES:")
for c in changed:
    print(" -", c)
