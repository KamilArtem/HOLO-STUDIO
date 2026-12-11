# Private Medical Clinic Web, SEO & GEO Agency — Step-by-Step Implementation Plan

**Niche:** Private Medical Specialists in the **UK & US** (Dermatology, LASIK / Eye Clinics, Hair Restoration, Fertility, Private Orthopedics, Private GP & Sports Medicine).
**Goal:** Get your first **5 UK & US clinic clients** as fast as possible with a **1–2 person team**, minimal budget, and an **automated outreach system** (no Loom videos).

**Your Stack:**
- **Company & Banking:** Polish JDG + GBP bank account (+ Wise/Revolut USD for US clients)
- **Website & Hosting:** Astro + Cloudflare Pages ($0 hosting)
- **Outreach & Leads:** Sendler.ai (LinkedIn) + Gmail / Google Workspace (Cold Email)
- **Automated Audits (Replacing Loom):** Google PageSpeed Insights (PSI) API + Python/Node SEO/GEO checker + auto-generated audit pages on Cloudflare
- **Client Delivery:** Astro + Cloudflare + Google Search Console (GSC) + PSI

---

## Important Rule: PSI vs. GSC
- **PageSpeed Insights (PSI) API** works on **any public website** for free. Use it **before** they hire you to find slow/broken dental sites and generate automated audit hooks.
- **Google Search Console (GSC)** is **private**. You only get access **after** a clinic signs with you. Use GSC during delivery to protect their rankings and prove ROI.

---

## Phase 1: Foundation, Offer & Billing (Days 1–2)

### 1.1 Pick a Name & Buy Domains (~$20/yr total)
- [ ] Pick a simple, trustworthy agency name (avoid clever/abstract startup words).
  - Formula: `[Short Word] + Med Digital / Clinic Digital / Health Growth` (e.g., *VerveMed Digital, Northstar Clinic Growth, ClearPath Med Web*)
- [ ] Buy your **main `.com` domain** on **Cloudflare Registrar** (~$10/yr, at-cost).
- [ ] Buy **1 separate outreach `.com` / `.co` domain** (e.g., `get[yourname].com` or `[yourname]hq.com`, ~$10/yr).
  - *Why:* Never send cold emails from your main domain. If cold emails get marked as spam, your main website and client inbox stay safe.

### 1.2 Define Your Simple Offer (Sell Patients, Not Tech)
Private clinic directors don't buy "Astro, Cloudflare, or GEO." They buy **more high-value private consultations and procedures** (LASIK, dermatology treatments, hair transplants, orthopedic/fertility consultations)—especially because Google/Meta restrict paid ads for many medical treatments, making organic SEO & AI Search their #1 channel.

- [ ] **Foot-in-the-Door Offer (One-Time):** *"Website Speed + Google & AI-Search (GEO) Overhaul"*
  - Founding Practice Rate (for first 5 clients): **£600–£1,200** (UK) or **$750–$1,500** (US)
  - Risk-reversal hook: *"50% upfront, 50% only after your site scores 90+ on Google PageSpeed."*
- [ ] **Monthly Retainer (Recurring):**
  - **£400–£800/mo** or **$500–$1,000/mo**
  - Includes: Local SEO, Google Business Profile updates, new treatment/city landing pages, AI-search schema upkeep, and monthly GSC traffic/booking report.

### 1.3 Set Up Payments & Legal (Poland JDG -> UK/US)
- [ ] **UK Payments:** Use your existing **GBP account** (or Wise Business GBP for a local UK sort code & account number so clinics pay via free domestic transfer).
- [ ] **US Payments:** Open a **Wise Business** or **Revolut Business** USD account (gives you US routing/account numbers for ACH) + optional **Stripe** account for card payments.
- [ ] **Polish JDG Invoicing:** Ask your Polish accountant (*księgowa*) once for the exact invoice template/wording for B2B service exports outside Poland (UK & US).
- [ ] **Booking Calendar:** Create a free **Cal.com** account for 15-minute discovery calls.
- [ ] **1-Page Contract:** Prepare a simple 1-page Scope of Work PDF (deliverables, price, 50/50 payment terms, 10–14 day turnaround).

### 1.4 Build & Launch Your Agency Website (Astro + Cloudflare Pages)
Keep it to **1–3 pages max**. Launch fast—don't polish for a week.
- [ ] **Hero Section:** *"We Help UK & US Private Medical Clinics Book More High-Value Consultations with Sub-Second Websites, SEO & AI Search."* + CTA button (*"Get Your Free Speed & AI-Search Audit"*).
- [ ] **Problem Section:** Explain why slow sites (30–45/100 PSI mobile score) and missing `MedicalClinic` / `Physician` schema lose high-value private patients to competitors on Google and ChatGPT.
- [ ] **3 Service Cards:**
  1. High-Converting Clinic Websites (Astro + Cloudflare, 95+ speed)
  2. Local Medical SEO & Google Maps
  3. GEO / AI-Search Optimization (appear in ChatGPT, Perplexity, Google AI Overviews)
- [ ] **Proof Section (Demo Case Study):** Pick 1 slow specialist clinic, rebuild a clean demo homepage in Astro (anonymized, e.g., *"Harley Street Dermatology Demo"*), and show a screenshot comparing **34/100 -> 99/100** on Google PSI.
- [ ] **Deploy** to **Cloudflare Pages** (free).

---

## Phase 2: Outreach Email & Automated Audit System (Days 3–5)

### 2.1 Set Up Cold Email Safely (~$7/mo)
- [ ] Create **1 Google Workspace inbox** on your **outreach domain** (e.g., `firstname@get[yourname].com`).
- [ ] Add **SPF, DKIM, and DMARC** records in Cloudflare DNS so emails don't go to spam.
- [ ] Start **warming up** the inbox for **10–14 days** (start at 5 emails/day to friends/other inboxes or a cheap warm-up tool, slowly increasing to max 25–30/day).
- [ ] *Do not wait for email warm-up to start outreach—start Sendler (LinkedIn) immediately in Phase 3.*

### 2.2 Build Your Target Lead List (300–500 Clinics)
- [ ] **Who to target:**
  - *Titles:* Clinic Director, Managing Partner, Practice Manager, Medical Director / Founder, Head of Growth (especially 2–8 location specialist groups).
  - *Best sub-niches:* Private Dermatology, LASIK / Ophthalmology, Hair Restoration, Fertility, Private Orthopedics, Sports/MSK Physio, Private GP.
  - *Best signal:* Clinics with **40+ Google reviews** (proof they have real patient volume) + an **outdated/slow 2012–2018 website**.
- [ ] **Where to pull leads cheaply:**
  - **Sendler.ai's built-in B2B database** (included in your access).
  - **Google Maps** searches (e.g., `"private dermatology clinic London"`, `"LASIK eye clinic Austin TX"`, `"hair transplant clinic Manchester"`).
- [ ] Save everything in a clean CSV (`clinic_name`, `first_name`, `role`, `email`, `linkedin_url`, `website_url`, `specialty`, `city`, `country`).

### 2.3 Build the Automated PSI + SEO/GEO Audit Script (Replaces Loom)
Create a lightweight script (Node.js or Python—we can build this together in this folder) that loops through your CSV and checks every clinic automatically:
- [ ] **Call Google PageSpeed Insights (PSI) API** (free API key from Google Cloud Console):
  - Mobile Performance Score (`0–100`)
  - Largest Contentful Paint / Load Time (`LCP` in seconds)
  - SEO Score (`0–100`)
- [ ] **Run automated HTML / GEO checks:**
  - Checks for `MedicalClinic` / `Physician` / `MedicalBusiness` JSON-LD schema
  - Checks for `FAQPage` schema (important for AI search/GEO)
  - Checks for HTTPS, mobile viewport tag, `sitemap.xml`, and clear consultation booking CTA
- [ ] **Generate two outputs automatically:**
  1. **Enriched CSV** ready to upload into Sendler and Gmail (`psi_score`, `load_time`, `missing_schema`, `human_observation`, `treatment`, `audit_url`).
  2. **JSON data for Astro dynamic route** (`/audit/[slug]`) so your website automatically hosts a live 1-page breakdown for every prospect (e.g., `youragency.com/audit/harley-derm-london`) at **$0 cost**.

---

## Phase 3: Launch Automated Outreach (Days 6–21)

### The "Real Person" Rules (Why Most Agency Outreach Gets Ignored)
Clinic directors get generic emails every day saying *"I ran a quick audit on your website and found 3 errors..."* To sound like an actual human while still running an automated system:
- **Never sound like an agency pitch:** No *"I help medical practices scale..."*, no *"Dear Sir/Madam"*, no fake compliments (*"Love what you're doing!"*).
- **No links in the very first message:** Dropping an audit link or calendar link in Message #1 screams automation and hurts spam/deliverability. **Ask permission first**, then send the link once they reply.
- **Pick ONE real observation, not a checklist:** Your PSI/GEO script picks the single most obvious issue for each clinic (`slow_mobile`, `missing_ai_schema`, or `buried_booking`) and outputs **one short human sentence** about it.
- **2–4 sentences max:** Clinic directors and doctors read between patients on their phone. Write like a peer texting a quick note, not a marketing brochure.

### 3.1 Channel 1 — Sendler.ai (LinkedIn) — Start Day 6
Configure a conservative daily schedule in Sendler (~15–20 connection requests/day per account):
- [ ] **Step 1 (Day 1):** Profile View + Like 1 recent post (if they have one).
- [ ] **Step 2 (Day 2):** Connection Request — **leave it blank** (blank requests usually get higher acceptance than pitchy notes). If you add a note, keep it casual and non-salesy:
  > *"Hey {{FirstName}}, came across {{ClinicName}} while looking at practices in {{City}} — happy to connect."*
- [ ] **Step 3 (1–2 days after acceptance):** Short, human DM (no link yet, no jargon):
  > *"Thanks for connecting {{FirstName}}. Quick random question — was looking at {{ClinicName}}'s site on my phone earlier and noticed {{Human_Observation}}.*
  > *Jotted down a quick 1-page note on what's causing it if you want me to drop the link here? Totally fine if not."*

  *Examples of `{{Human_Observation}}` generated automatically by your audit script:*
  - If load time > 4.5s: *"the mobile page took about {{Load_Time}}s to load before the booking button showed up"*
  - If missing MedicalClinic/FAQ schema: *"Google and ChatGPT aren't picking up your treatment pages properly when people search locally in {{City}}"*
  - If no clear mobile booking CTA: *"it took a few taps just to find where a new patient actually books a consult on mobile"*

- [ ] **Step 4 (4 days later, only if no reply):** Casual bump + drop the link softly (or send a short 12-second casual Sendler voice note):
  > *"Hey {{FirstName}}, didn't want to leave it hanging so here's that 1-page note I mentioned for {{ClinicName}}: {{Audit_Link}} — no pitch, just figured your team might want it."*

### 3.2 Channel 2 — Gmail / Cold Email — Start Once Warmed Up
Send **20–30 plain-text emails/day max** from your outreach inbox (rotate 2–3 wording variations so every email isn't identical).
- [ ] **Subject lines (short, lowercase/casual like a real person):**
  - `{{ClinicName}} on mobile`
  - `quick question about {{ClinicName}}`
  - `{{FirstName}} - {{Treatment}} page`
- [ ] **Email 1 (Plain text, no links, no images, 3 sentences):**
  ```text
  Hey {{FirstName}},

  Was checking out {{ClinicName}} in {{City}} — saw you've got solid reviews, though when I opened your site on my phone {{Human_Observation}}.

  I jotted down the exact 2–3 fixes (mostly speed + how Google/ChatGPT reads your {{Treatment}} pages). Mind if I send the link over?

  Thanks,
  [Your Name]
  [Your Agency Name]
  ```
- [ ] **Email 2 (3–4 days later, same thread — only here do you send the link):**
  ```text
  Hey {{FirstName}}, figured it's easier if I just drop it here — made a quick 1-page breakdown for {{ClinicName}}: {{Audit_Link}}

  If you want, happy to fix those first-load issues for you guys or walk through it in 10 mins. If you're already sorted with an agency, just let me know and I won't bug you again.

  [Your Name]
  ```

*(Compliance note: Include your business/JDG info and opt-out line in US/UK B2B emails, and stick to corporate clinic domains rather than personal `@gmail.com` addresses.)*

---

## Phase 4: Close & Deliver Your First 5 Clients

### 4.1 The 15-Minute Discovery Call (No Hard Selling)
- [ ] **Step 1 — Listen (5 min):** Ask *"Which treatments do you want more patients for right now?"* and *"Where do most new patients come from today?"*
- [ ] **Step 2 — Show, Don't Tell (5 min):** Share your screen on their **live Audit Page**, then show your **99/100 Astro clinic demo**. Let the speed difference sell itself.
- [ ] **Step 3 — Offer (5 min):** Present the Founding Practice Rate + 90+ PSI guarantee. Send the 1-page agreement + 50% deposit invoice right after the call.

### 4.2 Client Delivery Checklist (Using Astro + Cloudflare + PSI + GSC)
Once they pay the 50% deposit:
- [ ] Request access to their **Google Search Console (GSC)**, **Google Analytics (GA4)**, **Google Business Profile**, and **Domain DNS**.
- [ ] **Before touching anything:** Export all existing indexed URLs & top keywords from **GSC** so you keep rankings intact and set up **301 redirects** in Cloudflare (`_redirects`) for any changed URLs.
- [ ] Build the new site in **Astro**:
  - Dedicated pages for every high-ticket treatment/procedure (e.g., `LASIK`, `Cataract Surgery`, `Acne Scar Laser`, `FUE Hair Transplant`, `PRP / Joint Injections`) + `[City]` SEO targeting.
  - Sticky mobile "Book Consultation" / "Call Clinic" buttons (keep intake forms simple—avoid collecting sensitive medical history/PHI directly in marketing forms to stay clean with UK GDPR / US HIPAA).
  - Full JSON-LD Schema (`MedicalClinic`, `Physician`, `MedicalProcedure`, `FAQPage`) for **SEO + GEO**.
  - Clear FAQ sections written in natural Q&A format so AI engines cite the clinic and its doctors.
- [ ] Deploy to **Cloudflare Pages**, point their domain, and verify HTTPS.
- [ ] Submit the new `sitemap.xml` in **GSC**, request indexing on core pages, and run **PSI** to confirm **95–100/100**.
- [ ] Collect the final 50% payment + ask for a short testimonial + pitch the monthly SEO/GEO retainer.

---

## Lean Budget Summary

| Item | Estimated Cost |
| :--- | :--- |
| Main `.com` + 1 Outreach domain (Cloudflare) | ~$20 / year |
| 1 Google Workspace inbox (outreach domain) | ~$7 / month |
| Astro + Cloudflare Pages hosting | $0 |
| Google PSI API + GSC | $0 |
| Cal.com + Wise/Revolut Business | $0 |
| Sendler.ai | Already owned |
| **Total to start** | **~$27** |

---

## Weekly Milestones (Target: 5 Clients in 30 Days)
- [ ] **Week 1:** Name, domains, JDG billing ready, Astro agency site live, 300–500 leads scraped, email warm-up started, PSI/GEO audit script built.
- [ ] **Week 2:** Audit pages live on Cloudflare, Sendler LinkedIn campaigns running daily, first replies & discovery calls booked.
- [ ] **Week 3:** Gmail outreach added alongside Sendler, first 1–2 Founding Clients closed & delivered fast.
- [ ] **Week 4:** Use first client's 99/100 PSI score as real proof in outreach -> close clients 3, 4, and 5.
