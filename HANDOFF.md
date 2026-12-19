# Leasecrest website: handoff

This site was built from *Leasecrest: Business concept*. The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | Muhammad Kabir, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. (The concept's author, Muhammed Babalola Olawale, is not listed, since the concept doesn't say they are a founder.) The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Domain** | `leasecrest.site` | A registrar check on 14 Dec 2026 showed it **available** at US$1.98 for the first year. It has **not been bought**. Buy it, or give me the domain you will use. It should match the email on your AWS application. |
| **Business email** | `hello@leasecrest.site` | A working value only. It must be a real mailbox on that domain. |
| **Company LinkedIn** | none | The concept could not verify `linkedin.com/company/leasecrest`; it suggests `leasecrest-software` as an alternative. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |
| **Name** | Leasecrest | The concept found no company called Leasecrest, but similar names in property software (LeaseUp, LeaseFriendly). It advises a trademark check. |

## 2. Decisions and checks

- **Not legal advice (most important).** The site says throughout that Leasecrest reports what a lease says and where, and does not interpret the law or advise. The Terms have a "Not legal advice" section, and every demo answer and flag is worded as lease data. Have a lawyer review this, along with the Privacy Policy and the rest of the Terms.
- **The Lagos tenancy bill.** The site says the House of Assembly passed the bill on 4 Dec 2026 and that it awaits the governor's assent, so the Tenancy Law 2011 is still in force (Vanguard, 7 Dec 2026). Its description of the bill comes from Templars' analysis of the 2025 draft, and the site says the final text may differ. The "law change" checks are described as following the **final** text. When the bill is signed, update `BILL` in `src/pages/shared.mjs`.
- **Extraction accuracy.** The site does not claim any accuracy figure. It says accuracy on Nigerian leases, including scans and handwritten amendments, has not been measured yet and will be measured in the pilot. The open questions on `/technology` say the same.
- **Prices.** The concept marks prices as assumptions, and the site says **prices are not set**. Four plans are shown:
  - per lease, for landlords and occupiers (`?plan=portfolio`)
  - portfolio onboarding, a one-off setup (`?plan=onboarding`)
  - lease review, for one-off checks (`?plan=review`)
  - integrations, marked *Roadmap* (`?plan=integration`)
- **AWS status.** The concept's six services are all marked *Proposed*:
  - Textract
  - Bedrock
  - Lambda
  - S3
  - DynamoDB
  - API Gateway

  I added five more, also *Proposed*:
  - Cognito (sign-in and roles)
  - KMS (encryption keys)
  - EventBridge Scheduler (deadline alerts at 90, 60 and 30 days)
  - SES (alert emails)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Commitments not in the concept.** These are labelled on `/security` as design commitments. Confirm you are happy to stand behind them:
  - leases and questions are not used to train AI models
  - originals are never changed, and extracted data always points back to them
  - a person confirms uncertain terms, and deadlines become live alerts only after that
  - lease data, not legal advice
  - roles (viewer, reviewer, administrator), with no shared logins
- **Personal data.** The site promises a review under the Nigeria Data Protection Act 2023 before the first pilot. Leases hold confidential commercial terms and names of signatories and guarantors.
- **Roadmap items.** Accounting exports, integrations with accounting and property-management systems, and other West African markets are all marked *Roadmap*.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 14 Dec 2026, and the site says they describe the market, not Leasecrest:

- **About 201.5%**: the rise in naira terms faced by tenants of dollar-priced prime offices, according to the chairman of a Lagos real estate firm quoted by BusinessDay. The article is from **June 2024**, and the site shows that date.
- **$600–800 per m² a year** for Grade A+ Lagos offices in 2026, with institutional tenants typically asked for two years' rent or more upfront (Fortren & Company report, via Nairametrics, 3 Dec 2026).
- **15–30% more rent-related disputes** reported by property managers across major Nigerian cities in 2025 (Leadership, 25 Dec 2025).
- The tenancy bill's status (Vanguard, 7 Dec 2026) and the draft's content (Templars via Legal 500, Dec 2025), as above.

**Not used:**

- An AllAfrica article the concept cites: it is paywalled, and the visible part is about residential rents.
- Competitor names. The comparison table compares ways of working instead: spreadsheets and PDF folders, general document AI tools, and global lease-management platforms.

**The demo** says on screen that everything in it is fictional:

- a fictional landlord, Ridgeline Estates, with three buildings in Victoria Island, Ikoyi and Ikeja
- five fictional tenants and leases, with invented clause text
- a sample portfolio baseline, and three sample exchange rates (₦1,400, ₦1,550 and ₦1,700 to the dollar) that are not market data
- extracted terms, answers and flags that are pre-set, with no document read and no AI
- alerts and served notices that are simulated

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Leasecrest · www.leasecrest.site · hello@leasecrest.site
- founded 2026 · product in development · no customers · first market Lagos, Nigeria
- AWS services proposed only · prices not set · not legal advice

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
