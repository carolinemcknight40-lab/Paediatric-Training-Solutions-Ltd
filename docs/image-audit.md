# Website image audit

Reviewed the redesign’s 26 public pages and its 16 starting image files. Checked byte identity with SHA-256, screened for visual similarity with a 64-bit difference hash, and reviewed the resulting matches and image placements. Also reviewed candidate images from the original site.

| Finding | Change |
| --- | --- |
| The company demonstration photo appeared in the homepage hero, homepage training overview and About Us introduction. | Kept the hero photo. The training overview now uses a UK clinical simulation photograph and About Us uses a Scottish ambulance training photograph. |
| Caroline’s portrait appeared in the homepage About teaser and the founder profile. | Kept the original portrait in the founder profile. The teaser now uses a UK paramedic training photograph. |
| The group discussion image appeared on the homepage and the Clinical Consultancy page. | Kept the homepage image. The dedicated page now shows a licensed UK hospital staff discussion. |
| The redesigned catalogue reused pictograms across courses. The original site also repeats artwork for Duty of Candour and Mental Capacity, and for Safeguarding Levels 2 and 3. | The 21 courses each have their own subject-specific visual. Five use existing custom equipment illustrations and sixteen use distinct vector pictograms. Catalogue and detail views intentionally use the same visual for a given course. |
| No byte-identical files. Two similar pairs were flagged. | The old Medication Management raster files (`home-5.jpg` and `medication-management-1.jpeg`) were unused and both removed. The two similar injector/syringe illustrations represent different devices and were retained. |
| Four other original course rasters and a retired card component were unused. | Removed those files and the component after checking application and test references. Historical source references remain in the asset manifest. |
| Shared logo and accreditation branding repeat across routes. Contact has no separate editorial photograph. | Retained both original brand assets and the Contact page’s existing image treatment. |

The four new editorial photographs document UK healthcare or UK simulation training. Sources, reuse terms and modifications are recorded in [photo credits](../public/image-credits.txt). They are served locally as resized WebP files with descriptive alt text, responsive sizes and lazy loading. Existing image containers and styling remain in place. Branding and Caroline’s portrait are kept as supplied. A full set of clinically appropriate, verifiably licensed UK course photographs was unavailable, so the course visuals are explicitly illustrations. Replace them with approved course photography if Caroline supplies it.
