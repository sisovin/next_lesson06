# **Next.js Lesson 06 - Advanced Features Implementation**

This guide provides comprehensive details on implementing advanced features in Next.js, including authentication, API routes, state management, middleware, data fetching, and performance optimization.

---

## **🚀 Step-by-Step Guide: Next.js `next_lesson06` Project**  

### **✅ Features Covered**

- **Project Setup** (Creating a Next.js Project)
- **Data Fetching** (Server-side & Client-side)
- **Authentication** (NextAuth.js)
- **API Routes** (`/api/*`)
- **State Management** (Context API)
- **Middleware** (Route Protection)

---

## **📑 Table of Contents**

1. [Project Foundation](#project-foundation)
2. [Authentication Setup](#authentication-setup)
3. [Core Features Implementation](#core-features-implementation)
4. [Advanced Topics](#advanced-topics)
5. [Project Setup](#project-setup)
6. [Project Structure](#project-structure)
7. [Key Features](#key-features-to-implement)
8. [Code Implementation Steps](#code-implementation-steps)
9. [Understanding Data Fetching](#understanding-data-fetching)
10. [State Management](#state-management)

---

## **1️⃣ Project Foundation**

- **Project Setup and Installation**
- **Environment Configuration**
- **Project Structure Overview**

---

## **2️⃣ Authentication Setup**

Generate a **NEXTAUTH_SECRET** key:

```powershell
[System.Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

Add the following to your `.env` file:

```env
NEXTAUTH_SECRET="your-generated-base64-secret"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
NEXTAUTH_URL="http://localhost:3000"
```

---

## **3️⃣ Core Features Implementation**

### **Authentication (NextAuth.js)**

- Google OAuth Setup
- Protected Routes
- Session Management

### **Data Fetching**

- Server-Side Rendering (SSR)
- Static Site Generation (SSG)
- Incremental Static Regeneration (ISR)
- Client-Side Fetching

### **Middleware**

- Route Protection
- Authentication Checks
- Custom Middleware Logic

### **API Routes**

- REST API Endpoints
- API Route Protection
- Error Handling

### **State Management**

- Context API Setup
- Global State Management
- State Persistence

---

## **4️⃣ Advanced Topics**

- TypeScript Integration
- Performance Optimization
- Error Boundaries
- Loading States
- SEO Optimization

---

## **📌 Project Setup**

```bash
mkdir next_lesson06
cd next_lesson06
npx create-next-app@latest ./ --use-npm
```

---

## **📁 Project Structure**

```
next_lesson06/
│── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.js
│   │   ├── register/
│   │   │   └── page.js
│   │   └── layout.js
│   ├── (protected)/
│   │   ├── dashboard/
│   │   │   └── page.js
│   │   ├── profile/
│   │   │   └── page.js
│   │   └── layout.js
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.js
│   │   └── user/
│   │       └── route.js
│   ├── layout.js
│   └── page.js
├── components/
│   ├── auth/
│   │   ├── LoginForm.js
│   │   └── RegisterForm.js
│   ├── common/
│   │   ├── Navbar.js
│   │   └── Loading.js
│   └── providers/
│       └── AuthProvider.js
├── lib/
│   ├── auth.js
│   └── utils.js
├── public/
│   └── assets/
│       └── images/
├── styles/
│   └── globals.css
├── middleware.js
├── next.config.js
├── package.json
└── .env
```

---

## **🔑 Key Features to Implement**

### 1️⃣ **Data Fetching**

- **Server-Side Rendering (SSR)**
- **Static Site Generation (SSG)**
- **Client-Side Fetching**

### 2️⃣ **Authentication**

- **NextAuth.js Setup**
- **Google Authentication**
- **Protected Routes**

### 3️⃣ **API Routes**

- **Custom backend APIs in `/app/api/`**
- **User management endpoints**
- **Authentication endpoints**

### 4️⃣ **State Management**

- **React Context API**
- **Global Authentication State**
- **Session Management**

### 5️⃣ **Middleware**

- **Route Protection**
- **Authentication Checks**
- **Request/Response Handling**

---

## **🛠 Code Implementation Steps**

### **1️⃣ Install Dependencies**

```bash
npm install next-auth
```

---

### **2️⃣ Setup Authentication**

📌 **Create `app/api/auth/route.js`**

```javascript
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

---

### **3️⃣ Create Protected Routes**

📌 **Create `middleware.js`**

```javascript
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = { matcher: ["/dashboard", "/profile"] };
```

---

## **🛠 Understanding Data Fetching in Next.js**

### **1️⃣ Server-Side Rendering (SSR)**

```javascript
async function DashboardPage() {
  const response = await fetch('https://api.example.com/data', {
    cache: 'no-store' // SSR: Fetch fresh data on each request
  });
  const data = await response.json();

  return (
    <div className="p-4">
      <h1>Dashboard</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}
```

---

### **2️⃣ Static Site Generation (SSG)**

```javascript
async function BlogPage() {
  const response = await fetch('https://api.example.com/posts', {
    cache: 'force-cache' // SSG: Data fetched at build time
  });
  const posts = await response.json();

  return (
    <div className="p-4">
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </div>
  );
}
```

---

### **3️⃣ Incremental Static Regeneration (ISR)**

```javascript
async function ProductsPage() {
  const response = await fetch('https://api.example.com/products', {
    next: { revalidate: 3600 } // ISR: Revalidate data every hour
  });
  const products = await response.json();

  return (
    <div className="p-4">
      <h1>Products</h1>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## Author

**[Chieng Sisovin](https://github.com/sisovin)**

## GitHub Integration Steps

1. **Initialize Git Repository:**

   ```sh
   git init
   ```

2. **Add Remote Repository:**

   ```sh
   git remote add origin https://github.com/sisovin/next_lesson06.git
   ```

3. **Commit and Push Changes:**

   ```sh
   git add .
   git commit -m "Initial commit the next_lesson06"
   git push -u origin main
   ```

## License

This project is open source and available under the MIT license.
