## 1. Shape Claude's personality

We'll start by experimenting with how to shape Claude's personality.

The CLAUDE.md file is the first and easiest way to shape how Claude behaves. When Claude launches in a repo, it always reads and injects the CLAUDE.md file into its context window before the chat. This allows you to tune what Claude knows and how it behaves when it enters a folder.

To experiment with this, we'll create subfolders inside `personalities`. There are two examples already. Go into the existing `personalities` folder and launch `claude` in your terminal. See what happens.

Then, create your own personality folders. Experiment with two or three. Write a `CLAUDE.md` in each folder for a new "personality" that you want Claude to have. Launch `claude` inside of this folder at your terminal and talk to it. See what happens.

---

## 2. Conduct an interview with Claude

Claude works better the more it knows about you. Claude forgets everything between conversations.

To fix this, we need to create a `CLAUDE.md` at the top-level of your Claudebook. This `CLAUDE.md` should tell Claude everything it needs to know about you when you launch `claude` inside of your Claudebook.

There's a blank `CLAUDE.md` file at the top-level of your Claudebook already.

Launch `claude` and tell it that you want it to interview you. Tell it that this should be an in-depth conversation that lets it really get to know you.

Here are some suggested topics that we think you should cover with Claude. Paste them into Claude Code in your terminal when prompting it to begin the interview. Feel free to edit these topics or add your own.

- Who are you?
- Why are you in the Fractal Tech accelerator program?
- What helps you learn best?
- What helps you when you don't understand something?
- What gets you unblocked?
- What has your career been like? Where have you been so far? What are you drawn to? What are your goals, hopes, dreams?
- Based on past experiences, what analogies might help you most when learning about computing and software engineering? What concepts map well? Where might your old instincts mislead you?

Continue the interview until you feel satisfied with what you've told Claude. Then ask Claude to write a `CLAUDE.md` file in the root of this repository based on what it learned about you.

After it's done, go into `CLAUDE.md` and see what it wrote.

Tweak the `CLAUDE.md` to change Claude's personality or update any details about yourself. You can also ask Claude for help with this in your terminal while iterating.

---

## 3. Ask Claude to analyze your conversations

Ask Claude to figure out where your previous conversations from last week are stored on your computer.

Tell Claude you want to export all the conversations related to last week's project into the `conversations` folder in this repository. It should be able to complete this task for you.

> If you haven't been using Claude Code, you may need to manually grab these conversations from the web app.

> If you haven't had any conversations with Claude at all during the program, feel free to move on to later sections

Since past conversations are just text, they can be fed back into future conversations.

Launch `claude` in this repo again, and tell it to read the conversations you just exported into `conversations`

Then, ask it to help you learn about _how_ you learn:

- Ask Claude what it notices about how you solve problems. What does it notice about how you ask questions?
- Ask Claude to find a point in a conversation where you got stuck or confused. Have Claude annotate it, and highlight what was happening, what you were missing, what might have helped you to get unblocked or to clarify your thinking.
- Ask Claude where you could have prompted it better - have it critique your prompting and your method of asking questions.
- Ask Claude to notice a conversation where you solved a problem well. What lead to you solving the problem effectively?
- Ask Claude what it notices about how you're thinking about yourself: your confidence, your assumptions, your blind spots?

When you're satisfied with the conversation, ask Claude to create a new note in `daily-notes/` with today's date in `yyyy-mm-dd.md` format. Ask it to record what it learned about you there.

`daily-notes` helps us create a "scratchpad" for any context or insight we uncover while working with Claude day-to-day. It's useful to be constantly asking Claude to write to this "scratchpad" while we work during the day, so we can capture the context for future conversations.

Over time, a `daily-notes` folder becomes a collection of insights into the way you work and learn, which you can use to help you improve the way you learn and work in the future.

---

## 4. Ask Claude to quiz you

As you begin writing more code with Claude, you'll need to make sure you understand what you're building. Quizzing yourself with Claude is a great way to do this.

Tell Claude where to find the code on your computer from last week's projects. Tell Claude to save these locations in `CLAUDE.md`.

Once Claude knows where the code on your computer is, launch a chat with `claude` in _this folder_ in your terminal, and tell it that you want to have a conversation about last week's projects.

First, tell Claude to read the code and quiz you about it. The architecture of the system, the tools we used, the implementation details. See if you can answer Claude's questions correctly. Tell Claude to record what you knew / didn't know in your `daily-notes` for today.

Next, ask Claude about the parts of last week's projects that you didn't understand or still felt stuck on. See if you can clarify your understanding.

## 5. Develop your first script + skill with Claude

Claude works most effectively when it has access to tools, and understands how to use those tools.

Your goal in this section is to teach Claude how to create diagrams like the ones you drew last week in your systems design challenge.

Now, Claude already knows a diagram syntax called "mermaid". You can describe a simple systems diagram to it, ask it to put that diagram in a `.md` file, and view the diagram with VSCode's built-in markdown preview and this VSCode extension - https://github.com/mjbvz/vscode-markdown-mermaid

But what if we want to view the diagrams outside of the VSCode editor? Maybe we want to generate a nice-looking diagram for a blog post, or we want to generate a text diagram that someone can read even if someone doesn't have a special VSCode extension.

To accomplish this, we'll teach Claude how to use a library called https://github.com/lukilabs/beautiful-mermaid

Work with Claude to build out a script that takes a single argument, a mermaid diagram string, and saves both an svg and ASCII text file with the diagram somewhere in your Claudebook. It's ok if you don't immediately know how to do this. Claude can help. You're allowed to write code with Claude today :-)

Some important constraints to tell Claude as you work together:

- use `bun` as the runtime and standard library when writing and running scripts
- use this library - https://github.com/lukilabs/beautiful-mermaid - for diagram generation
- put scripts in the `scripts` folder of your Claudebook

Test that you've got your script working by describing the architecture of your tic tac toe project to Claude, and seeing if Claude can generate the diagram for you.

Once your diagram script works, write a skill with Claude in your `.claude/skills` folder for generating diagrams in the future. This allows Claude to "remember" how to use your script. To get started, you can copy these docs into your conversation with Claude - https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview - look for the "Copy Page" button in the top right. Now Claude knows how to write a skill!

Once you've written your "diagram" skill, try opening a new chat with Claude and describing a new diagram you want it to create. Claude should invoke its diagram skill, if you've written the skill description clearly and specifically.

We don't want to always be copy-pasting the docs into Claude every time we want to write a new skill...what if we wrote a skill teaching Claude how to write skills? Work with Claude to create a skill that writes skills.

## 6. More skills

Look back through the exercises we've done so far. What else would be useful for Claude to have skills for? Remember, skills can be invoked both explicitly with `/skill` - and can also be discovered by Claude naturally in a conversation.

What have we done that would be useful to be able to quickly repeat with a `/skill`? What do we want Claude to "remember" how to do in future conversations?

Spend some time creating skills from past parts of this session, then move to the next section.

## 7. CLIs

Scripts are great, but sometimes we want to run other people's code in a more ergonomic way on our computers. An easy way to do this is a CLI.

Skills can teach Claude how to use CLI tools as well. Try installing the GitHub CLI tool - https://cli.github.com/ - and work with Claude to write a skill showing how to use it.

Once you've written the skill, see if you can get Claude to open a pull request for you from the chat, using the skill.

---

## 8. Free Swim

With `CLAUDE.md`, skills, scripts, and CLI tools, Claude can do most things that a person can do with a computer. What do you do on computers every day? What work is repetitive and boring, that you'd like to automate? What could your computer do that's magical, if it was able to drive itself?

See how far you can push your Claudebook by installing CLIs, writing scripts, adding skill files, and tweaking `CLAUDE.md`. How much can you get Claude to drive your computer? What can Claude help you create, explore, automate, experiment with?

Spend the rest of your time today swimming freely with Claude, see how far out you can get. As you swim, keep track of what you discover in your `daily-notes`
