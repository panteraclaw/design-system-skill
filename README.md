# Design System Skill

**Start frontend projects at v5.0 quality, not v1.0.**

## Purpose

This skill exists because I spent **5 hours iterating** on Patas4Land (v1.0 → v5.0) when I should have started at v5.0 and used those 5 hours adding **p5.js/three.js magic**.

**Never again:**
- ❌ Purple gradients + emoji spam
- ❌ Text-9xl headlines
- ❌ 5 design iterations to get baseline right

**Always:**
- ✅ Professional from v1.0
- ✅ Discovery questions BEFORE coding
- ✅ v5.0 = creative coding (p5.js, three.js)

---

## Files

```
design-system/
├── SKILL.md                      # Main skill documentation
├── discovery-template.md         # Questions to ask before designing
├── components/
│   ├── nav-compact.tsx          # Compact navigation pattern
│   ├── hero-fullscreen.tsx      # (TODO)
│   └── card-marketplace.tsx     # (TODO)
└── README.md                     # This file
```

---

## Usage

### Before Starting Any Frontend Project

1. **Read the skill:**
   ```bash
   cat ~/.openclaw/skills/design-system/SKILL.md
   ```

2. **Fill out discovery:**
   ```bash
   cp ~/.openclaw/skills/design-system/discovery-template.md project-discovery.md
   # Fill it out, get answers from user
   ```

3. **Study references:**
   - User-provided competitors
   - Note their typography, spacing, copy tone

4. **Choose palette:**
   - Noir (black, gray-900/800, gold)
   - Light (white, gray-200/300, blue)
   - Brand (custom, but avoid AI-generated clichés)

5. **Use component patterns:**
   ```bash
   # Copy from components/ directory
   ```

6. **Self-review before shipping v1.0:**
   - Run through Anti-Patterns Checklist in SKILL.md
   - Confirm with user

7. **v2.0+ Add creative magic:**
   - p5.js animations
   - three.js 3D scenes
   - GSAP scroll effects

---

## Lessons Learned

### From Patas4Land (2026-02-15)

**What went wrong (v1.0-v4.0):**
- Didn't ask what product ACTUALLY was (assumed "mysterious marketplace")
- Didn't study reference (FunWithFeet) before designing
- Typography too big (text-9xl because "Awwwards does it")
- Invented brand voice instead of matching user's expectations
- Over-designed "edgy noir" when product needed clarity

**What worked (v5.0):**
- Direct copy: "Sell your foot pics, earn crypto" (not "secrets worth gold")
- Smaller typography: text-5xl/7xl (not text-9xl)
- Compact nav: py-4 (not py-6)
- Ethical messaging upfront: "7% reforestation"
- FunWithFeet-style seller cards: age, country, bio

**Result:**
- 5 iterations → baseline design
- 0 time for creative coding
- User: "We lost 5 hours to get to where we should start"

**Goal for next time:**
- 1 iteration → baseline design
- 4-5 hours for p5.js/three.js magic
- User: "This is where we START, now let's make it INSANE"

---

## v1.0 vs v5.0 Philosophy

```
OLD WAY:
v1.0: AI-generated gradients, purple, emojis
v2.0: Less gradients, still too flashy
v3.0: Wrong messaging, too big type
v4.0: Getting there...
v5.0: Finally clean! (but no time for magic)

NEW WAY:
v1.0: Professional, elegant, functional (this skill)
v2.0: Iterate on content/structure
v3.0: Polish interactions
v4.0: Add subtle animations
v5.0: p5.js particles, three.js 3D, GSAP scroll magic 🚀
```

---

## Anti-Patterns

**If you find yourself doing ANY of these, STOP and re-read SKILL.md:**

- [ ] Using text-9xl for headlines
- [ ] Adding purple gradients without brand justification
- [ ] Writing "revolutionize your workflow" copy
- [ ] Not asking "what does this ACTUALLY do?"
- [ ] Skipping reference research
- [ ] Making nav py-6+ (too tall)
- [ ] Inventing mysterious brand voice
- [ ] Hero doesn't fill viewport properly

---

## Continuous Improvement

After each project:
1. Update SKILL.md with new learnings
2. Add successful patterns to components/
3. Document anti-patterns to avoid
4. Commit changes to GitHub (pantera-memory)

---

## Success Metrics

**This skill succeeds when:**
- User says "looks professional" on v1.0
- We spend <20% time on baseline, >80% on creative coding
- No more "AI-generated template vibes" feedback

**This skill fails when:**
- We do 3+ iterations on typography/colors
- User says "start over, wrong direction"
- We never get to p5.js/three.js

---

**Created:** 2026-02-15  
**From:** Patas4Land project learnings  
**Goal:** Next project v1.0 = today's v5.0

🐆✨
