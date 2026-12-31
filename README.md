# Inviso Bags and Packaging website

React, Vite and Tailwind CSS. Every page is saved as ready-made HTML, so it loads fast and search engines can read it.

    npm install
    npm run dev      # work on the site locally
    npm run build    # creates the finished site in dist/

## Put it online (Vercel)
1. Upload this folder to a GitHub repository.
2. In Vercel choose Add New > Project and select the repository. Vite is detected automatically.
3. With your own domain, add an environment variable SITE_URL, for example https://www.yourdomain.com, then redeploy.
   This writes the correct address into the sitemap and search tags.

## What to edit
| To change | Edit |
| --- | --- |
| Phone, email, WhatsApp | src/data/site.js |
| Enquiry form delivery | src/data/site.js (instructions are in the file) |
| Products, specifications, MOQ | src/data/products.js |
| Category text and search titles | src/data/categories.js |
| FAQs | src/data/faqs.js |
| Founder biography | src/data/founder.js (set verified: true once approved) |
| Logo | src/assets/site/logo.png, plus favicon.png and apple-touch-icon.png in public |
| Founder portrait | src/assets/site/darshan-shah-founder.webp and the -560 copy |
| Product photos | src/assets/products/<product-slug>/<product-slug>-01.webp, -02.webp ... (jpg and png also work) |
| Buyer questions on category pages | src/data/guides.js |
| Google Search Console code | googleVerification in src/data/site.js |
| Small photo versions | src/assets/thumbs/<product-slug>/ (480 px wide, same file name, optional) |
| Colours and fonts | top of src/index.css |

## Blog
Articles are in content/blog, one file each. The `date` at the top decides when it appears (India time).
A daily GitHub job (.github/workflows/publish-blog.yml, about 9 am) publishes whatever is due. To run it by hand: GitHub > Actions > Publish scheduled blog posts > Run workflow.
To see every article before its date: `BLOG_DATE=2027-12-31 npm run dev`
