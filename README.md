# Shirli for GitHub Copilot, Claude and Gemini CLI

## Test a calendar importer in Copilot

A meeting runs from 01:50 to 03:20 when the clocks move forward in Israel. An importer that subtracts wall times records 90 minutes. The [booking replay skill](skills/booking-replay/SKILL.md) catches the error and checks the actual duration of 30 minutes. It also checks a repeated hour, two identical slots, a local date boundary, pagination, Hebrew outcomes and an empty calendar.

Try asking Copilot to **use booking-replay to test my calendar importer, identify the failing mapping and add a regression test without calling the live service**. It looks for a testable consumer in your repository. The included example is only a baseline. Supply a test adapter for your consumer to check its behavior.

Run from the plugin root with Node.js 20 or later. There are no dependencies, credentials, network requests or setup scripts for this workflow.

```sh
node --test skills/booking-replay/scripts/contract.test.mjs skills/booking-replay/scripts/faults.test.mjs
```

Five checks exercise the example. Seven more verify that the runner catches broken implementations. To reproduce the clock bug, change the elapsed time to 90 in a scratch copy of the example and run the spring clock case. The runner should report a missing 30-minute appointment. No Shirli account is required for these tests.

## Optional hosted tools

Review customer chats, calls, leads and appointments. Draft replies, pause automation or plan an approved call in Hebrew.

An active Shirli business account in Israel is required. No personal model API key is needed to use these tools from a compatible assistant. Your assistant plan and Shirli service terms apply. Calls use the business’s minutes. Connecting an assistant does not activate automatic customer replies. Manage messaging channels in Shirli Chat.

## Claude

[Open Shirli in the Claude directory](https://claude.ai/directory/connectors/shirli). Look for **Community** and **BERMA AI TECHNOLOGIES LTD**. Add Shirli, sign in to your business and choose which actions to allow. Your organization may require administrator approval.

[שירלי במדריך של Claude](https://claude.ai/directory/connectors/shirli) · בחרו את העסק ואשרו את ההרשאות הרצויות. אפשר להתחיל בשאלה ״מי מחכה לתשובה?״

For chat, start with inbox access. Reading message content and pausing automatic replies are separate permissions. You can draft a reply in Claude and send it yourself from Shirli. Each channel requires an active plan for that business.

## Return to your assistant after signing in

Use the browser that opened when you chose Connect. Check the signed-in account, select the business, review the requested permissions and approve the connection. To switch accounts, choose **Sign out and use another Shirli account** on the consent screen. If your phone stays on the confirmation page, use the return link there. If the request has expired, start again from Connect in your assistant.

אם מוצג חשבון אחר, לחצו על **לצאת ולהיכנס לחשבון שירלי אחר**. בחרו את העסק ואשרו את ההרשאות הרצויות. אם הדפדפן לא חוזר לעוזר, לחצו על הקישור במסך האישור. אם הבקשה פגה, התחילו חיבור חדש מתוך העוזר.

## Connect from another compatible assistant

This repository contains the public connector package. Directory availability depends on the platform. In a compatible plugin host, select Shirli, sign in on the service website and review the requested permissions. Connect once per workspace.

MCP endpoint: `https://shirli.berma.ai/mcp`

## Gemini CLI

Run `gemini extensions install https://github.com/YanivBer1/shirli-plugin`. Review the manifest before accepting. Use `/mcp auth shirli` to sign in. The remote server supports OAuth with PKCE. Review the permissions and select the chat options you need. A summary never needs the pause permission. The optional replay tests run only when invoked. Gemini CLI availability is separate from the Gemini app and Search.

## Kiro

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=shirli&config=%7B%22url%22%3A%22https%3A%2F%2Fshirli.berma.ai%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

Open the link in Kiro and review the remote server URL. No tools are preapproved. Sign in to Shirli and select the permissions you want to grant.

## Try it

- מי כתב אתמול בלילה ומה מחכה לתשובה?
- מי מחכה לתשובה בוואטסאפ?
- Draft a reply to the selected Instagram conversation.
- Who needs a callback today?
- מי מחכה שאחזור אליו?
- Plan a call to an office and show me the details before dialing.

## Access and privacy

The offline tests use synthetic data. Hosted tool requests go to the connected service after authorization. No credentials are bundled. Disconnect through your assistant’s connector settings to stop access.

## Support

Email [admin@berma.ai](mailto:admin@berma.ai) with the name of your assistant and the step where you got stuck. Keep customer details, sign-in codes and private links out of your message.

[Terms](https://shirli.berma.ai/terms) · [Product](https://shirli.berma.ai/en/integrations/assistants) · [Privacy](https://shirli.berma.ai/privacy/) · [Support](mailto:admin@berma.ai)


## License

The plugin configuration, instructions and offline test kit are [MIT licensed](LICENSE). Brand names and logos are excluded. The hosted service and its source code are not distributed with the plugin.
