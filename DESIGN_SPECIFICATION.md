# Design Specification — Creators.app

**Figma File:** `Assignment--Copy-` (`RRnyHQl50ZY9QY3gA4M2QQ`)  
**Page:** `0:1` — `Assignment`  
**Target Stack:** Next.js (App Router), TypeScript, Tailwind CSS, ShadCN UI, Lucide React

---

## 1. Inspection Coverage & Methodology

This specification was compiled directly from the Figma file via the Figma MCP:

- **Full-Fidelity Inspection (`get_design_context` + `get_variable_defs` + Screenshot):**
  - `1:1527` — `3a — Sign In or Sign Up (Creator) — ACC-001`
  - `1:2686` — `3a — Sign In or Sign Up (Creator) — Error (Invalid Email)`
  - `1:1647` — `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a`
  - `1:1550` — `3b — Continue with Email (Existing Account) — ACC-001`
  - `1:2561` — `3b-recovery-1 — Reset Password (Request) — ACC-006`
  - `1:2573` — `3b-recovery-2 — Check Your Inbox — ACC-006`
  - `1:1567` — `3c — Continue with Email (New Account) — ACC-001`
  - `1:1628` — `3e — OTP Verification — ACC-004`
  - `1:1583` — `3f — Profile Completion (Creator) — PRO-001`
  - `1:1888` — `3f — Profile Completion (Creator) — PRO-002`
  - `1:2506` — `3f — Profile Completion (Creator) — Crop Photo (After Upload)`
- **Sparse Metadata + Variables (`get_metadata` + `get_variable_defs`):**
  - `1:1909` — `3g — Your Website (Preview + Customize) — New` (plus screenshot)
  - `3:3860` — `C1 — Calls: Landing (Fans)` (`get_variable_defs` + XML)
  - `3:6514` — `C5 — Calls: Availability & pricing · Availability tab` (`get_variable_defs` + XML)
- **Structural XML Metadata (`get_metadata` on `0:1`):**
  - All remaining frames in `01 — Creator Registration & Login` (`1:1526`) and `Bookings` (`3:3833`), including all component instances, text labels, coordinates, and dimensions.
  - *Note:* Full `get_design_context` calls on the remaining `Bookings` frames and `3f`/`3e`/`3b`/`3c` error states were blocked after hitting the Figma MCP Starter plan tool-call limit. Uninspected visual details for those frames are explicitly flagged in **Section 11**.

---

## 2. Design Tokens

### 2.1 Figma Variables (Observed)

| Token Name | Value | Usage |
|---|---|---|
| `Font/Family` | `Geist` | Primary UI font family |
| `Text/Primary` | `#353241` | Headings, primary copy, primary labels |
| `Text/Secondary` | `#5f5f69` | Subtitles, secondary actions, field labels |
| `Text/Tertiary` | `#6c6c77` | Input placeholders, helper captions |
| `Text/Inverse` | `#ffffff` | Text on dark/brand-filled buttons & badges |
| `Icon/Primary` | `#353241` | Primary icons |
| `Icon/Secondary` | `#5f5f69` | Secondary icons |
| `Surface/Raised` | `#ffffff` | Cards, inputs, modals, raised containers |
| `Surface/Base` | `#f1f0ec` | Email chip / subtle base surface |
| `Action/Secondary` | `#fafaf8` | Social login / secondary button background |
| `Border/Default` | `#e2e0e6` | Card borders, input borders, secondary buttons |
| `Border/Subtle` | `#f0eeeb` | Section dividers (`1px`) |
| `neutral/900` | `#18171d` | Dark primary action buttons, active text links |
| `Primary/25` | `#FFE8CC` | Warm peach/amber accent surface (Bookings) |
| `Primary/50` | `#E1D7FD` | Light violet accent surface (Bookings) |
| `Additional / Violet / 50` | `#E7DEFD` | Secondary light violet surface (Bookings) |
| `Alert / Success / 100` | `#C6EDE5` | Success banner/badge surface (Bookings) |
| `Colours/Violet/500` | `#613584` | Violet brand/status accent |
| `Colours/Violet/100` | `#e5deeb` | Light violet tint |
| `Colours/Green/500` | `#339933` | Success accent |
| `Colours/Neutrals/100` | `#ededed` | Neutral surface |
| `Colours/Neutrals/200` | `#e9e9e9` | Neutral border/surface |
| `Colours/Neutrals/600` | `#929292` | Muted neutral text/icon |
| `Colours/Neutrals/700` | `#757575` | Neutral secondary text |
| `Radius/SM` | `8px` | Textfields, primary buttons, email chips |
| `Space/100` | `8px` | Vertical button padding |
| `Space/300` | `24px` | Horizontal button padding, card gaps |
| `Elevation/MD` | `0px 4px 12px 0px #00000014` | Auth Card drop shadow |

---

## 3. Typography System

### 3.1 Named Figma Text Styles (Observed)

| Style Token | Font Family | Weight | Size | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|
| `Typography/Subheading Large` | `Geist` | `600` (SemiBold) | `20px` | `28px` | `0` | Auth card title (`Welcome to Creators.app`) |
| `Typography/Subheading` | `Geist` | `500` (Medium) | `18px` | `28px` | `0` | Step titles (`Enter your password`, `Create a password`, `Enter verification code`, `Reset your password`) |
| `Typography/Label` | `Geist` | `600` (SemiBold) | `16px` | `24px` | `0` | Field labels, button labels, inline action links (`Edit`, `Forgot password?`, `Use Mobile Number`) |
| `Typography/Body` | `Geist` | `400` (Regular) | `16px` | `24px` | `0` | Body copy, input values, placeholders |
| `Typography/Caption` | `Geist` | `400` (Regular) | `12px` | `16px` | `0` | Helper text, OTP resend prompt |

### 3.2 Hardcoded / Un-tokenized Font Styles (Observed in `3c`, `3b-recovery-2`, `3f`)

| Screen(s) | Font Family | Weight | Size | Line Height | Usage |
|---|---|---|---|---|---|
| `3f` (`PRO-001`, `PRO-002`, `Crop Photo`) | `Inter` | `700` (Bold) | `28px` | `normal` | `Complete your profile` heading |
| `3f` (`Crop Photo Card`) | `Inter` | `700` (Bold) | `22px` | `normal` | `Crop your photo` modal heading |
| `3f` (`PRO-001`, `PRO-002`) | `Inter` | `400` (Regular) | `14px` | `normal` | `This is how fans will see you.` |
| `3f` (`PRO-001`, `PRO-002`, `Crop Photo`) | `Inter` | `500` (Medium) | `13px` | `normal` | Field labels (`First Name`, `Last Name`, `Username`), `Replace Photo`, `Crop` helper |
| `3b-recovery-2` | `Inter` | `400` (Regular) | `13px` | `normal` | `Didn't get it? Resend link` |
| `3a` Error, `3c`, `3f` | `Inter` | `400` (Regular) | `12px` | `normal` | Error message, password hint, `creators.app/username` preview |
| `3f` (`Crop Photo`) | `Inter` | `500` (Medium) | `14px` | `normal` | `Cancel` text button |

---

## 4. Color System

### 4.1 Semantic & Hardcoded Palette

- **Text:**
  - Primary: `#353241` (`Text/Primary`), `#17171c` (filled error input text in `3a`)
  - Secondary: `#5f5f69` (`Text/Secondary`)
  - Tertiary: `#6c6c77` (`Text/Tertiary`)
  - Disabled button text: `#a6a6ad`
  - Error text: `#db332e`
  - Inverse: `#ffffff` (`Text/Inverse`)
  - Action link text: `#18171d` (`neutral/900`)
- **Surfaces & Overlays:**
  - Raised card / input: `#ffffff` (`Surface/Raised`)
  - Subtle chip: `#f1f0ec` (`Surface/Base`)
  - Secondary button: `#fafaf8` (`Action/Secondary`)
  - Disabled button fill: `#e5e5e8`
  - Avatar placeholder circle: `#d9d9d9`
  - Active dark primary button: `#18171d` (`neutral/900`)
  - Active brand primary button (`PRO-002`): `#592eff`
  - Auth backdrop overlay (`3a`): `rgba(255, 255, 255, 0.8)` (`#ffffffcc`) with `backdrop-blur-[2px]`
  - Auth backdrop overlay (`3b`, `3c`, `3e`, `3f`): `rgba(255, 255, 255, 0.5)` (`#ffffff80`) with `backdrop-blur-[9.3px]`
  - Crop modal scrim (`3f Crop`): `rgba(255, 255, 255, 0.17)` (`#ffffff2b`)
- **Borders:**
  - Default border (`1px solid`): `#e2e0e6` (`Border/Default`)
  - Subtle divider (`1px`): `#f0eeeb` (`Border/Subtle`)
  - Error border (`1.5px solid`): `#db332e`

---

## 5. Spacing, Radii & Elevation System

- **Radii:**
  - `24px`: Standard Auth Card (`3a`, `3b`, `3c`, `3e`, `3b-recovery-*`)
  - `20px`: Crop Photo Modal (`3f Crop`)
  - `16px`: Profile Completion Card (`3f`)
  - `12px`: Social OAuth Buttons (`3a`), Crop Preview container (`3f Crop`)
  - `8px` (`Radius/SM`): Textfields, Primary Buttons, Email Chip, OTP Digit boxes
  - `36px` / `full`: Brand Mark (`72×72px`), Avatars (`64px` / `84.7px` / `90px`), `+` badge (`22×22px`)
- **Shadows:**
  - `Elevation/MD`: `0px 4px 12px 0px #00000014` (Auth Cards)
  - `3f` Card shadow: `0px 4px 16px 0px #0000000f`
  - `Crop Photo Card` shadow: `0px 12px 40px 0px #00000040`
- **Layout Dimensions (1440px Desktop):**
  - Auth Card (`3a`, `3b`, `3c`, `3e`): `560px` wide, centered (`left: 440px`), `48px` padding (`32px` bottom in `Section A` of `3a`, `32px` top / `48px` bottom in `Section B`), `24px` vertical gap.
  - Profile Completion Card (`3f`): `440px` wide, centered (`left: 500px`, `top: 222px`), `px: 40px`, `py: 48px`, `24px` vertical gap.
  - Crop Photo Modal (`3f`): `440px` wide, `32px` padding, `20px` vertical gap, `376×376px` preview (`280×280px` crop ring).
  - Bookings Dashboard Shell (`C1`–`C51b`): `266px` fixed left `Sidebar` + `1180px` `Main` content area (`1440×1024px` or `1440×1202px`).
  - Side Panel (`C23`): `500×1024px` right drawer over `1440×1024px` scrim.
  - Modals (`C36`, `C27`, `C41`, `C42`): `560×542px` (`Decline request`), `560×793px` (`Add unavailable days`), `440×214px` (`Unsaved changes` / `Unsaved tab`).
  - Toasts (`C32`, `C40b`): `370×41px` / `382×41px`.

---

## 6. Page Inventory

### Section 01 — Creator Registration & Login (`1:1526`)

| Frame ID | Screen Name | Dimensions | Inspected Via | Key Purpose / State |
|---|---|---|---|---|
| `1:1604` | `Landing Page — Lo-Fi (Dummy)` | `1440×1396` | Metadata | Background/entry dummy landing page (`Nav` + `Hero`) |
| `1:1527` | `3a — Sign In or Sign Up (Creator) — ACC-001` | `1440×960` | Full Context | Email entry default state + Google/Apple OAuth |
| `1:1770` | `3a — Sign In or Sign Up (Creator) — Filled (Active)` | `1440×960` | Metadata | Email filled, primary CTA enabled |
| `1:2686` | `3a — Sign In or Sign Up (Creator) — Error (Invalid Email)` | `1440×960` | Full Context | `#db332e` border + warning icon + error copy |
| `1:1647` | `3a — Sign In or Sign Up via Phone (Creator) — ACC-001a` | `1440×960` | Full Context | Phone number entry (`+91 00000 00000`), `Send Code` |
| `1:1793` | `3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)` | `1440×960` | Metadata | Phone filled, `Send Code` enabled |
| `1:1550` | `3b — Continue with Email (Existing Account) — ACC-001` | `1440×960` | Full Context | Email chip + Password input + `Forgot password?` |
| `1:1809` | `3b — Continue with Email (Existing Account) — Filled (Active)` | `1440×960` | Metadata | Password filled, `Log In` enabled |
| `1:2606` | `3b — Continue with Email (Existing Account) — Error (Incorrect Password)` | `1440×960` | Metadata | Incorrect password error state |
| `1:2561` | `3b-recovery-1 — Reset Password (Request) — ACC-006` | `1440×960` | Full Context | Email chip + `Send Reset Link` (`#18171d` button) |
| `1:2573` | `3b-recovery-2 — Check Your Inbox — ACC-006` | `1440×960` | Full Context | Confirmation + `Back to Log In` + `Resend link` |
| `1:1567` | `3c — Continue with Email (New Account) — ACC-001` | `1440×960` | Full Context | Create password + strength hint (`8+ chars...`) |
| `1:1826` | `3c — Continue with Email (New Account) — Filled (Active)` | `1440×960` | Metadata | Password filled, `Create Account` enabled |
| `1:2586` | `3c — Continue with Email (New Account) — Error (Weak Password)` | `1440×960` | Metadata | Weak password error state |
| `1:1628` | `3e — OTP Verification — ACC-004` | `1440×960` | Full Context | 6-digit OTP boxes (`56×56px`), `Resend in 00:30` |
| `1:1863` | `3e — OTP Verification — Filled (Active)` | `1440×960` | Metadata | OTP filled, `Verify` enabled |
| `1:2626` | `3e — OTP Verification — Error (Incorrect Code)` | `1440×960` | Metadata | Incorrect OTP error state |
| `1:1583` | `3f — Profile Completion (Creator) — PRO-001` | `1440×960` | Full Context | Empty avatar upload, First/Last name, Username |
| `1:1842` | `3f — Profile Completion (Creator) — Filled (Active)` | `1440×960` | Metadata | Form filled, `Continue` enabled |
| `1:1888` | `3f — Profile Completion (Creator) — PRO-002` | `1440×960` | Full Context | Uploaded photo + `Replace Photo` + `#592eff` CTA |
| `1:2506` | `3f — Profile Completion (Creator) — Crop Photo (After Upload)` | `1440×960` | Full Context | Crop modal (`376×376` preview, `280px` circle, zoom slider) |
| `1:1680`, `1:1704` | `3f — Profile Completion (Creator) — Upload Error (Invalid File)` | `1440×960` | Metadata | Invalid file upload error states |
| `1:1728` | `3f — Profile Completion (Creator) — Crop Photo (Upload Failed)` | `1440×960` | Metadata | Crop modal upload failure state |
| `1:2654` | `3f — Profile Completion (Creator) — Error (Username Taken)` | `1440×960` | Metadata | Username taken error state |
| `1:1909` | `3g — Your Website (Preview + Customize) — New` | `1440×1168` | Sparse Metadata | `Browser Chrome` (`800×763`) live preview + `Customize Panel` (`512×574`, 4 colors: Purple, Charcoal, Orange, Red; 4 fonts: Geist, Figtree, DM Sans, Urbanist) + 3 value props + 2 action buttons |

### Section 02 — Bookings (`3:3833`)

All frames are `1440×1024` except `C32`, `C48`, `C49`, `C50` (`1440×1202`). Inspected via `0:1` XML metadata (plus `get_variable_defs` on `C1` and `C5`):

| Frame ID | Screen Name | Overlay / State |
|---|---|---|
| `3:6382` | `C0 (alt) — Bookings: First-time intro (Hero + Get started)` | Empty/onboarding state |
| `3:3860` | `C1 — Calls: Landing (Fans)` | 4 KPI cards (`Total live streams`, `Total video calls`, `Total audio calls`, `Total bookings`), `NEEDS YOUR RESPONSE` (2 requests), `UPCOMING` (3 calls) |
| `3:4092` | `C23 — Calls: View details · Fan request (Side panel)` | Right drawer (`500×1024`) + `Floating booking link` (`329×53`) |
| `3:4641` | `C36 — Calls: Decline · Fan (Modal)` | `Modal / Decline request` (`560×542`) |
| `3:4414` | `C32 — Calls: After Decline (Priya refunded)` | `Toast` (`370×41`) confirmation |
| `3:4941` | `C49 — Calls: Upcoming call · More menu (⋯)` | `Menu / More` (`200×49`) |
| `3:5189` | `C48 — Calls: Join window open (10 min before)` | Join window active state |
| `3:5424` | `C50 — Calls: Call has started (Join now)` | Live call join CTA |
| `3:5659` | `C51 — Any page: Upcoming call notification (10 min before)` | Global notification modal |
| `3:5774` | `C51b — Any page: Call started notification` | Global live call notification modal |
| `3:6514` | `C5 — Calls: Availability & pricing · Availability tab` | Timezone (`Asia/Kolkata (IST)`), Weekly hours (Mon–Sun), Time off & date overrides |
| `3:6140` | `C25 — Availability: + Add hours (inline edit)` | Inline slot dropdown editor |
| `3:5893` | `C26 — Availability: Copy hours (Popover)` | Copy hours day-selection popover |
| `3:6744` | `C26b — Availability: Copy again (days already match)` | Already-matching state |
| `3:7970` | `C27 — Availability: Add unavailable days (Modal)` | `Modal / Add unavailable days` (`560×793`) |
| `3:7002` | `C40 — Availability: Save · Saving…` | Saving button state |
| `3:7215` | `C40b — Availability: Save · Changes saved (Toast)` | `Toast` (`382×41`) |
| `3:7424` | `C41 — Availability: Unsaved changes (Modal)` | `Modal / Unsaved changes` (`440×214`) |
| `3:7660` | `C42 — Availability: Switching tab with unsaved changes (Modal)` | `Modal / Unsaved tab` (`440×214`) |

---

## 7. Component Inventory

### 7.1 Design System Primitives (Figma Components)
- **`Button` (`1:141`):** Primary & Secondary variants; states: Default, Hover, Focus, Active, Disabled (`#e5e5e8` bg / `#a6a6ad` text). Height `48px`, `Radius/SM` (`8px`), `px-6 py-2`, `Typography/Label` (`16px` SemiBold). Note: Active primary uses `#18171d` across Auth/Recovery/Crop and `#592eff` in `3f PRO-002`.
- **`Textfield` (`1:96`):** Single-line input, height `56px`, `px-4`, `Radius/SM` (`8px`), `1px solid #e2e0e6` (or `1.5px solid #db332e` on error). Label and helper/error text are composed externally.
- **`Avatars` (`1:568`):** Photo, Initial Name, or Default (person icon) variants; `16px–64px` (plus `90px` in `3f` upload).
- **`Avatars People`:** Used in Bookings call cards/rows.
- **`Social Icons` (`1:163`):** `48px` native square (scaled to `20px` in OAuth buttons, `~11px` in `3g` preview footer).

### 7.2 Auth & Onboarding Composed Components
- **`Auth Card`:** `560px` wide, `24px` radius, `48px` padding, `Elevation/MD`.
- **`Email Chip`:** `56px` height, `#f1f0ec` bg, `8px` radius, email text + `Edit` link.
- **`OTP Row` / `OTP Digit`:** 6 × `56×56px` square boxes, `8px` radius.
- **`Password Visibility Toggle`:** `20×20px` `Icon/Eye` positioned inside right edge of password `Textfield`.
- **`Social Button`:** Full-width, `#fafaf8` bg, `1px solid #e2e0e6`, `12px` radius, `20px` icon + `16px` SemiBold label.
- **`Crop Photo Card`:** `440px` modal, `376×376` preview with `280px` circular mask + `Zoom Slider` (`Icon/Image` small/large + track + thumb) + `Cancel` / `Save Photo`.
- **`Browser Chrome` + `Customize Panel` (`3g`):** `800×763` live creator site preview + `512×574` theme/font customizer.

### 7.3 Bookings Dashboard Composed Components
- **`Sidebar` (`266×1024`):** Brand (`Creators.app`), `YOUR WEBSITE` (`creators.app/aanya`), `OVERVIEW` (`Home`, `Bookings`, `Messages`, `Analytics`), `MAIN` (`Brands & Work` with badge `3`, `DM Automation`, `Scheduling Posts`), `MORE` (`Wallet & Earnings`, `Learn & Earn`), and User Profile footer (`Karina Dang`).
- **KPI Metric Cards (4-up grid):** Label + metric (`1,000`) + trend (`+12 from last week`).
- **Call Request Card (`NEEDS YOUR RESPONSE`):** Fan avatar, name, call type/duration (`Video · 30 min`), handle/history, price (`₹1,500`), expiry countdown (`Respond in 22h`), date/time, conflict note, quote, and `View details` / `Decline` / `Accept` actions.
- **Upcoming Call Row (`UPCOMING`):** Date badge (`TODAY 5`), fan name, metadata, `Starts in 2h 15m` / Join CTA, and `⋯` overflow menu.
- **Overlays:** `Panel / Fan request details` (`500×1024`), `Modal / Decline request` (`560×542`), `Modal / Add unavailable days` (`560×793`), `Modal / Unsaved changes` & `Modal / Unsaved tab` (`440×214`), `Floating booking link` (`329×53`), `Menu / More` (`200×49`), `Toast` (`370×41` / `382×41`).

---

## 8. Asset Inventory

- **Raster Images:**
  - Auth background image (`1:1527`–`1:2686` backdrop behind blurred overlay)
  - `Brand Mark` (`72×72px` circular logo in `3a`)
  - Creator Avatar / Crop Preview photo (`3f PRO-002`, `3f Crop`)
- **Icons (`Icon/*` — 34 unique icons observed in XML):**
  - `Icon/ArrowLeft`, `Icon/ArrowUpRight`, `Icon/Bell`, `Icon/BookOpen`, `Icon/Broadcast`, `Icon/Calendar`, `Icon/CaretDown`, `Icon/CaretLeft`, `Icon/CaretRight`, `Icon/ChartBar`, `Icon/ChatCircleDots`, `Icon/Check`, `Icon/Clock`, `Icon/CreditCard`, `Icon/CurrencyCircleDollar`, `Icon/DeviceMobile`, `Icon/Envelope`, `Icon/Eye`, `Icon/Globe`, `Icon/Handshake`, `Icon/House`, `Icon/Image`, `Icon/Images`, `Icon/Lightning`, `Icon/LinkSimple`, `Icon/Lock`, `Icon/PaperPlaneTilt`, `Icon/Phone`, `Icon/Play`, `Icon/PushPin`, `Icon/SealCheck`, `Icon/Shield`, `Icon/Sparkle`, `Icon/TrendUp`, `Icon/VideoCamera`, `Icon/Wallet`, `Icon/Warning`, `user-01` (avatar default).
- **Third-Party Marks (`Social Icons`):** Google, Apple (in `3a`), plus 3 social icons in `3g` preview footer.
- **Asset Handling Rule:** Figma MCP asset URLs expire after 7 days; during implementation, every static SVG/image must be downloaded locally into `public/` (or mapped to exact Lucide equivalents only if approved).

---

## 9. Interactive Elements & Expected Behaviour

- **Account Detection (`3a` dev annotation):** On email/phone submission, check if the account is already registered:
  - **Existing creator:** Skip `3f` (Profile Completion) and `3g` (Website Builder) and route directly to the Dashboard.
  - **New creator:** Flow through `3a` → (`3e` OTP if phone, or `3c` Create Password if email) → `3f` Profile Completion → `3g` Website Builder → Dashboard.
- **Auth Method Toggle (`3a`):** Switching `Use Mobile Number` ↔ `Use Email` swaps between `ACC-001` (email + OAuth) and `ACC-001a` (phone + `Send Code`).
- **Password Visibility (`3b`, `3c`):** Eye icon toggles password masking.
- **OTP Verification (`3e`):** 6-digit input with `00:30` resend countdown; `Verify` enables once filled.
- **Photo Upload & Crop (`3f`):** Uploading opens `Crop Photo` modal with zoom slider (`Save Photo` / `Cancel`); `PRO-002` shows `Replace Photo` link.
- **Website Customizer (`3g`):** Selecting Color (`Purple`, `Charcoal`, `Orange`, `Red`) or Font (`Geist`, `Figtree`, `DM Sans`, `Urbanist`) updates the live `Browser Chrome` preview.
- **Calls & Availability (`Bookings`):**
  - `View details` opens `500px` right side panel; `Decline` opens `Decline request` modal and triggers refund + toast (`C32`).
  - Upcoming call transitions to `Join window open` 10 min before start (`C48`) and `Join now` when started (`C50`), with global notification modals (`C51`, `C51b`).
  - Availability edits (`+` add hours, `Copy` popover, `Add unavailable days` modal) track dirty state and prompt `Unsaved changes` (`C41`) or `Switching tab with unsaved changes` (`C42`) before discarding.

---

## 10. Responsive Behaviour

- **Desktop (`1440px`):** All ~45 screens in the Figma file are designed exclusively at `1440px` width (`1440×960`, `1440×1024`, `1440×1168`, `1440×1202`, `1440×1396`).
- **Tablet & Mobile:** **No tablet or mobile frames exist in the Figma file.**

---

## 11. Ambiguities, Inconsistencies & Missing Design Information

1. **Missing Tablet & Mobile Breakpoints:** No responsive layouts are defined for `< 1440px` viewports (e.g., Auth card margins on mobile, Sidebar collapse/drawer behaviour in `Bookings`, `3g` side-by-side layout stacking).
2. **Font Family Inconsistency (`Geist` vs `Inter`):** `3a`, `3b`, `3c`, `3e`, and `Bookings` use `Geist` tokens, whereas `3f` (`PRO-001`, `PRO-002`, `Crop Photo`), `3a` error text, and `3b-recovery-2` resend link use hardcoded `Inter`. Needs confirmation whether all text should unify on `Geist`.
3. **Primary Active Button Color Inconsistency (`#18171d` vs `#592eff`):** `3a` Error, `3b-recovery-1`, `3b-recovery-2`, and `3f Crop` use `#18171d` (`neutral/900`), while `3f PRO-002` uses `#592eff`.
4. **Card Geometry Inconsistency (`3a`/`3b`/`3c`/`3e` vs `3f`):** Auth cards use `560px` width, `24px` radius, `48px` padding, `0px 4px 12px #00000014`; `3f` uses `440px` width, `16px` radius, `40×48px` padding, `0px 4px 16px #0000000f`.
5. **Missing `Pricing` Tab Screen:** `C5` (`Availability & pricing`) and `C42` reference switching to a Pricing tab, but no Pricing tab frame was found in `Bookings`.
6. **Blocked Full-Fidelity Inspections (Figma MCP Starter Plan Limit):** Exact pixel values (colors, radii, shadows, font sizes, and spacing) for `Bookings` frames (`C0`–`C51b`), `3g` (`1:1909` sublayers), and error states (`1:2606`, `1:2586`, `1:2626`, `1:1680`, `1:1728`, `1:2654`) could not be retrieved via `get_design_context` due to the Figma MCP Starter plan tool-call limit. These should be inspected before implementing the Bookings screens.
7. **Prototype Interaction Data:** `3g` (`1:1909`) flagged prototype interactions (`get_interaction_context` not yet called due to rate limit).
