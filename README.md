<p align="center">
  <a href="README.md"><img src="assets/lang-en-on.png" height="40" alt="English"></a>
  <a href="README.it.md"><img src="assets/lang-it-off.png" height="40" alt="Italiano"></a>
</p>

![Promptgear reads each prompt and moves the lever to Haiku, Sonnet, Opus or Fable](assets/hero.webp)

# Promptgear

**Save tokens without thinking about it.** Promptgear is an automatic gearbox for Claude: you write, it reads the request and moves the Claude desktop app to the right model **and** the right effort, before the answer starts.

## The problem

Most people pick one model and one effort, then leave them there. So "what time is it in Tokyo?" runs on the same big engine as a full redesign. You pay for power the job never needed, and your plan limits run out sooner.

Lowering it by hand works, until you forget to raise it again and the hard job comes out badly.

## The idea

No fixed model, no fixed effort. Every message gets its own, chosen automatically: small jobs go small, hard jobs go big, then it shifts back down.

![Haiku: quick questions. Sonnet: copy, deploys, clear bugs. Opus: architecture, design, video. Fable: deep research and whole products](assets/gears.png)

The same answer of 1,000 tokens, at API list prices:

| Model | Output cost |
|---|---|
| Haiku 5.5 | $0.0005 ($0.0025 in prompts over 100k tokens) |
| Sonnet 5.5 | $0.01 |
| Opus 5.5 | $0.02 |
| Fable 5.2 | $0.04 |

A lower effort also means shorter thinking and fewer tool calls, so fewer tokens. Switching model is not free in a long chat: see [Does it save tokens?](#does-it-save-tokens) for when it pays off and when it does not.

## Install

```bash
claude plugin marketplace add Piraz96/promptgear
claude plugin install promptgear@promptgear
```

Open a new chat in the **Code** tab of the Claude desktop app. That's it.

No terminal? Paste this to Claude in the Code tab: *"Install the plugin promptgear from the GitHub marketplace Piraz96/promptgear"*.

## Model and effort are separate

A push is simple but must be checked, so it gets Sonnet with some care. A one-word fix stays small even after hours of hard work.

## It reads the conversation, not just the message

"Ok, go" means nothing alone. Promptgear looks at your last three messages and at the end of Claude's last answer, so a two-word go-ahead for a big rebuild gets a big engine.

- **"Thanks"** moves nothing.
- **"Try again"** means the last attempt failed, so effort goes up.
- **A message typed while Claude works** can shift up, never down, so it cannot weaken work under way.
- **What you write wins.** "Use Opus", "effort high", or `ultracode` at the end of the prompt.

## It really switches

![A chart of one chat: Haiku, Sonnet, Sonnet, Fable, then back to Haiku](assets/run.png)

This is a test chat on the real Claude Code engine, with a stand-in for the app's menu. Each dot is the model that the engine reported for that answer.

One detail matters here: a change in the menu reaches the engine *after* the first request has left. The turn starts on the old model, then your whole chat is cached a second time on the new one. Promptgear puts its choice on the requests too, until the engine catches up.

## Does it save tokens?

Usually, and it tells you. `/promptgear` shows every choice it made, the estimated cost against staying on Opus, the tokens written per prompt, and your plan limits day by day.

The honest part: each model has its own cache, so the first switch to a model in a long chat rewrites the context. At API list prices, for a chat of 300,000 tokens:

| First switch to | Rewriting the chat | Each later request reads it for |
|---|---|---|
| Haiku 5.5 | $0.30 | $0.015 |
| Sonnet 5.5 | $1.20 | $0.03 |
| Opus 5.5 | $2.40 | $0.06 |
| Fable 5.2 | $4.80 | $0.06 |

Going back to a model within the hour rewrites only what is new. So Promptgear pays off most in short and medium chats, and on real work in long ones. A single trivial question inside a huge Opus chat can cost more on Haiku. The `/promptgear` estimate counts these rewrites against itself.

Reading a prompt takes about one second and about one cent at API prices. On a subscription it counts toward your plan.

## How good is the reading?

On 60 real prompts with their conversation, compared with Opus 5.5 at high effort doing the same job, the reader picked the same model 48 times and a weaker one 3 times. Prompts were mostly Italian, from one person's daily work. Other people's numbers will differ.

## Commands

| | |
|---|---|
| `/promptgear` | what it chose and what it saved |
| `/promptgear off` and `on` | everywhere |
| `/promptgear pause` | this chat only, `on` resumes |

## Good to know

- It works in the **Code tab of the Claude desktop app**. In the terminal and in the plain Chat tab it stays silent.
- It changes model and effort **without asking**. That is the point.
- It sends your prompt and a short piece of the conversation to Claude Sonnet, on your own account, to rate it. Nothing goes anywhere else.
- A local log, `~/.claude/mods-logs/promptgear.log`, keeps the choices with a description of at most eight words.
- Tune it in [`hooks/register.ts`](hooks/register.ts): the `TIERS` table and the text in `ask`. Run the tests with `claude plugin test .`
- Remove it with `claude plugin uninstall promptgear@promptgear`.

## Author and license

Created by **Andrea Pirazzini**, [andreapirazzini.it](https://andreapirazzini.it).

[Apache License 2.0](LICENSE): use it, change it, share it. Every copy must keep the copyright and the [NOTICE](NOTICE) with the author's name, and must say what was changed. Nobody may pass it off as their own.

Each release is signed by GitHub's build attestation, so anyone can check that a file comes from this repository:

```bash
gh attestation verify promptgear.zip --repo Piraz96/promptgear
```

Promptgear is an independent project, not made or endorsed by Anthropic. Claude, Haiku, Sonnet, Opus and Fable are names of Anthropic products.
