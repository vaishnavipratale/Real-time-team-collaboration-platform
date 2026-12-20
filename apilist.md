# Nova — Full API & WebSocket Specification

Complete API list mapped directly to the **Nova** frontend UI (`frontend/src`) and NestJS backend (`backend/src`), covering every flow from authentication to real-time collaboration.

> **Base URL**: `VITE_API_URL` (backend default in `backend/src/main.ts`: `http://localhost:3000`; Swagger UI at `/api-docs`)  
> **Auth Header**: `Authorization: Bearer <accessToken>` on all protected routes.

---

## 1. Authentication & Session (`/auth`)

### Implemented in `backend/src/auth/auth.controller.ts`
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `POST` | `/auth/send-otp` | `{ email }` *(extend to `{ identifier }` for email or phone)* | `{ message, expiresIn }` | `login.tsx` → **Send OTP →** |
| `POST` | `/auth/verify-otp` | `{ email, otp }` *(or `{ identifier, otp }`)* | `{ message, user, token }` *(add `refreshToken`)* | `checkOtp.tsx` → **Verify & continue →** |
| `GET` | `/auth/me` | Bearer JWT | Current authenticated user *(currently returns JWT payload; expand to full user)* | Session hydration |

### Still Needed
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `POST` | `/auth/resend-otp` | `{ identifier }` | `{ message, expiresIn }` | `checkOtp.tsx` → **Resend code** |
| `POST` | `/auth/refresh` | `{ refreshToken }` | `{ accessToken, refreshToken }` | `sessions` table / `sessionExpiredModal.tsx` |
| `POST` | `/auth/logout` | `{ refreshToken? }` | `{ message }` | `layout.tsx` Profile dropdown → **Logout** / `selectWorkspace.tsx` → **Sign in to another account** |
| `GET` | `/auth/google` | — | Redirects to Google OAuth | `login.tsx` → **Google** |
| `GET` | `/auth/google/callback` | `?code=...&state=...` | `{ user, accessToken, refreshToken }` | Google OAuth callback |
| `POST` | `/auth/sso/init` | `{ domainOrEmail }` | `{ redirectUrl }` | `login.tsx` → **SSO** |
| `POST` | `/auth/request-access` | `{ email, note? }` | `{ message }` | `login.tsx` & `checkOtp.tsx` → **Request access** |

---

## 2. User Profile & Preferences (`/users`)

Mapped to `pages/Settings/profile.tsx`, `ThemeToggle.tsx`, and header profile menu in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/users/me` | — | `{ id, fullName, displayName, email, phone, title, avatarUrl, theme }` | Profile settings & header `AK` avatar |
| `PATCH` | `/users/me` | `{ fullName?, displayName?, email?, title?, theme? }` | Updated user profile | `Settings/profile.tsx` → **Save changes** & `ThemeToggle` |
| `POST` | `/users/me/avatar` | `multipart/form-data` (`file`) | `{ avatarUrl }` | `Settings/profile.tsx` → **Upload avatar** (PNG/JPG, max 2MB) |

---

## 3. Workspaces & Onboarding (`/workspaces`)

Mapped to `selectWorkspace.tsx`, `createWorkspace.tsx`, `Settings/workspace.tsx`, and workspace switcher in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces` | — | `[{ id, slug, name, initials, plan, memberCount, role, lastSignInAt }]` | `selectWorkspace.tsx` & `layout.tsx` workspace dropdown |
| `GET` | `/workspaces/check-slug` | `?slug=acme` | `{ available: boolean, slug }` | `createWorkspace.tsx` Step 1 → green checkmark on `nova.app/...` |
| `POST` | `/workspaces` | `{ name, slug, teamSize, industry }` | `{ workspace, membership }` | `createWorkspace.tsx` Step 1 & Step 2 → **Create workspace** |
| `GET` | `/workspaces/:workspaceId` | — | `{ id, name, slug, teamSize, industry, plan, memberCount, role }` | `layout.tsx` & `Settings/workspace.tsx` |
| `PATCH` | `/workspaces/:workspaceId` | `{ name?, slug?, teamSize?, industry? }` | Updated workspace | `Settings/workspace.tsx` → **Workspace name / URL** |
| `DELETE` | `/workspaces/:workspaceId` | — | `{ message }` | Owner workspace deletion |
| `POST` | `/workspaces/:workspaceId/switch` | — | `{ workspace, lastSignInAt }` | `selectWorkspace.tsx` & `layout.tsx` workspace switcher |

---

## 4. Invites, Members & Roles (`/workspaces/:workspaceId/...`, `/invites`)

Mapped to `inviteMembers.tsx`, `InviteModal` in `layout.tsx`, `Settings/members.tsx`, and `Settings/roles.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/members` | `?search=...` | `[{ id, userId, name, email, initials, avatarUrl, role, department, status }]` | `Settings/members.tsx`, header avatars (`+8`), Dashboard `Team online` |
| `PATCH` | `/workspaces/:workspaceId/members/:memberId` | `{ role: "Owner" \| "Admin" \| "Member" \| "Guest" }` | Updated member | `Settings/members.tsx` role dropdown |
| `DELETE` | `/workspaces/:workspaceId/members/:memberId` | — | `{ message }` | Remove member from workspace |
| `POST` | `/workspaces/:workspaceId/invites` | `{ invites: [{ email, role }] }` | `{ sentCount, invites }` | `inviteMembers.tsx`, `InviteModal` (**Send invites**), `Settings/members.tsx` (**+ Invite**) |
| `GET` | `/workspaces/:workspaceId/invites` | — | `[{ id, email, role, status, expiresAt }]` | Pending invites list |
| `DELETE` | `/workspaces/:workspaceId/invites/:inviteId` | — | `{ message }` | Revoke pending invite |
| `GET` | `/workspaces/:workspaceId/invite-link` | — | `{ token, url }` | `inviteMembers.tsx` & `InviteModal` copyable link |
| `POST` | `/workspaces/:workspaceId/invite-link/regenerate` | — | `{ token, url }` | Rotate invite link |
| `GET` | `/invites/:token` | — | `{ workspaceName, workspaceInitials, memberCount, inviterName }` | Public `/invite/:token` preview |
| `POST` | `/invites/:token/accept` | — | `{ workspaceId, role }` | Join workspace via invite link |
| `GET` | `/workspaces/:workspaceId/roles` | — | `[{ name, desc, memberCount, permissions }]` | `Settings/roles.tsx` |
| `PATCH` | `/workspaces/:workspaceId/roles/:roleId` | `{ permissions: string[] }` | Updated role | Configurable workspace RBAC |

---

## 5. Dashboard, Active Projects, Presence & Global Search (`/workspaces/:workspaceId/...`)

Mapped to `Dashboard/dashboardPage.tsx` and global search (`⌘K`) in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/dashboard/summary` | `?range=week\|month\|today` | `{ activeMembers, openDocuments, messagesToday, tasksCompleted, deltas }` | `dashboardPage.tsx` 4 KPI stat cards & period switcher |
| `GET` | `/workspaces/:workspaceId/activity` | `?limit=20&cursor=...` | `{ items: [{ id, actor, verb, target, targetType, targetId, createdAt }], nextCursor }` | `dashboardPage.tsx` → **Recent activity** |
| `GET` | `/workspaces/:workspaceId/presence` | — | `{ onlineCount, members: [{ userId, name, initials, department, status }] }` | `dashboardPage.tsx` → **Team online** (`Online` / `Busy` / `Away`) |
| `PATCH` | `/workspaces/:workspaceId/presence` | `{ status: "online" \| "busy" \| "away" }` | `{ status }` | User presence status update |
| `GET` | `/workspaces/:workspaceId/projects` | `?status=active&limit=20` | `[{ id, name, progress, dueDate, members }]` | `dashboardPage.tsx` → **Active projects** cards (`Mobile App v2`, etc.) |
| `POST` | `/workspaces/:workspaceId/projects` | `{ name, dueDate, memberIds? }` | Created project | `dashboardPage.tsx` → **New project** modal |
| `GET` | `/projects/:projectId` | — | Project details + tasks | Project **Open →** view |
| `PATCH` | `/projects/:projectId` | `{ name?, progress?, dueDate?, status? }` | Updated project | Project progress updates |
| `DELETE` | `/projects/:projectId` | — | `{ message }` | Delete/archive project |
| `GET` | `/workspaces/:workspaceId/search` | `?q=...&types=channels,documents,messages,members` | `{ channels, documents, messages, members }` | `layout.tsx` → **Quick search... ⌘K** & **Search workspace, people, files...** |

---

## 6. Inbox & Notifications (`/workspaces/:workspaceId/notifications`)

Mapped to `Inbox/inboxPage.tsx` and sidebar/header notification indicators in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/notifications` | `?filter=all\|mentions\|comments\|invites\|channels&cursor=...&limit=30` | `{ items, unreadCount, counts: { all, mentions, comments, invites, channels }, nextCursor }` | `inboxPage.tsx` filter tabs, unread blue dots, sidebar `3` badge |
| `PATCH` | `/workspaces/:workspaceId/notifications/:notificationId/read` | — | `{ id, unread: false }` | Clicking a notification row in `inboxPage.tsx` |
| `POST` | `/workspaces/:workspaceId/notifications/mark-all-read` | — | `{ unreadCount: 0 }` | `inboxPage.tsx` → **Mark all as read** |

---

## 7. Channels, Direct Messages & Chat (`/channels`, `/dms`, `/messages`)

Mapped to `Messages/messagesPage.tsx` and sidebar **Channels** in `layout.tsx`:

### Channels
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/channels` | — | `[{ id, slug, name, description, isPrivate, unreadCount, memberCount, pinnedCount }]` | Sidebar & Chat **CHANNELS** list |
| `POST` | `/workspaces/:workspaceId/channels` | `{ name, description?, isPrivate? }` | Created channel | `layout.tsx` `+` next to **Channels** (`CreateChannelModal`) |
| `GET` | `/channels/:channelId` | — | `{ id, slug, name, description, pinnedCount, memberCount }` | Chat header & sub-header (`4 pinned · 14 members`) |
| `PATCH` | `/channels/:channelId` | `{ name?, description?, isPrivate? }` | Updated channel | Channel settings |
| `DELETE` | `/channels/:channelId` | — | `{ message }` | Delete/archive channel |
| `GET` | `/channels/:channelId/members` | — | `[{ id, name, initials, avatarUrl, color, online }]` | Channel member list & header dots |
| `POST` | `/channels/:channelId/join` | — | `{ joined: true }` | Join channel |
| `POST` | `/channels/:channelId/leave` | — | `{ left: true }` | Leave channel |
| `POST` | `/channels/:channelId/read` | `{ lastReadMessageId? }` | `{ unreadCount: 0 }` | Clear channel unread badge |

### Direct Messages (DMs)
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/dms` | — | `[{ id, slug, participant, online, unreadCount, lastMessageAt }]` | Chat **DIRECT MESSAGES** list (`Maya Chen`, `Jordan Lee`, `Sam Patel`) |
| `POST` | `/workspaces/:workspaceId/dms` | `{ participantIds: string[] }` | DM thread (`id`, `slug`) | Dashboard `Team online` → **Message** & DM click |
| `GET` | `/dms/:dmId/messages` | `?cursor=...&limit=50` | `{ messages, nextCursor }` | `/chat/dm-maya`, `/chat/dm-jordan`, `/chat/dm-sam` |
| `POST` | `/dms/:dmId/messages` | `{ content, attachmentIds? }` | Created DM message | Send message in DM |
| `POST` | `/dms/:dmId/read` | `{ lastReadMessageId? }` | `{ readAt }` | Read status in DM |

### Messages, Reactions, Pins & Message Search
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/channels/:channelId/messages` | `?cursor=...&limit=50` | `{ messages: [{ id, user, content, reactions, read, attachments, createdAt }], nextCursor }` | Channel message feed |
| `POST` | `/channels/:channelId/messages` | `{ content, mentions?, attachmentIds?, parentMessageId? }` | Created message | Chat composer **Send** |
| `PATCH` | `/messages/:messageId` | `{ content }` | Updated message | Edit message |
| `DELETE` | `/messages/:messageId` | — | `{ message }` | Delete message |
| `POST` | `/messages/:messageId/reactions` | `{ emoji }` | `{ reactions }` | Toggle/add reaction pill (`❤️ 8`, `🎉 4`, `🔥 2`, `👍 3`, `🚀 6`) |
| `DELETE` | `/messages/:messageId/reactions/:emoji` | — | `{ reactions }` | Remove reaction |
| `GET` | `/channels/:channelId/pins` | — | Pinned messages array | `4 pinned` bar |
| `POST` | `/messages/:messageId/pin` | — | `{ pinned: true }` | Pin message |
| `DELETE` | `/messages/:messageId/pin` | — | `{ pinned: false }` | Unpin message |
| `GET` | `/workspaces/:workspaceId/messages/search` | `?q=...&channelId?` | Matching messages | `messagesPage.tsx` → **Search messages** |

---

## 8. Collaborative Documents (`/documents`)

Mapped to `Documents/documentPage.tsx` and sidebar **Documents** in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/documents` | — | `[{ id, slug, title, category, starred, lastEditedBy, updatedAt }]` | `layout.tsx` sidebar **DOCUMENTS** list |
| `POST` | `/workspaces/:workspaceId/documents` | `{ title, category?, intro?, goals? }` | Created document | `layout.tsx` `+` next to **Documents** (`CreateDocumentModal`) |
| `GET` | `/documents/:docId` | — | `{ id, title, category, intro, goals, workstreams, starred, collaborators, commentCount, lastEditedBy, updatedAt }` | `documentPage.tsx` full editor view |
| `PATCH` | `/documents/:docId` | `{ title?, category?, intro?, goals?, contentState?, starred? }` | Updated document (`updatedAt`) | Auto-save on title, intro, goals edits & **Star** toggle |
| `DELETE` | `/documents/:docId` | — | `{ message }` | Delete/archive document |
| `POST` | `/documents/:docId/star` | — | `{ starred: true }` | Toolbar **Star** icon |
| `DELETE` | `/documents/:docId/star` | — | `{ starred: false }` | Unstar document |
| `POST` | `/documents/:docId/share` | `{ visibility?, invites? }` | `{ shareUrl, permissions }` | Toolbar **Share** button |

### Workstreams, Comments & Version History
| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `POST` | `/documents/:docId/workstreams` | `{ name, owner, status }` | Created workstream | Add workstream card |
| `PATCH` | `/documents/:docId/workstreams/:workstreamId` | `{ name?, owner?, status?: "On track" \| "At risk" \| "Planning" }` | Updated workstream | Inline workstream edit & clickable status pill |
| `DELETE` | `/documents/:docId/workstreams/:workstreamId` | — | `{ message }` | Remove workstream |
| `GET` | `/documents/:docId/comments` | — | `[{ id, author, text, resolved, createdAt }]` | Toolbar **Comments** drawer |
| `POST` | `/documents/:docId/comments` | `{ text, mentions? }` | Created comment | Post comment in drawer |
| `PATCH` | `/documents/:docId/comments/:commentId` | `{ text?, resolved? }` | Updated comment | Edit/resolve comment |
| `DELETE` | `/documents/:docId/comments/:commentId` | — | `{ message }` | Delete comment |
| `GET` | `/documents/:docId/versions` | — | `[{ id, label, author, createdAt }]` | Toolbar **Versions** popover |
| `POST` | `/documents/:docId/versions/:versionId/restore` | — | Restored document | Restore previous snapshot |

---

## 9. File & Image Uploads (`/uploads`)

Used by Chat attachments (`+`, `Paperclip`), Document toolbar `Image`, and Profile `Upload avatar`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `POST` | `/workspaces/:workspaceId/uploads` | `multipart/form-data` (`file`, `context`: `"chat" \| "document" \| "avatar"`) | `{ id, url, filename, mimeType, size }` | Image/file attachments |
| `DELETE` | `/uploads/:fileId` | — | `{ message }` | Remove uploaded file |

---

## 10. Billing & Subscriptions (`/workspaces/:workspaceId/billing`)

Mapped to `Settings/billing.tsx` and sidebar **Upgrade to Business** card in `layout.tsx`:

| Method | Endpoint | Body / Params | Response | UI Mapping |
|---|---|---|---|---|
| `GET` | `/workspaces/:workspaceId/billing` | — | `{ plan: "free" \| "pro" \| "business", seatCount, pricePerMember, interval, nextInvoiceDate }` | `Settings/billing.tsx` plan details |
| `POST` | `/workspaces/:workspaceId/billing/checkout` | `{ plan: "pro" \| "business", interval: "monthly" \| "yearly" }` | `{ checkoutUrl }` | Sidebar **Upgrade** button |
| `POST` | `/workspaces/:workspaceId/billing/portal` | — | `{ portalUrl }` | `Settings/billing.tsx` → **Manage** |
| `GET` | `/workspaces/:workspaceId/billing/invoices` | — | `[{ id, amount, status, date, pdfUrl }]` | Billing history |
| `POST` | `/billing/webhook` | Payment provider signed payload | `{ received: true }` | Stripe / billing provider webhook |

---

## 11. Real-Time WebSocket Events (Socket.IO + Redis)

Connected via Socket.IO (`@nestjs/websockets` + `@nestjs/platform-socket.io` + Redis pub/sub adapter) with Bearer JWT in `socket.handshake.auth.token`:

### Workspace, Presence & Notifications
- **Client → Server**: `workspace:join`, `workspace:leave`, `presence:heartbeat`, `presence:update`
- **Server → Client**: `presence:updated`, `activity:new`, `notification:new`

### Chat & Direct Messages
- **Client → Server**: `channel:join`, `channel:leave`, `dm:join`, `dm:leave`, `message:send`, `message:read`, `typing:start`, `typing:stop`
- **Server → Client**: `message:new`, `message:updated`, `message:deleted`, `message:read`, `reaction:updated`, `typing:updated`

### Collaborative Documents
- **Client → Server**: `doc:join`, `doc:leave`, `doc:update` *(deltas / Yjs CRDT updates)*, `doc:cursor` *(live cursor & selection awareness, e.g. `| Maya`)*, `doc:comment`
- **Server → Client**: `doc:updated`, `doc:cursor`, `doc:collaborators`, `doc:saved`, `doc:commented`
