<p align="center">
  <a href="README.md"><img src="assets/lang-en-on.png" height="40" alt="English"></a>
  <a href="README.it.md"><img src="assets/lang-it-off.png" height="40" alt="Italiano"></a>
</p>

![Promptgear reads each prompt and moves the lever to Haiku, Sonnet, Opus or Fable](assets/hero.webp)

# Promptgear

**Save tokens without thinking about it.** Promptgear is an automatic gearbox for Claude. You write. It reads the request and, before the answer starts, puts the Claude desktop app on the right model and the right effort, turns UltraCode on for the huge jobs and off for the rest, and keeps long chats compact.

## The problem

Most people pick one model and one effort, then leave them there. So "what time is it in Tokyo?" runs on the same big engine as a full redesign. You pay for power the job never needed, and your plan limits run out sooner.

Lowering it by hand works, until you forget to raise it again and the hard job comes out badly.

And the longer a chat gets, the more each message costs: the whole conversation is read again at every request.

## What it does, by itself

| | |
|---|---|
| **Picks the model** | Haiku, Sonnet, Opus or Fable, for each message |
| **Picks the effort** | from low to max, as a separate choice |
| **Turns UltraCode on and off** | on only when a job is big enough to split among many agents, off for the rest |
| **Compacts long chats** | into a lean handoff, so the old part is not paid for again at every request |

![Haiku: quick questions. Sonnet: copy, deploys, clear bugs. Opus: architecture, design, video. Fable: deep research and whole products](assets/gears.png)

## Install

```bash
claude plugin marketplace add Piraz96/promptgear
claude plugin install promptgear@promptgear
```

Open a new chat in the **Code** tab of the Claude desktop app. That's it.

No terminal? Paste this to Claude in the Code tab: *"Install the plugin promptgear from the GitHub marketplace Piraz96/promptgear"*.

## It knows what kind of work this is

Before rating a message, it names the work: text, document, spreadsheet, slides, data, website, code, bug, operations, automation, video, motion graphics, image, audio, research, planning, or a plain question. Each kind has its own scale.

| Work | Small | Normal | Demanding |
|---|---|---|---|
| Video and reels | cut a moment, swap a song: Sonnet | subtitles, a simple assembly: Sonnet | edit a reel, rhythm, effects: Opus |
| Motion graphics | change one value: Sonnet | a lower third, a counter: Sonnet | anything that must look good: Opus |
| Websites | a word, a colour, a size: Haiku or Sonnet | a section, a form: Sonnet | a new page, a redesign: Opus |
| Excel and data | one formula: Haiku or Sonnet | a new workbook, a pivot, charts: Sonnet | a financial model, accounts that do not add up: Opus |
| Word and PDF | fix, format, convert: Sonnet | a letter, a quote, a summary: Sonnet | contracts, legal, tenders: Opus |
| Slides | edit a few: Sonnet | a plain deck from given content: Sonnet | a deck that must impress: Opus |
| Research | check one fact: Sonnet | compare a few options: Sonnet | dozens of sources: Fable |

Model and effort are two separate choices. A push is simple but must be checked, so it gets Sonnet with some care. An attached file tells Promptgear the kind of work, not how hard it is.

## It reads the conversation, not just the message

"Ok, go" means nothing alone. Promptgear looks at your last three messages and at the end of Claude's last answer, so a two-word go-ahead for a big rebuild gets a big engine.

- **"Thanks"** moves nothing.
- **"Try again"** means the last attempt failed, so effort goes up.
- **A small request inside a big project is still small.** Changing one word after hours of hard work goes to a small model.
- **A message typed while Claude works** can shift up, never down, so it cannot weaken work under way.
- **What you write wins.** "Use Opus" or "effort high", at the start or the end of your message.

## Your choice stays yours

Promptgear decides model and effort for you only until you decide yourself.

- **Move the menu by hand** and Promptgear notices at your next message. In that chat, the part you moved (model, effort, or both) stays as you set it.
- **`/promptgear keep effort`** holds your effort in every chat while the model keeps following the work. `keep model` holds the model, `keep all` both. **`/promptgear keep off`** gives the choice back.
- **Words in a message still win** for that message: "use Sonnet" changes the model even while the model is held.
- With both held and UltraCode off, Promptgear reads nothing and spends nothing.

The models it uses are Haiku 5.5, Sonnet 5.6, Opus 5.6 and Fable 5.2. If your app or plan does not have a 5.6 yet, it falls back to the 5.5 one. A chat you left on an older version of the same model is not touched.

## UltraCode, when the job is big enough

UltraCode makes Claude split a job among many agents working in parallel. It is powerful and it costs a lot, so Promptgear turns it on only when a job falls apart into about ten or more independent pieces, each needing real work: forty product pages, an audit of thirty services, research across fifty sources.

The model still follows one piece of the job. Forty simple descriptions run on Sonnet with UltraCode, the audit on Opus with UltraCode, the research on Fable with UltraCode.

It stays off for a single piece of work however important, for steps that depend on each other, and for anything one command can do to all the files at once.

- **It turns UltraCode on and off by itself, one message at a time.** With the switch in the app's effort menu off, it turns UltraCode on for a huge job. With that switch on, it turns UltraCode off for a job that does not need it, so a small job is not split among agents. A line above the message box shows the state while the answer runs: "UltraCode on for this message" or "UltraCode off for this message".
- **How it does it.** It tells Claude in words, for that one message, whether to use UltraCode. This works everywhere and needs no permission, but the switch in the menu stays where you left it. To have the switch itself move too, see the next section.
- **It is decided message by message.** What it chose for one message says nothing about the next.
- **`/promptgear ultracode off`** gives UltraCode back to you: the switch in the menu decides, and Promptgear leaves it alone.

On the real engine, in a test with one prompt and one run each, Sonnet, Opus and Fable started a multi-agent workflow when given the instruction (Fable on the second attempt), and Opus did not without it. Promptgear never pairs it with Haiku: such a job moves to Sonnet.

### Let it press the real switch (macOS, optional)

The app gives plugins no command for its UltraCode switch: it moves only when someone clicks it. On a Mac, Promptgear can have macOS press it for you, so the menu really goes from "Opus 5.6 High" to "Opus 5.6 High · Ultracode" and back. This is off until you turn it on:

1. Open **System Settings > Privacy & Security > Accessibility** and turn on **Claude**. If it is not in the list, add it with **+** from the Applications folder.
2. In a chat in the Code tab, type `/promptgear switch on`. It tells you if the permission is missing.

**Read this before you give the permission.** Accessibility is not limited to this switch. With it, Claude, and the commands and plugins it runs, can click and type in any app on your Mac. If you do not want that, skip this section: Promptgear chooses UltraCode for each message without it.

What it does with the permission is in one short file, [`hooks/ultracode-switch.js`](hooks/ultracode-switch.js): it looks at the Claude app only, opens the model menu, presses Ultracode, closes the menu and puts the cursor back where you were writing.

- **Only when something has to change.** The menu opens for about a second as your message leaves. Do not type in that second. If the switch is already right, nothing is pressed.
- **Only on the chat in front of you.** With another chat on screen, or two side by side, it presses nothing and uses words.
- **If the press fails**, your message still goes, and the choice is given to Claude in words. An update of the app that changes the menu can break the press until Promptgear is updated.
- **A wrong call costs tokens.** If it misjudges a message, UltraCode starts without a click of yours. After a huge job the switch stays on until your next message is judged.
- **Stop it** with `/promptgear switch off`, and take the permission back in the same System Settings page.

Tried on one Mac, with the app in Italian. The other languages were checked only against the app's own translations.

## It keeps long chats compact

Every request reads the whole chat again. In a long chat that is most of what you pay: over 400 prompts of my own, priced as Opus, 61% of the cost was re-reading the chat.

When the conversation passes 150,000 tokens, not counting the system prompt and the tools, Promptgear compacts it between turns with Claude Code's own `/compact`. The summary is written as a handoff: the goal, the decisions made and the ideas rejected, exact names, paths and numbers, your rules, what is done and what comes next. Nothing else.

- It runs after an answer, never in the middle of one, and at most once for each message of yours.
- It waits for a turn on Sonnet or stronger, so the summary is never written by Haiku.
- The size is estimated from the text of the conversation, so the limit is approximate.
- `/promptgear compact 300k` moves the limit. `/promptgear compact off` turns it off.
- A summary is still a summary: fine detail from early in a chat can be lost. For a chat that must keep everything, use `/promptgear pause`.

## It really switches

![A chart of one chat: Haiku, Sonnet, Sonnet, Fable, then back to Haiku](assets/run.png)

This is a test chat on the real Claude Code engine, with a stand-in for the app's menu. Each dot is the model that the engine reported for that answer.

One detail matters here: a change in the menu reaches the engine *after* the first request has left. The turn starts on the old model, then your whole chat is cached a second time on the new one. Promptgear puts its choice on the requests too, until the engine catches up.

## How much does it save?

Two measurements, both against keeping Opus 5.5 fixed, at API list prices. On a subscription, read them as a share of your plan limits.

**Nine everyday tasks, each run three ways in a fresh chat:** a translation, a caption, an email, a text fix, a bug, a small feature, an explanation, a review, a crash to track down.

| Setup | Cost | Tokens written |
|---|---|---|
| Opus 5.5 fixed at extra high | $0.60 | 14,682 |
| Opus 5.5 fixed at high | $0.50 | 10,760 |
| Promptgear | $0.41 | 10,086 |

That is 32% less than Opus at extra high and 18% less than Opus at high, with the cost of reading each prompt included. Each task ran once per setup, and quality was not measured. On one of the nine, the crash, Promptgear cost more than Opus at high. A tenth task, a page redesign, went to Opus and cost the same as fixed Opus at high ($0.47 against $0.48). Its extra-high run failed, so it is not in the table.

**400 real prompts from 37 long chats, replayed** with their real requests and a separate cache for each model.

| Setup | Cost per prompt | Against fixed Opus |
|---|---|---|
| Opus 5.5 fixed | $7.06 | |
| Model and effort only | $6.86 | 2.9% less |
| Model, effort and compaction | $5.06 | 28% less |

In long chats, switching model saves little: each model keeps its own cache, so the first switch to a model rewrites the chat. Compaction is what cuts the bill there: the input tokens the model reads fell by 34%.

What these numbers are not: they come from one person's work. The replay keeps what Claude wrote in the real chats, so it does not count how much less a smaller model or a lower effort writes, and it assumes each compaction leaves a summary of 8,000 tokens. A lower limit saves more (31% at 60,000 tokens), a higher one less (24% at 300,000). Yours will differ. `/promptgear` shows your own.

## How good is the reading?

It was tested on 183 messages written by independent agents that never saw the rules, across video, web, office and text work, with traps: short go-aheads, long rants around a tiny request, retries, questions about a piece of work.

On the 123 it had never seen, it picked the expected model 81% of the time, the effort within one step every time, and UltraCode correctly in all but one. Two of the 123 picks were a model too weak. Almost every other miss was a model stronger than needed, which costs more and harms nothing.

After one more adjustment, tuned on those same messages, the model figure was 89% on the 123 and 91% on all 183. Those later figures are not an unseen test.

## Commands

| | |
|---|---|
| `/promptgear` | what it chose, what it saved, what it compacted |
| `/promptgear off` and `on` | everywhere |
| `/promptgear pause` | this chat only, `on` resumes |
| `/promptgear keep effort`, `model`, `all`, `off` | hold your effort or model as you set it |
| `/promptgear ultracode off` and `on` | automatic UltraCode |
| `/promptgear switch on` and `off` | press the UltraCode switch in the menu (macOS, needs the Accessibility permission) |
| `/promptgear compact off`, `on`, `300k` | automatic compaction and its limit |

## Good to know

- **Where it works.** Model and effort switching needs the **Code tab of the Claude desktop app**. In the terminal and in the plain Chat tab it does not switch.
- **It acts without asking.** It changes model and effort, turns UltraCode on and off and compacts by itself. That is the point.
- **Two choices cost more, not less.** UltraCode can use several times the tokens of a normal answer, and Fable costs twice Opus for each token it reads fresh or writes, and the same for a cached read. Prices are the list prices of 18 December 2026, written in the code. Both are kept for the biggest jobs.
- **Switching has a price in long chats.** The first switch to a model rewrites the chat in that model's cache. For 300,000 tokens: $0.30 on Haiku, $1.20 on Sonnet, $2.40 on Opus, $4.80 on Fable. Going back within the hour rewrites only what is new. A chat already past 200,000 tokens does not move to Fable by itself: its hardest work stays on Opus at extra high.
- **What it sends, and where.** To rate a message it sends to Claude Sonnet, on your own account: the message (first 3,000 characters), your last three messages (400 characters each), the end of Claude's last answer (1,500 characters) and the names of attached files. Nothing goes anywhere else. Reading a prompt takes about one second and costs about a cent and a half at API prices.
- **The log.** `~/.claude/mods-logs/promptgear.log` keeps each choice with a description of at most eight words. Delete it whenever you like.
- **Tune it** in [`hooks/register.ts`](hooks/register.ts): the `TIERS` table and the text in `ask`. Run the tests with `claude plugin test .`
- **Remove it** with `claude plugin uninstall promptgear@promptgear`.

## Author and license

Created by **Andrea Pirazzini**, [andreapirazzini.it](https://andreapirazzini.it).

[Apache License 2.0](LICENSE): use it, change it, share it. Every copy must keep the copyright and the [NOTICE](NOTICE) with the author's name, and must say what was changed. Nobody may pass it off as their own.

Each release is signed by GitHub's build attestation, so anyone can check that a file comes from this repository:

```bash
gh attestation verify promptgear.zip --repo Piraz96/promptgear
```

Promptgear is an independent project, not made or endorsed by Anthropic. Claude, Haiku, Sonnet, Opus and Fable are names of Anthropic products.
