# Telegram File Gatekeeper Bot (Gatekeeper Branch)

A Telegram bot built with **Node.js**, `node-telegram-bot-api v2` and `teleproto`, designed to share files through automatically generated links.

This branch (`gatekeeper`) introduces a powerful **Gatekeeper** system that turns your file links into a followers growth engine. Before users can access a file, they must satisfy every requirement defined in `src/requirements.json`, such as joining a specific group or channel or reacting to a specific message.

---

## Gatekeeper (Star Feature)

The **Gatekeeper** is the heart of this branch. It acts as a mandatory checkpoint for every user requesting a file:

- **Configurable Requirements**: Users must satisfy every requirement defined in `src/requirements.json` before they can download anything. A requirement can ask the user to join a Telegram group or channel, or to react to a specific message.
- **Membership Checks**: The bot verifies whether the user has joined each required group or channel using the Telegram Bot API.
- **Reaction Checks**: When a requirement points to a specific message, the bot checks whether the user has reacted to it using a Telegram userbot powered by `teleproto`.
- **One-Click Verification**: If a user does not satisfy a requirement, the bot instantly prompts them with the corresponding join/reaction buttons and a **"Check"** button to verify their progress again.
- **Seamless Experience**: Once all requirements are satisfied, the bot automatically delivers the file without further hassle.

> **This turns your file-sharing bot into a powerful audience-building funnel.**

Note: If you do not need the Gatekeeper functionality (forcing users to join a group/channel or react to a message), you can use the main branch of this project, which provides the core file-sharing features without the membership requirement.
Visit: https://github.com/antoinepdev/telegram-file-gatekeeper/tree/main

## ✨ Key Features

- **📈 Audience Growth**: Every download requires the configured requirements to be met, making it ideal for **growing your follower base**, building a community around your content and promoting content.
- **🗄️ Telegram Group as database**: Files are stored in your Telegram group (it is recommended to keep the group private so that only admins send content to the bot, preventing unnecessary link generation).
- **🔗 Permanent Links**: Each file uploaded to the Telegram group receives a unique and permanent link.
- **🌐 Universal Access**: Links can be shared with anyone, even if they are not members of the Telegram group.
- **🛡️ Enhanced Privacy**: Your Telegram group (where you store the files) will not interact with users; therefore, if any file has copyright issues, the bot will bear the consequences, not the entire group with all your files. (As this feature can encourage piracy, please use the bot wisely).
- **📊 Zero cost per file**: When a user requests a file, the bot merely forwards it, so it consumes practically no resources regardless of the file size.
- **🧩 Multiple Requirements**: Define as many requirements as needed. All of them must be satisfied before a file is delivered.
- **👍 Join or React Requirements**: Require users to join a group/channel, react to a specific message, or both.
- **🎬 Video and Document Links**: The bot generates links automatically for videos and documents uploaded to the storage group.

---

## ⚠️ Responsible Use

This bot is intended to facilitate organized and private file sharing.
**It must not be used to distribute copyright-protected content without authorization.**
The developer is not responsible for misuse of this tool.

---

## 🚀 How It Works

1. **Create a Telegram group** (preferably private) to serve as the file storage.
2. **Add the bot as an administrator** to the group, granting read and write permissions.
3. **Define your requirements** in `src/requirements.json` (see [Configure Requirements](#4-configure-requirements)).
4. **Send videos or documents to the group** - the bot will automatically reply with a unique link for each file.
5. **Share links** with anyone.
6. **The Gatekeeper in action**:
   - When a user opens a link, the bot extracts the file ID and checks every requirement defined in `src/requirements.json`.
   - For a **join requirement**, the bot checks whether the user is a member of the configured group or channel.
   - For a **reaction requirement**, the userbot checks whether the user has reacted to the configured message.
   - If **any requirement is not satisfied**, the bot sends a message with the corresponding join/reaction buttons and a **"Check"** button.
   - Once the user satisfies the requirements and clicks the button, the bot confirms everything again and delivers the file.
   - If all requirements are already satisfied, the bot delivers the file immediately.

---

## ⚙️ Setup

### 1. Clone the Repository

```bash
git clone -b gatekeeper https://github.com/antoinepdev/telegram-file-gatekeeper.git
cd telegram-file-gatekeeper
```

### 2. Install Dependencies

```bash
bun install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root with the following variables:

| Variable                      | Description                                                                     | How to Obtain                                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `BOT_TOKEN`                   | Bot authentication token                                                        | Generated by [@BotFather](https://t.me/BotFather)                                                        |
| `BOT_URL`                     | Public bot link (e.g., `https://t.me/YourBotName`)                              | Provided by @BotFather when creating the bot                                                             |
| `STORAGE_GROUP_ID`            | ID of the group where files will be stored                                      | Obtain by adding [@RawDataBot](https://t.me/RawDataBot) to the group and copying the `"chat"."id"` value |
| `REQUIREMENT_KEYBOARD_PROMPT` | Prompt that the bot will send to the user to ask them to satisfy the requirements | Any text you want to show with the requirement buttons                                                   |
| `TG_API_ID`                   | Telegram API ID used by the `teleproto` userbot                                 | Create an application at [my.telegram.org](https://my.telegram.org) and copy its API ID                  |
| `TG_API_HASH`                 | Telegram API hash used by the `teleproto` userbot                               | Copy the API hash from the same application at [my.telegram.org](https://my.telegram.org)                |
| `TG_SESSION`                  | `teleproto` StringSession for the userbot account                               | You must obtain it yourself; research how to generate a `teleproto` StringSession                        |

> The userbot account must be a member of every group used for a reaction requirement.
>
> These variables are required at startup, even if you only use join requirements, because the userbot is initialized when the bot starts.

#### Example `.env` file:

```env
BOT_TOKEN=123456789:AAExampleTokenReplaceMe
BOT_URL=https://t.me/YourBotName
STORAGE_GROUP_ID=-1001234567890
REQUIREMENT_KEYBOARD_PROMPT='You need to join the following channels and/or react to the required message to access the file.'
TG_API_ID=12345678
TG_API_HASH=0123456789abcdef0123456789abcdef
TG_SESSION=your_teleproto_string_session
```

### 4. Configure Requirements

Requirements are defined in `src/requirements.json` as an array of objects. Each object defines one requirement, and the bot checks all of them before delivering a file.

#### Join a group or channel

Use a requirement without `messageId` to force users to join a Telegram group or channel:

```json
[
	{
		"groupUrl": "https://t.me/your_channel",
		"groupId": -1001234567890
	}
]
```

#### React to a message

Use a requirement with `messageId` to force users to react to a specific message:

```json
[
	{
		"groupUrl": "https://t.me/your_group",
		"groupId": -1001234567890,
		"messageId": 123
	}
]
```

#### Combine multiple requirements

You can combine both requirement types. All requirements must be satisfied:

```json
[
	{
		"groupUrl": "https://t.me/your_channel",
		"groupId": -1001234567890
	},
	{
		"groupUrl": "https://t.me/your_group",
		"groupId": -1009876543210,
		"messageId": 42
	}
]
```

| Field       | Description                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `groupUrl`  | Public URL of the group or channel. For reaction requirements, the button opens `${groupUrl}/${messageId}`.      |
| `groupId`   | Telegram ID of the group or channel.                                                                             |
| `messageId` | ID of the message users must react to. Omit this field to create a join requirement.                              |

> The presence of `messageId` determines the requirement type: with `messageId` it is a reaction requirement; without it, it is a join requirement.
>
> Restart the bot after editing `src/requirements.json`.

#### Limitations

- Reaction checks only work in groups/supergroups. They do **not** work in channels. They also do **not** work in private groups unless the user is already a member of that group.
- The userbot account must be a member of the group and able to view the message.
- The bot must be an administrator in the groups or channels where membership is checked.
- For reaction requirements, the message link is built as `${groupUrl}/${messageId}`.

### 5. Start the Bot

```bash
bun prod
```

For development, you can use `bun dev`, which reads variables from `.dev.env` and restarts the bot when files change.

If configured correctly, you will see `Bot Running...` in the console.
