# Multi-page source audit

The original site’s [homepage](https://www.paediatrictrainingsolutions.co.uk/) links to About Us, Training Courses, Clinical Consultancy and Contact Us. Book Training leads to Contact Us. Its [About Us page](https://www.paediatrictrainingsolutions.co.uk/about-us) covers the company’s purpose, mission, vision, founder, clinical expertise and the organisations it supports. It links readers to the training catalogue and consultancy page.

| Original destination | Gap in the redesign | Updated route |
| --- | --- | --- |
| Home | The About block focused on the founder | `/` now introduces the company and links to About Us |
| About Us | A founder profile with selected trust and values content | `/about-us` now covers company background, purpose, services, audiences, values and the founder |
| Training Courses | All 21 titles appeared, but 16 led to the enquiry section and four of the five detail pages were previews | `/training` now links to a local detail page for each course |
| Clinical Consultancy | A homepage section with four service areas | `/clinical-consultancy` now explains the topics from the original consultancy page and links to contact |
| Contact Us | A homepage form and email link | `/contact` now offers the same form and business email as a dedicated destination |

The [original training catalogue](https://www.paediatrictrainingsolutions.co.uk/training) linked to 21 course pages. All 21 were accessible for review. Twenty local detail pages use concise descriptions drawn from the original course pages and link back to the full source information. The existing Medication Management detail is retained at `/medication-management`. Training cards and navigation retain their established local routes. Subject titles and their original slugs are recorded in the course data.

The original [consultancy page](https://www.paediatrictrainingsolutions.co.uk/clinical-consultancy) and [contact page](https://www.paediatrictrainingsolutions.co.uk/contact) were accessible by direct request. The original contact form differs from the redesign’s demonstration form. The redesign retains its existing email address and demonstration submission behaviour. The logo, founder portrait and healthcare imagery are from existing first-party site assets, with source URLs recorded in [the asset manifest](asset-manifest.json).

The original sitemap returned a verification challenge, so this audit covers the visible navigation, calls to action and catalogue links. It cannot confirm unlinked original pages. Some original footer links lead to external social profiles. Those remain outside the redesigned navigation scope.

The redesigned sitemap lists 26 canonical pages on the existing Vercel hostname. The preview retains its existing noindex setting.
