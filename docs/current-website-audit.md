# Current website audit

Research date: 18 November 2026. Public HTML inspected directly before development; source text snapshots accompany this audit. No production account, hosting or form was accessed.

## 1. Structure and navigation
Wix site: Home, About Us, Training Courses, Clinical Consultancy, Contact Us, with Book Training leading to contact. Catalogue links to individual course pages. The brief's /contact-us returns HTTP 404; the actual navigation uses /contact, which was successfully retrieved.

## 2. Current homepage
Navigation; clinical training/consultancy hero; clinical training introduction and five featured courses; consultancy introduction and four service areas; three values; experience, tailored training, practical competency and flexible delivery; six testimonials; enquiry form; latest-updates images; copyright and C-CAF badge.

## 3. Brand colours and typography
Verified CSS theme: deep purple rgb(74,20,140) #4A148C, purple #6A1B9A, mid-purple #7E57C2, lilacs #E1BEE7, #B39DDB, #D1C4E9, pale #F3E5F5 and white. Original logo has purple lettering and a stethoscope motif. Wix headings use Madefor Display Bold; navigation/body include DIN Next and Helvetica fallbacks. Prototype evolves this with editorial Georgia headings and a system sans body, avoiding unverified font licensing and remote font requests. Primary purple is retained, with a darker plum text shade and restrained pale surfaces.

## 4. Assets
Original logo, hero training image, five course images, consultancy group image, About Us portrait and C-CAF badge downloaded unchanged from public Wix media. See asset-manifest.json for exact URLs. The About Us image is treated as the source-provided profile image, without independent authentication. Several source images appear heavily processed; no new images or fictional portraits were generated. The original logo is transparent; retain it intact on a light surface. Asset provenance and editorial approval should be confirmed before production.

## 5. Training catalogue
Anaphylaxis Awareness (Benedict's Law); Enteral Feeding; Asthma Awareness; Epilepsy Awareness & Buccal Midazolam; Medication Management; Tracheostomy Training; Oxygen Safety Training; Suction Awareness; BiPAP / CPAP; Paediatric Basic Life Support; Autism Awareness; Sepsis; Communication; Duty of Candour; Equality & Diversity; Mental Capacity; Transition to Adulthood; Professional Boundaries; Record Keeping; Safeguarding Children Level 2; Safeguarding Children Level 3. Full extracted catalogue and links are preserved in source/training.txt and source/training.links.json.

## 6. Consultancy
Homepage: CQC preparation & mock inspections; clinical governance audits & policy development; complex care service development & risk management; interim clinical management & workforce planning frameworks. Consultancy page additionally describes registration support, service improvement, clinical leadership, workforce competency and Regulation 44 visits subject to independent-person eligibility. Prototype features the four homepage areas, preserving adult and children's scope.

## 7. Trust and qualifications
28+ years nursing experience; Registered Nurse (Child); prior senior NHS Matron, Clinical Director and Registered Manager roles. Founder individually C-CAF accredited; source badge reads membership #100173. This is individual consultant accreditation, not a CQC endorsement or course accreditation. Practical competency assessment/sign-off is conditional, not included in every course.

## 8. Testimonials
Six unattributed testimonials appear on home, dated August or October 2026. Select three complete verbatim testimonials: broad clinical expertise (October), enteral feeding training (August), training quality/confidence (August). No invented client names, rating widgets, logos or attribution. Original quotes retained in source/home.txt.

## 9. Contact
info@paediatrictrainingsolutions.co.uk. Required first name, last name, email, call-back Yes/No and enquiry; optional telephone. Source form is Wix-based. Prototype form is entirely in memory, makes no submission request, and clears entered values after its labelled demonstration state. No address or telephone number is invented. No legal links were found in inspected navigation/footer; legal pages need owner review in Phase 2.

## 10. Content and usability issues
The contact path in the brief is obsolete. Web search served an archived medication page while direct retrieval returned a revised live page; use the live version. Some About Us purpose/mission wording and the homepage expertise introduction focus only on paediatrics, despite the broader adult-services positioning. Retain the approved broad-scope introduction and flag the inconsistency rather than altering clinical meaning. Some testimonials contain source typos; unselected rather than silently repaired. Mixed heading levels, multiple CTA treatments and long text blocks weaken hierarchy. Source images have inconsistent cropping and descriptive alt text.

## 11. Improvement opportunities
Differentiate training discovery from consultancy enquiry immediately. Establish generous spacing, restrained purple, editorial headings and consistent CTAs. Provide a readable five-course grid with locally working course previews, complete catalogue preview and one full detail page. Put conditional competency language beside practical learning. Keep authentic feedback complete and clearly date it. Simplify contact with explicit labels, inline validation and a transparent demo state. Build accessible navigation, reduced-motion support and deliberate small-screen layouts.

## 12. Limitations and review items
No access to business accounts was needed. Direct HTML retrieval succeeded for home/about/training/consultancy/medication/contact; /contact-us failed with 404. Public source claims were verified against the website, not independently credential-checked. Source imagery authenticity, image usage rights, accreditation currency, legal/privacy copy and broader age-range messaging need owner approval for production. Phase 1 remains local and is not connected to email, booking, analytics or production services.
