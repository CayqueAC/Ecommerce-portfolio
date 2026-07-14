Features
1. Security and Authentication
Session Management: Integrated login and registration via NextAuth.js on the server side.

Data Protection: Password encryption using bcrypt hashing.

Two-Factor Authentication (2FA): Custom TOTP implementation using the speakeasy library, enabling QR Code generation and 6-digit token validation in the login flow.

2. Data Architecture and Ecosystem
Relational Modeling: Structured with Prisma and SQLite.

SKU Management: The database supports granular product variations (such as size and color combinations) for precise inventory control.

Multi-Tenant: Native support for multiple sellers operating simultaneously on the same platform.

3. User Experience (E-commerce)
Debounced Global Search: API Route that returns real-time product suggestions with images and prices through a responsive dropdown in the header.

Smart Cart: Persistent cart that groups and isolates items based on their specific variations (colors/sizes).

Discount Engine: Coupon validation (PERCENTAGE or FIXED) directly in the database via Server Actions, with dynamic deduction at checkout.

Wishlist and Reviews: Favorites system synchronized with the server and a 1 to 5-star review system protected by authentication.

Address Management: Complete CRUD for user shipping locations.

4. Administrative Panel (CMS)
Private Dashboard: Routes and interfaces protected by authentication and access control middlewares.

Catalog Management: Graphical interface for creating and editing products and variations.

Batch Import via CSV: Custom parser developed to process spreadsheets, perform data cleaning, ignore incorrect headers, and execute mass insertions into the database using the createMany command.

Tech Stack
Next.js 15 (App Router) - Full-Stack React Framework

React 19 - UI and Client Components

Prisma (v6) - ORM for typed modeling and transactions

SQLite - Relational database

NextAuth.js (v4) - Authentication Management

Bcrypt & Speakeasy - Encryption and 2FA/TOTP

Vanilla CSS (CSS Modules) - Custom "Glassmorphism" styling based on dynamic variables and micro-animations, with no dependency on external CSS frameworks.

How to Run Locally
Follow these instructions to initialize the application in your development environment:

Install dependencies:

Bash
npm install
Synchronize the Database:
This command will create the dev.db SQLite file and generate Prisma types:

Bash
npx prisma db push
npx prisma generate
Configure Environment Variables:
Create a .env file in the project root and add your credentials:

Snippet de código
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL="file:./dev.db"
Start the development server:

Bash
npm run dev
Access the system at http://localhost:3000.

Administrator Access
The development database is automatically populated with an administrator user for immediate access to the CMS and import tools.

Email: admin@portfolio.com

Password: admin123

Developed by Colozzi Cayque
