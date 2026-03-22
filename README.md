# DigiKIT - E-commerce Platform

A modern, full-featured e-commerce website built with **Next.js 15**, featuring a clean design and robust functionality. This project demonstrates a complete e-commerce solution with user authentication, product management, and order processing.

## 🚀 Features

- **User Authentication** - Secure login/register system with JWT
- **Product Management** - Full CRUD operations for products with image uploads
- **Category System** - Organized product categorization with CRUD operations
- **Shopping Cart** - Persistent cart functionality with quantity management
- **Checkout Workflow** - Streamlined checkout process
- **Order Management** - Complete order tracking and status management
- **Admin Dashboard** - Comprehensive admin interface for store management
- **Product Filtering** - Advanced search and category-based filtering
- **Responsive Design** - Mobile-first, modern UI components
- **Image Gallery** - Product image management with lightbox functionality

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: CSS Modules with utility-first approach
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT with bcrypt for password hashing
- **UI Components**: Radix UI, Lucide React icons
- **Form Handling**: React Hook Form with Zod validation
- **Notifications**: Sonner toast notifications
- **Development**: ESLint, Prettier, TypeScript

## 📋 Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd next15
```

### 2. Install Dependencies

```bash
pnpm install
# or
npm install
# or
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```bash
# Database
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-here"
AUTHORIZED_USER="ADMIN"

# Optional: Upload configuration
UPLOAD_DIR="./public/uploads"
```

### 4. Database Setup

Initialize Prisma and create the database:

```bash
# Generate Prisma client
pnpm prisma:gen

# Run database migrations
pnpm prisma:db

# Seed the database with sample data
pnpm seed
```

### 5. Start Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── (client)/         # Client-side routes
│   ├── admin/            # Admin dashboard routes
│   └── api/              # API endpoints
├── components/            # Reusable UI components
├── actions/               # Server actions
├── context/               # React context providers
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
├── styles/                # Global CSS and utilities
└── utils/                 # Helper functions
```

## 🔧 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm seed` - Seed database with sample data
- `pnpm prisma:gen` - Generate Prisma client
- `pnpm prisma:db` - Run database migrations
- `pnpm prisma:reset` - Reset database

## 🗄️ Database Schema

The application uses Prisma with SQLite and includes:

- **Users** - Authentication and profile management
- **Categories** - Product categorization
- **Products** - Product information with images
- **Orders** - Order tracking and status management
- **OrderItems** - Individual items within orders

## 🔐 Authentication

The app implements JWT-based authentication with:

- User registration and login
- Password hashing with bcrypt
- Protected routes for admin functionality
- Session management

## 🛍️ E-commerce Features

### Product Management

- Add, edit, and delete products
- Image upload and gallery management
- Category assignment
- Price and inventory tracking

### Shopping Experience

- Browse products by category
- Search and filter functionality
- Add to cart with quantity selection
- Persistent cart across sessions

### Checkout Process

- Cart review and modification
- Shipping information collection
- Order confirmation and tracking

## 👨‍💼 Admin Features

- **Dashboard** - Overview of store statistics
- **Product Management** - Full CRUD for products
- **Category Management** - Organize product categories
- **Order Management** - Process and track orders
- **User Management** - View registered users

## 🎨 UI/UX Features

- **Responsive Design** - Mobile-first approach
- **Modern Components** - Built with Radix UI primitives
- **Accessibility** - ARIA-compliant components
- **Toast Notifications** - User feedback with Sonner
- **Image Lightbox** - Enhanced product image viewing

## 🚀 Deployment

### Build for Production

```bash
pnpm build
pnpm start
```

### Environment Variables for Production

Ensure all required environment variables are set in your production environment:

- `DATABASE_URL` - Production database connection
- `JWT_SECRET` - Secure JWT signing key
- `AUTHORIZED_USER` - Admin username

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include your environment details and error messages

## 🔮 Future Features

- **Payment Gateway Integration** - Secure payment processing with Stripe/PayPal
- **Email Notifications** - Order confirmations and status updates
- **Advanced Analytics Dashboard** - Sales metrics and customer insights

---

**Built with ❤️ using Next.js 15 and modern web technologies**
