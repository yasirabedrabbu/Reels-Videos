from pathlib import Path

import images as I
import shots as S

HERE = Path(__file__).resolve().parent


def main():
    out = ["# Flow prompts\n",
           "Prothome 4ta character sheet (16:9) banan. Tarpor protita shot e shei character er sheet reference dien.\n",
           "## Character sheets\n"]
    for who, look in S.CHARS.items():
        prompt = (f"{S.STYLE}. Character reference sheet on a plain light grey background: {look}. Show front view, "
                  "side view and three-quarter view full body, plus three face close-ups (neutral, sad, surprised). "
                  "Exactly the same outfit and face in every view.")
        out.append(f"### {who}  (file name: {who}, 16:9)\n```\n{prompt}\n```\n")
    count = 0
    for aspect, tag in (("9:16", "v"), ("16:9", "h")):
        out.append(f"## Shots {aspect} (file name suffix _{tag})\n")
        for part in sorted(S.SHOTS):
            out.append(f"### Part {part}\n")
            for n, sh in enumerate(S.SHOTS[part], 1):
                refs = ", ".join(sh["who"]) or "kono reference lagbe na"
                out.append(f"**p{part}s{n}_{tag}**  | reference: {refs}\n```\n{I.shot_prompt(sh, aspect)}\n```\n")
                count += 1
    (HERE / "prompts.md").write_text("\n".join(out), encoding="utf-8")
    print(f"prompts.md toiri hoyeche, {count} ta shot prompt")


if __name__ == "__main__":
    main()