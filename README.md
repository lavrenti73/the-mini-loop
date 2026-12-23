# Mini loop

Engineer a small app with Claude, for example a simple game. Claude does the typing. You make the decisions, and you can show why the app is right.

## Vibe coding or engineering?

| | Vibe coding | Engineering with the mini loop |
|---|---|---|
| You say | "Write this for me. Thank you, see you later." | "Engineer this with me." |
| Who decides how it works | Claude, without telling you | You, from options with their advantages and costs |
| How you know it works | It looked fine once | Each phase is checked against the one before |
| How you know it is the right app | You do not | You validate it against the requirements you wrote |
| What you have at the end | Code | Code, and the reasons for it |

Both can give you a game. Only the second leaves you in control of it.

## The loop

```mermaid
flowchart LR
  R["1. Requirements"] --> A["2. Architecture"] --> D["3. Design"] --> I["4. Implementation"] --> W["5. User acceptance"]
  A -. verify .-> R
  D -. verify .-> A
  I -. verify .-> D
  W -. validate .-> R
```

| Phase | The question | What you see | Checked against |
|---|---|---|---|
| 1. Requirements | What must it do, and for whom? | A mock-up you can click | You: is this what you want? |
| 2. Architecture | Who and what is in the app, and what does each part do? | One component diagram | Requirements: does a component answer for each one? |
| 3. Design | How exactly does each component behave, and how does it look? | The mock-up, refined | Architecture: is every component worked out? |
| 4. Implementation | Build what was designed | What was built, and the tests | Design: is every component a class in the code? Does each behaviour pass its check? |
| 5. User acceptance | Did I build the right product? | The running app | Requirements: this check is the validation |

**The mini loop** is the whole way, from requirements to user acceptance. Your app is built in small steps, and each step goes round once. Each step ends with an app you can use.

**The nano loops** are inside each phase. You look, try, change your mind and look again, as often as you want. Changing a mock-up takes a minute. Changing a finished app takes longer. When you are happy with the phase, you sign it off.

**Play before you build.** If your app is a game, you play its rules in phase 1, with paper, cards or an ugly test page. A mock-up shows how a game looks, not whether it is fun.

**You can go back.** You can return to any earlier phase. Often the architecture shows that a requirement is missing. That is a discovery, not a mistake. You change the requirement, and then check what it touches in the later phases.

**Verification and validation are different.** Each word has one meaning here:

- **Verification: did I build the product right?** The outcome of a step is verified against the input from the previous step. Three components in the design means three classes in the code.
- **Validation: did I build the right product?** The application is validated against the requirements. You do this in user acceptance, by using the app.

A product can pass every verification and fail validation. Your requirements have two parts: your needs, such as "I can win against my little brother", and what the app must do, such as "the ball crosses the screen in one second". The architecture covers the one second, the design describes it, and the code does it. Then you play, and the ball is too fast for both of you. Every step was built right, and the app still does not meet your requirements, because the need is not met. Only a person who uses the app can find that. This is why you write every "not met if" yourself, and why you accept only after you said what you saw for each need.

## Start (about 10 minutes, once)

You need a GitHub account and a Claude plan that includes Projects. You do not need to install anything.

1. **Copy this template.** On this page, click **Use this template**, then **Create a new repository**. Name it after your app, for example `my-game`. Choose **Public** if you want a web address for your app later.
2. **Create a Claude project.** Open [claude.ai/code](https://claude.ai/code), choose **Projects**, then create a new project.
3. **Send the bootstrap command.** Copy this line and paste it as your first message. Replace the link with the link to **your** repository from step 1, not the link to this template:

   ```
   Add https://github.com/YOUR-NAME/my-game to this project, then start the mini loop: read CLAUDE.md in it and follow it.
   ```

   If Claude asks to add the repository, allow it. If it says it has no access, open [your GitHub app installations](https://github.com/settings/installations), choose **Configure** next to Claude, and add your repository there.

Claude answers: **What do you want to build?**

No **Projects** in your menu? Start a normal session at claude.ai/code on your repository, and paste: `Start the mini loop: read CLAUDE.md and follow it.`

## How you steer

Normal sentences work too. These are shortcuts.

| You say | What happens |
|---|---|
| `sign off` | This phase is done. Claude records your decision and your reason, and starts the next phase. |
| `change ...` | One more nano loop: Claude changes what it showed, and shows it again. |
| `why ...` | Claude gives its reasons and the options it did not choose. Nothing changes. |
| `back to ...` | You return to an earlier phase. Example: `back to requirements: we forgot who starts` |
| `break it` | Claude breaks the code on purpose, to show that a check notices. Then it repairs the code. |
| `accept` | After you tried the app and said what you saw for each need: it meets your requirements, and the step is saved. |
| `undo` | The last saved step is taken out. |
| `idea ...` | The idea goes on the list for later. |
| `status` | You see the phase, the steps and what waits for you. |

**Your idea comes first.** Before Claude shows options, it asks what you would do. A rough idea is enough, and "I don't know yet" is a fair answer. Then compare your idea with the options. Claude's recommendation comes last, and you may refuse it.

**A yes is not enough.** At each gate Claude asks one question that you cannot answer with yes, for example "What goes wrong without this box?" Your answer is recorded as your reason. Later you will want to know why you decided something, not only what.

Before you say `sign off`, ask yourself: could I explain this choice to another student? If not, say `why`.

## Practices to try

The mini loop is small on purpose. Professional teams add more. You can try some of it at any time.

| You say | What you get | What it finds that tests do not |
|---|---|---|
| `review` | A code review: at most five findings, and you choose what to fix | Code that works today and is hard to change tomorrow |
| `risks` | The three things most likely to go wrong for a user | Problems nobody wrote a requirement for |
| `norms` | Laws and standards that would apply to a real product | Duties that come from outside, such as privacy |
| `user test` | A short plan to watch another student use your app | What is clear to you and not to others |

## What is in this repository

| File | What it is |
|---|---|
| `index.html` | Your app. Download it and double-click it: it runs in the browser. |
| `docs/plan.md` | The phase you are in, the steps, and ideas for later |
| `docs/requirements.md` | Phase 1: the requirements. First your needs, then what the app must do to meet them |
| `docs/mockup.html` | Phases 1 and 3: the mock-up. Claude creates it after your first answers |
| `docs/architecture.md` | Phase 2: the component diagram |
| `docs/design.md` | Phase 3: the behaviour of each component, the screen and the numbers |
| `docs/evidence.md` | The verification of each phase, and the validation of the app |
| `docs/decisions.md` | Every decision, who made it, and your reason |
| `tests/` | The checks. Each one names the behaviour it checks |
| `CLAUDE.md` | The rules Claude follows. You can read them, and you can change them |

## What it can build

Apps that run in one browser page: games, quizzes, calculators, timers, drawing tools. It has no server, so there are no user accounts, no online multiplayer and no shared scores.

## Put your app on the web (optional)

Your repository must be public on a free GitHub plan. In the repository, open **Settings**, then **Pages**. Under **Source**, choose **Deploy from a branch**. Choose the branch `main` and the folder `/ (root)`, then **Save**. After a few minutes the page shows your address. Anyone with the address can open the app.
