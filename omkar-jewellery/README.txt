OMKAR JEWELLERY WEBSITE
=======================

REQUIREMENTS
------------
1. Install Node.js (LTS version) from https://nodejs.org/
2. Extract this ZIP folder.
3. Open the extracted "omkar-jewellery" folder in VS Code.
4. Open Terminal > New Terminal.

RUN THE WEBSITE
---------------
Run these commands one by one:

npm install
npm run dev

Open the local address printed in the terminal (usually http://localhost:5173).

BEFORE PUBLISHING
-----------------
1. Open src/App.jsx.
2. Find: const WHATSAPP_NUMBER = "91XXXXXXXXXX";
3. Replace it with the business WhatsApp number, including country code 91,
   without a plus sign or spaces. Example format: 919876543210.
4. Replace sample catalogue photos with actual OMKAR jewellery photos.
5. Update product names and design IDs to match actual stock.
6. Add the showroom address and other verified business details.

NOTES
-----
- This is the first frontend version.
- Product images are sample external image URLs and need internet access.
- Product names/design IDs are demo entries, not actual stock records.
- There is no live inventory database or admin login yet.
- Do not publish placeholder contact details.
- To test a production build, run: npm run build
