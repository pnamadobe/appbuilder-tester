# Installing an AEM App Builder Extension from a GitHub Repo URL

**A super-simple guide for non-technical users.**

You do the clicking; **your coding harness (Claude, GitHub Copilot, etc.) does the typing.** Almost everything below is a sentence you say to the harness, plus a few clicks in two web pages. No terminal commands required — the one-time machine setup in the pre-reqs is the only exception, and even that the harness can do for you.

**You'll end up with:** an App Builder extension deployed and visible in AEM Assets View.

**Time estimate:** 30–45 minutes, most of it waiting on browser logins.

---

## Pre-requisites (check these first)

**a. You are provisioned with an AEM environment that has App Builder.**
How to check: go to **https://developer.adobe.com/console** — you should see a button that says **"Create project from template"**.

**b. You have Assets View UI Extensibility enabled.**
AEM Assets Ultimate orgs include this already. If your org does not have it enabled yet, contact your Adobe administrator or Adobe support to enable the org-level AEM Assets View UI Extensibility feature toggle for your IMS Org and AEM environment.

**c. You have the `aio` command line installed.**
Easiest path: just tell your harness *"install node and the Adobe aio CLI for me."* If you'd rather do it yourself:

- **Mac:** if you don't have Node installed: `brew install node` — then `npm install -g @adobe/aio-cli`
- **Windows:** if you don't have Node installed: `winget install OpenJS.NodeJS.LTS` — then `npm install -g @adobe/aio-cli`

**d. You have a coding harness like Claude or GitHub Copilot set up.**
This whole guide is written to be driven through it.

**e. You have the GitHub repo URL of the extension** you want to install — for example, this test repo: `https://github.com/pnamadobe/appbuilder-tester`

---

## Step 1 — Give the project a home

Tell your harness:

> "Create a folder called **Sandbox** in my home directory. We'll work there."

> ⚠️ **Stay out of Desktop, Documents, and OneDrive/SharePoint folders.** Coding assistants can hit macOS file-access restrictions ("you can't read that folder") or hang searching for folders when a project lives in a protected or cloud-synced location. An ordinary local folder under your home directory works reliably.

---

## Step 2 — Clone the extension's repo

Paste the repo URL to your harness and say:

> "Clone this repo into my Sandbox folder: **<repo URL>**"

The harness runs the clone for you. When it's done, confirm in Finder/Explorer that you see a folder full of code — for this repo, `appbuilder-tester`, containing `app.config.yaml`, `package.json`, and a `src/` folder.

---

## Step 3 — Create an App Builder project in Developer Console

The repo gives you the code; Developer Console gives it a place to deploy. Every install needs its own project. All of this is clicks in the browser:

1. Go to **https://developer.adobe.com** and click **Console** (top right). Sign in with your Adobe ID.
2. Click **Create project** → choose **"Create project from template"** (not an empty project).
3. Pick the **App Builder** template.
4. Give it a name, e.g. `Test Extension` or `Test App Builder Assets`.
   - ⚠️ **No dashes allowed** in the project name — remove them before saving.
5. Save the project.

---

## Step 4 — Download the two workspace files

Each workspace hands you a JSON file that tells the harness *where* to deploy:

1. Open your new project in the Console.
2. Click the big **Stage** workspace box → click **Download all** (top right). One JSON lands in your Downloads.
3. Switch the workspace selector to **Production** → click **Download all** again. Second JSON lands in Downloads.

You should now have **two JSON files** in Downloads.

---

## Step 5 — Put the JSON files into the project folder

Tell your harness:

> "Move the two workspace JSON files from my Downloads folder into the cloned project folder in Sandbox."

(Or drag them there in Finder/Explorer. Mac tip: **Command-click** the folder name in a Finder window's title bar to jump up the directory hierarchy.)

The project folder should now contain the cloned code **plus** both JSON files.

---

## Step 6 — Install what the project needs

Tell your harness:

> "Install everything this project needs, including the Adobe aio CLI if it's missing."

It will install the Adobe CLI (if absent) and the project's dependencies. Give it a couple of minutes to finish.

---

## Step 7 — Sign in to Adobe (the step that trips people up)

Tell your harness:

> "Log me in to Adobe."

It will run the login and **a browser window will pop up**. Sign in and — **critically** — pick the **Enterprise ID / IMS organization that matches your AEM instance**. Signing in successfully is not enough if you land in the wrong org; a mismatch will cause deployment to be rejected.

---

## Step 8 — Deploy to Stage

Tell your harness:

> "Use the Stage JSON to configure the workspace, then deploy the app to Stage."

When it finishes, the extension is deployed to your Stage workspace (for this test repo, registered at the `aem/assets/assetsview/1` extension point).

If it's **rejected with an HTTP 403 error**, jump to the troubleshooting table below — it's almost always the sign-in/org issue from Step 7.

---

## Step 9 — (Optional) Ship it to Production

Stage is for testing. To make the extension available through Adobe Exchange / Production:

1. In Developer Console, open your project's **Production** workspace → **Approval** in the left nav.
2. Fill in the application metadata: application name (e.g. `app tester`), app title, short description, your email, and an icon (≈512 × 512 px).
   - 💡 The repo may already include an app icon you can reuse. Ask your harness: *"Is there an app icon in this repo I can use for the submission?"*
3. Click **Submit**.
4. Go to **https://exchange.adobe.com**, verify you're in the correct org, then **Manage** → find the submitted app → **Review** → type any notes → **Approve**.
5. Back to your harness:

> "Now force-deploy to Production using the Production JSON."

---

## Step 10 — See it in AEM Assets

1. Ask your harness: *"Give me a link to preview the extension I just deployed."* It hands you a link to your AEM environment that includes an `ext=` parameter — that parameter loads **your** extension on top of the environment; the environment itself is unchanged. (If your usual environment looks unavailable, it may be hibernated — use an active dev environment instead.)
2. Open the link and look for the extension in AEM **Assets View**. This test extension demonstrates two extension points:
   - a **button in the top menu bar** (clicking it opens a popup), and
   - a control in the **asset detail sidebar**.

---

## Turning extensions on and off

Once an extension is installed, you can toggle it on and off per environment without redeploying anything:

**experience.adobe.com** → **Experience Manager** → **Extension Manager** → **AEM as a Cloud Service** → *(your program)* → *(your environment)* → *(your new extension)* → **enable / disable**

---

## When something goes wrong

| Symptom | What to do |
|---|---|
| Harness says "you can't read that folder," or hangs searching for folders | The project is in a protected/synced location. Tell it: *"Work in the Sandbox folder in my home directory instead."* Don't change system permissions. |
| Deploy rejected with **HTTP 403** | Sign-in/org issue. Tell the harness: *"Log out and log back in with a fresh login, then retry the deploy"* — and in the browser, pick the **correct Enterprise ID / org** for your AEM instance. |
| Login works but deploys still fail | You're in the wrong org. Repeat the fix above and double-check the org you selected. |
| "command not found" for `aio` | Pre-req (c) wasn't done. Tell the harness: *"Install node and the Adobe aio CLI for me."* |
| Build/deploy errors about missing modules | Tell the harness: *"Run npm install in the project folder."* |
| Project name rejected in Developer Console | Dashes aren't allowed — remove them and save again. |
| AEM environment looks dead or empty | It may be hibernated. Use an active dev environment; the harness's preview link works against any AEM env. |

---

## What's happening under the hood (optional)

You never need to type any of this, but in case you're troubleshooting with IT: the harness is running standard App Builder tooling on your behalf — `git clone`, `npm install`, `aio login`, `aio app use <workspace JSON>`, and `aio app deploy`. That's the whole machine.
