"""Draws the README diagrams as SVG pictures (light + dark). Edit the words below, then run:
    python3 docs/diagrams/build.py          (needs Pillow: pip install pillow)
Layout rules (after the MIT-licensed diagram-design skill by Cathryn Lavery): fixed grid, few words per box, big
text, lots of space. The script stops with an error if any text would not fit its box.
"""
from html import escape
from pathlib import Path

from PIL import ImageFont

HERE = Path(__file__).parent
MAC_FONTS = Path("/System/Library/Fonts/Supplemental")  # only used to measure text
SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif"
MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
W, M = 1280, 32

THEMES = {
    "light": {"card": "#ffffff", "line": "#d0d7de", "ink": "#1f2328", "muted": "#59636e", "arrow": "#818b98",
              "you": "#fff3cd", "youline": "#d4a72c", "plan": "#0969da", "make": "#8250df", "ship": "#1a7f37",
              "badge": "#ffffff"},
    "dark": {"card": "#161b22", "line": "#3d444d", "ink": "#f0f6fc", "muted": "#a9b3be", "arrow": "#7d8894",
             "you": "#3a2f0b", "youline": "#d4a72c", "plan": "#58a6ff", "make": "#bc8cff", "ship": "#3fb950",
             "badge": "#0d1117"},
}

# number (None = you do it), title, two short lines, then (label, values) rows
FLOW = [
    ("plan", "Plan", "pick a game worth making", [
        (None, "You ask", ["Ask for ideas, or", "bring a plan"], [("Click", ["Pitches"]), ("Or", ["+ New game"])]),
        (1, "Find ideas", ["Three ideas based", "on today’s hits"], [("Agent", ["Scout"]), ("Makes", ["pitches"])]),
        (None, "You pick", ["Approve one. It gets", "its own folder"], [("Click", ["Approve"])]),
        (2, "Write the plan", ["Every rule, price", "and build step"], [("Agent", ["Designer"]), ("Makes", ["design.md"])]),
    ]),
    ("make", "Build", "one step of the plan at a time", [
        (None, "You start", ["Link the Studio", "window, then start"], [("Click", ["Find windows", "Start building"])]),
        (3, "Split the work", ["Cut the step into", "small jobs"], [("Agent", ["Lead"]), ("Makes", ["job list"])]),
        (4, "Build it", ["Write the code and", "put it in Studio"], [("Agent", ["Builder"]), ("Makes", ["src/ code"])]),
        (5, "Test it", ["Play it, try to cheat,", "say pass or fail"], [("Agent", ["Tester"]), ("Makes", ["screenshots"])]),
    ]),
    ("ship", "Check and launch", "nothing goes public without you", [
        (None, "You review", ["Approve it, or say", "what to change"], [("Click", ["Review"]), ("Then", ["next step"])]),
        (None, "You publish", ["Make it public from", "Roblox Studio"], [("Paste", ["game link"])]),
        (6, "Watch numbers", ["Players, likes and", "what needs fixing"], [("Agent", ["Liveops"]), ("Makes", ["ledger.md"])]),
        (7, "Improve it", ["Plan the next", "fixes and updates"], [("Agent", ["Lead"]), ("Switch", ["Keep improving"])]),
    ]),
]
AGENTS = [
    ("plan", "Lead", ["Your main contact. Splits the", "work and hands out jobs."], "job list"),
    ("plan", "Scout", ["Studies live Roblox hits and", "pitches new games."], "pitches"),
    ("plan", "Designer", ["Writes the full plan, prices", "and build steps."], "design.md"),
    ("make", "Builder", ["Writes the code, screens and", "world in Studio."], "src/"),
    ("make", "Tester", ["Plays on PC and phone size.", "Looks for bugs and cheats."], "review/"),
    ("ship", "Liveops", ["Reads live numbers. Plans", "fixes and store pictures."], "liveops/"),
]
PARTS = [
    ("plan", "Start buttons", [("Start Factory.command", "opens the dashboard"), ("Night Mode.command", "keeps working with the lid closed"),
                               (".claude/skills/", "how to research Roblox games")]),
    ("plan", "Research", [("reports/", "finished research and game plans"), ("research_notes/", "the sources behind each report"),
                          ("ideas/", "rough notes on game ideas")]),
    ("make", "Dashboard, app/", [("public/", "the screens you click"), ("server.mjs", "makes the buttons work"),
                                    ("lib/runner.mjs", "lines up jobs, starts agents")]),
    ("make", "Agent rules, app/agents/", [("agents.json", "what each agent does"), ("_protocol.md", "rules every agent follows"),
                                             ("playbook.md", "Roblox tips that work")]),
    ("make", "New game kit, app/template/", [("rokit.toml", "the exact build tools to use"), ("Vendor/", "saves player progress safely"),
                                                ("selene.toml", "settings for the code checker")]),
    ("ship", "Each game, studio/games/", [("design.md", "the plan agents follow"), ("src/", "the game’s code"),
                                             ("NOTES.md", "lessons learned on this game")]),
]


def width(text, px, kind="sans", bold=False):
    if kind == "mono":
        return len(text) * px * 0.602
    font = ImageFont.truetype(str(MAC_FONTS / ("Arial Bold.ttf" if bold else "Arial.ttf")), 100)
    return font.getlength(text) * px / 100 * 1.08  # other computers use slightly wider fonts


class Svg:
    def __init__(self, h, theme, title, desc):
        self.c = THEMES[theme]
        self.o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" '
                  f'aria-labelledby="t d"><title id="t">{escape(title)}</title><desc id="d">{escape(desc)}</desc>']

    def text(self, x, y, s, px, color="ink", bold=False, kind="sans", anchor="start", fit=None):
        if fit and width(s, px, kind, bold) > fit:
            raise SystemExit(f"text too wide ({width(s, px, kind, bold):.0f} > {fit:.0f}): {s}")
        self.o.append(f'<text x="{x}" y="{y}" font-family="{MONO if kind == "mono" else SANS}" font-size="{px}" '
                      f'font-weight="{700 if bold else 400}" fill="{self.c[color]}" text-anchor="{anchor}">{escape(s)}</text>')

    def box(self, x, y, w, h, fill="card", line="line", r=12, sw=1.5):
        self.o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{self.c[fill]}" '
                      f'stroke="{self.c[line]}" stroke-width="{sw}"/>')

    def arrow(self, pts):
        """Straight or right-angled line through pts with an arrow head on the last segment."""
        (x0, y0), (x1, y1) = pts[-2:]
        dx, dy = (x1 > x0) - (x1 < x0), (y1 > y0) - (y1 < y0)
        body = pts[:-1] + [(x1 - dx * 9, y1 - dy * 9)]
        d = "M" + " L".join(f"{x} {y}" for x, y in body)
        self.o.append(f'<path d="{d}" fill="none" stroke="{self.c["arrow"]}" stroke-width="2.5" stroke-linejoin="round"/>')
        a, b = (x1 - dx * 12 - dy * 7, y1 - dy * 12 - dx * 7), (x1 - dx * 12 + dy * 7, y1 - dy * 12 + dx * 7)
        self.o.append(f'<path d="M{x1} {y1} L{a[0]} {a[1]} L{b[0]} {b[1]} Z" fill="{self.c["arrow"]}"/>')

    def save(self, name):
        (HERE / name).write_text("\n".join(self.o + ["</svg>"]) + "\n")


def flow(theme):
    gap, cw, ch, head, between = 40, 274, 216, 48, 56
    step = head + ch + between
    s = Svg(step * 3 - between + 8, theme, "How a game gets made",
            "Three rows: plan, build, check and launch. Agents do the numbered steps. You ask, pick, start, review and publish.")
    for r, (key, name, sub, cards) in enumerate(FLOW):
        top = r * step
        tx = M + (36 if r else 0)
        s.text(tx, top + 30, name, 26, key, bold=True)
        s.text(tx + width(name, 26, bold=True) + 16, top + 30, sub, 19, "muted")
        y = top + head
        for k, (num, title, lines, rows) in enumerate(cards):
            x = M + k * (cw + gap)
            you = num is None
            s.box(x, y, cw, ch, "you" if you else "card", "youline" if you else "line", sw=2 if you else 1.5)
            tx = x + 20
            if not you:
                s.o.append(f'<circle cx="{x + 35}" cy="{y + 35}" r="16" fill="{s.c[key]}"/>')
                s.text(x + 35, y + 41, str(num), 18, "badge", bold=True, anchor="middle")
                tx = x + 62
            s.text(tx, y + 43, title, 23, bold=True, fit=x + cw - 14 - tx)
            for i, ln in enumerate(lines):
                s.text(x + 20, y + 82 + i * 25, ln, 19, fit=cw - 34)
            ry = y + 148
            s.o.append(f'<line x1="{x + 20}" x2="{x + cw - 20}" y1="{ry - 24}" y2="{ry - 24}" stroke="{s.c["youline" if you else "line"]}"/>')
            for label, vals in rows:
                s.text(x + 20, ry + 4, label, 16, "muted")
                for v in vals:
                    s.text(x + 82, ry + 4, v, 16, kind="mono", fit=cw - 96)
                    ry += 26
                ry += 4
            if k < 3:
                s.arrow([(x + cw + 5, y + ch / 2), (x + cw + gap - 5, y + ch / 2)])
        if r < 2:   # down from the last box, along the gap, into the next row beside its heading
            lx, mid = M + 3 * (cw + gap) + cw / 2, y + ch + between / 2 - 4
            s.arrow([(lx, y + ch + 5), (lx, mid), (M + 16, mid), (M + 16, top + step + head - 5)])
    s.save(f"1-workflow-{theme}.svg")


def job(theme):
    """One job, clockwise: you, dashboard, line, agent, then the work, then the results back to you."""
    gap, cw, ch, low = 40, 274, 168, 210
    y2 = 4 + ch + 64
    s = Svg(y2 + low + 8, theme, "How one job runs",
            "You click a button. The dashboard puts a job in line. One agent picks it up, works in the game folder and "
            "Roblox Studio, and the results come back to you.")
    top = [("you", "You", ["Click a button or", "answer a question"], "in your browser"),
           ("plan", "Dashboard", ["Shows your games,", "jobs and results"], "localhost:4317"),
           ("make", "Job line", ["One build per game,", "two agents at most"], "lib/runner.mjs"),
           ("make", "Agent", ["Claude Code with", "one role and its rules"], "claude -p")]
    for k, (key, title, lines, code) in enumerate(top):
        x, you = M + k * (cw + gap), key == "you"
        s.box(x, 4, cw, ch, "you" if you else "card", "youline" if you else "line", sw=2 if you else 1.5)
        s.text(x + 20, 44, title, 23, "ink" if you else key, bold=True, fit=cw - 34)
        for i, ln in enumerate(lines):
            s.text(x + 20, 80 + i * 25, ln, 19, fit=cw - 34)
        s.text(x + 20, 148, code, 16, "muted", kind="sans" if you else "mono", fit=cw - 34)
        if k < 3:
            s.arrow([(x + cw + 5, 4 + ch / 2), (x + cw + gap - 5, 4 + ch / 2)])
    half, right = 2 * cw + gap, M + 2 * (cw + gap)
    s.box(M, y2, half, low)
    s.text(M + 20, y2 + 40, "Results come back to you", 23, "ship", bold=True, fit=half - 40)
    for i, (n, d) in enumerate([("Review", "screenshots to approve or send back"), ("Home", "questions and to-dos only you can do"),
                                ("Tasks", "new jobs, such as fixing a failed test"), ("Notes", "lessons saved for the next agent")]):
        s.text(M + 20, y2 + 80 + i * 32, n, 18, bold=True)
        s.text(M + 110, y2 + 80 + i * 32, d, 18, "muted", fit=half - 124)
    for k, (title, rows) in enumerate([("Game folder", [("The main copy of", "the code and plan"), "studio/games/"]),
                                       ("Roblox Studio", [("Builds, plays and", "takes screenshots"), "Studio MCP"])]):
        x = right + k * (cw + gap)
        s.box(x, y2, cw, low)
        s.text(x + 20, y2 + 40, title, 23, "make", bold=True, fit=cw - 34)
        for i, ln in enumerate(rows[0]):
            s.text(x + 20, y2 + 80 + i * 25, ln, 19, fit=cw - 34)
        s.text(x + 20, y2 + 176, rows[1], 16, "muted", kind="mono", fit=cw - 34)
    ax, mid = M + 3 * (cw + gap) + cw / 2, 4 + ch + 32
    s.arrow([(ax, 4 + ch + 5), (ax, y2 - 5)])
    s.arrow([(ax, mid), (right + cw / 2, mid), (right + cw / 2, y2 - 5)])
    s.arrow([(right - 5, y2 + low / 2), (M + half + 5, y2 + low / 2)])
    s.arrow([(M + cw / 2, y2 - 5), (M + cw / 2, 4 + ch + 5)])
    s.save(f"2-one-job-{theme}.svg")


def agents(theme):
    gap, cols = 28, 3
    cw, ch = (W - 2 * M - gap * (cols - 1)) // cols, 160
    s = Svg(ch * 2 + gap + 8, theme, "The six agents", "; ".join(f"{n}: {' '.join(d)}" for _, n, d, _ in AGENTS))
    for k, (key, name, lines, makes) in enumerate(AGENTS):
        x, y = M + (k % cols) * (cw + gap), 4 + (k // cols) * (ch + gap)
        s.box(x, y, cw, ch)
        s.text(x + 24, y + 42, name, 23, key, bold=True, fit=cw - 40)
        for i, ln in enumerate(lines):
            s.text(x + 24, y + 76 + i * 25, ln, 19, fit=cw - 40)
        s.text(x + 24, y + 136, "Makes", 16, "muted")
        s.text(x + 86, y + 136, makes, 16, kind="mono", fit=cw - 110)
    s.save(f"3-agents-{theme}.svg")


def parts(theme):
    gap, cols = 28, 3
    cw, ch = (W - 2 * M - gap * (cols - 1)) // cols, 264
    s = Svg(ch * 2 + gap + 8, theme, "What is in this project",
            "; ".join(f"{t}: " + ", ".join(n for n, _ in items) for _, t, items in PARTS))
    for k, (key, title, items) in enumerate(PARTS):
        x, y = M + (k % cols) * (cw + gap), 4 + (k // cols) * (ch + gap)
        s.box(x, y, cw, ch)
        s.text(x + 24, y + 42, title, 23, key, bold=True, fit=cw - 40)
        for i, (n, d) in enumerate(items):
            s.text(x + 24, y + 84 + i * 62, n, 18, bold=True, kind="mono", fit=cw - 40)
            s.text(x + 24, y + 109 + i * 62, d, 18, "muted", fit=cw - 40)
    s.save(f"4-parts-{theme}.svg")


if __name__ == "__main__":
    for t in THEMES:
        for draw in (flow, job, agents, parts):
            draw(t)
    print("wrote", ", ".join(sorted(p.name for p in HERE.glob("*.svg"))))
