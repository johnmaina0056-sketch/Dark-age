DARK AGE TATTOO STUDIO - STATIC WEBSITE

PAGES
index.html            Home: hero, four service tiles, about, why work with us, offers
tattoos.html          Tattoos: details, styles, pricing, aftercare, FAQ, gallery at the bottom
piercing.html         Piercing: same layout
tattoo-removal.html   Tattoo removal: same layout
cosmetic-tattoos.html Cosmetic tattoos: same layout
book.html             Booking page: opens your Google Form for each service

HOW TO OPEN
Unzip the whole folder first (do not open files from inside the zip), keep the
folders together, then double-click index.html. To put it online, upload the whole
folder to a static host (Netlify Drop, GitHub Pages, Cloudflare Pages, or your host).

1) SET YOUR DETAILS - open js/main.js, top of the file
  EMAIL             your business email. "Get a quote", gift card and join-the-team
                    buttons open the visitor's email app addressed to it.
  FORM_URLS         the Google Form link for tattoos (already set)
Then replace the placeholder address, hours and license number in each .html file
(search for "Tue to Fri" and "[add yours]"). The address 2395 S Texas 6, Houston, TX 77077
is already set. There is no phone number on the site: clients contact you by email..

2) HOW BOOKING WORKS
  Tattoo appointments open your Google Form (embedded on book.html, with a button to
  open it in a new tab). Piercing, removal and cosmetic tattoo inquiries open an email
  addressed to your business email, already filled in with questions for the client.
  In the Google Form: open the Responses tab, tap the three dots and choose "Get email
  notifications for new responses". In Settings > Responses, turn on "Collect email
  addresses" and "Send responders a copy of their response" so clients get a
  confirmation. Make sure the form is set to accept responses and anyone with the link
  can open it.
  To use a Google Form for another service later, paste its link into FORM_URLS in
  js/main.js. Google Form file uploads make people sign in to Google, so clients email
  their photos instead.

ADD YOUR ARTWORK
1. Put photos in images/gallery/ (JPG or WebP, around 1200 px wide if possible).
2. In js/main.js, add a line to the "works" list: file name, title and type
   ("tattoo", "piercing", "removal" or "cosmetic"). Each piece shows in the gallery
   at the bottom of its service page. A gallery with no pieces stays hidden.
   Only list work you made or have permission to show. The piercing photos have the
   faces lightly blurred. Do the same for any new photo of a client's face unless
   they have agreed to be shown.

HERO PHOTO
The photo behind the home page title is images/hero.jpg. Replace it with any
photo of your studio (keep the same file name).

HOME PAGE TILES
The Tattoos and Piercings tiles use your gallery photos. images/services/removal.jpg
and images/services/cosmetic.jpg are the other two tile photos.

ARTISTS AND REVIEWS
Fill the "artists" and "reviews" lists in js/main.js. Each section stays hidden
until it has one entry. Artist portraits go in images/artists/. Add only real reviews.

COLORS
css/style.css, variables at the top of the file.

SEO (GOOGLE) CHECKLIST
Already built in: a keyword-rich title and description on every page, one clear heading
per page, Houston and Texas wording, your address on every page, a map, structured data
(business, services and FAQ), image descriptions, fast loading and a mobile layout.
Do these once the site is online:
 1. Create a free Google Business Profile with the same name, address and email.
    This matters most for "near me" searches. Add your photos and hours there.
 2. Add the site in Google Search Console and request indexing of the home page.
 3. Tell me your web address (domain). I will then add the page links Google asks for:
    canonical tags, a sitemap.xml, the share image and breadcrumb data.
 4. Keep your name, address and email identical everywhere (Google, directories, social pages).
