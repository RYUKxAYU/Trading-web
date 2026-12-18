# Demo Website Testing & Verification Checklist

Use this checklist to verify all pages, interactive components, and static export builds before sharing the preview link with the client.

## 1. Local & Static Build Verification
- [ ] **Dev Server:** `npm run dev` starts cleanly at `http://localhost:3000` with zero console or terminal errors.
- [ ] **Production Static Export:** `npm run build` completes with exit code `0` and generates the `out/` folder with no TypeScript or broken import errors.
- [ ] **Static Preview:** `npx serve out` renders all pages, CSS styles, and icons identically to dev mode.

## 2. Home Page (`/`) Functional Checks
- [ ] **Top Utility Bar:** Displays market hours, phone number, email, and demo SEBI badge clearly on both desktop and mobile.
- [ ] **Sticky Navbar:** Stays pinned on scroll; all anchor links (`#packages`, `#sample-calls`, `#about`, `#testimonials`, `#compliance`) smooth-scroll to the right sections.
- [ ] **Mobile Drawer:** Hamburger menu opens/closes smoothly on `< 768px` viewports and closes automatically after clicking a link.
- [ ] **Hero Lead Form:**
  - [ ] Validates required fields (Name, Email, 10-digit Phone, Package).
  - [ ] Submitting displays the simulated demo confirmation message cleanly.
- [ ] **Packages Grid:**
  - [ ] All 6 MCX packages render properly in a responsive grid (1 col mobile, 2 col tablet, 3 col desktop).
  - [ ] Clicking **"Enquire Now"** on any package opens the lead modal (or scrolls to the form) with that specific package pre-selected.
- [ ] **Sample Calls Section:** Displays illustrative setups with Entry, Target, Stop-Loss, and clear "Illustrative Demo Data" disclaimer.

## 3. Popups & Floating Widgets
- [ ] **Auto Lead Popup Modal:**
  - [ ] Triggers once after ~8 seconds on first visit.
  - [ ] Does **not** re-open on page refresh within the same browser tab (`sessionStorage` check).
  - [ ] Close (`X`) button and clicking outside the backdrop dismiss the modal cleanly.
- [ ] **WhatsApp Floating Button:** Opens `https://wa.me...` with a pre-filled inquiry message in a new tab.
- [ ] **Accessibility Widget:**
  - [ ] Font-size toggle (`Default` / `Large`) scales text without breaking layouts.
  - [ ] High-contrast toggle increases contrast cleanly and resets properly.

## 4. Legal & Compliance Sub-Pages
Verify every footer link loads without a `404` error (especially in `npx serve out`):
- [ ] `/disclaimer` — Market risk disclaimer & disclosures load with shared Header/Footer.
- [ ] `/investor-charter` — Investor charter & complaint board table render cleanly on mobile (horizontal scroll if needed).
- [ ] `/terms` — Terms & Conditions page loads cleanly.
- [ ] `/privacy-refund` — Privacy & Refund Policy page loads cleanly.

## 5. Client Demo Readiness Check
- [ ] Confirm all placeholder details (`ApexBullion Research`, `INH000000000`, dummy phone/address) are clearly marked as demo content.
- [ ] Test layout on mobile viewport (`375px` width) in Chrome DevTools to ensure no horizontal overflow.
