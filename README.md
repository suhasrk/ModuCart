# ModuCart
A modular e-commerce platform built with Angular and Single-SPA. ModuCart delivers a fast, scalable shopping experience by breaking the app into independently deployable microfrontends. Featuring dynamic product views, seamless checkout, and a flexible architecture — it's designed for performance, maintainability, and growth.

## 🏗️ Architecture Overview

ModuCart is built using **Microfrontend Architecture** with Single-SPA as the orchestrator, allowing independent development, deployment, and scaling of different application modules.

## 🛠️ Technology Stack

- **Frontend Framework**: Angular 16.2.16
- **Microfrontend Orchestrator**: Single-SPA
- **CSS Framework**: Tailwind CSS
- **Build Tool**: Angular CLI & Webpack
- **Package Manager**: npm
- **Language**: TypeScript
- **Backend API**: FakeStore API (fakestoreapi.com)

## 📦 Microfrontend Applications and their Responsibilities

### 1. **Root Config** ([Visit GitHub](https://github.com/suhas2393/ModuCart-root-config))
- **Purpose**: Main orchestrator that manages and coordinates all microfrontends
- **Port**: 9000
- **Technology**: Single-SPA root configuration
- **Responsibilities**:
  - Route management across microfrontends
  - Application lifecycle management
  - Shared dependencies coordination

### 2. **Login Page MFE** (`mfe-login-page/`)
- **Purpose**: User authentication and login functionality
- **Port**: 4205
- **Key Features**:
  - User login interface
  - Authentication management
  - ModuCart branding and statement integration
- **Template**: [`login-page.component.html`](code-base/micro-fe/mfe-login-page/src/app/components/login-page/login-page.component.html)
- **Main Component**: [`AppComponent`](code-base/micro-fe/mfe-login-page/src/app/app.component.ts)

### 3. **Header MFE** (`mfe-header/`)
- **Purpose**: Global navigation header with authentication and cart functionality
- **Port**: 4201
- **Key Features**:
  - ModuCart branding and navigation
  - User authentication (Login/Logout)
  - Cart counter with selected products
  - Responsive design with Tailwind CSS
- **Single-SPA Integration**: [`main.single-spa.ts`](code-base/micro-fe/mfe-header/src/main.single-spa.ts)
- **Component**: [`AppComponent`](code-base/micro-fe/mfe-header/src/app/app.component.ts)

### 4. **Product Page MFE** (`mfe-product-page/`)
- **Purpose**: Product listing and browsing functionality
- **Port**: 4202
- **Key Features**:
  - Product list display
  - Product browsing interface
  - Integration with cart system
- **Routing**: [`AppRoutingModule`](code-base/micro-fe/mfe-product-page/src/app/app-routing.module.ts) with ProductListComponent
- **Main Component**: [`AppComponent`](code-base/micro-fe/mfe-product-page/src/app/app.component.ts)

### 5. **Cart Page MFE** (`mfe-cart-page/`)
- **Purpose**: Shopping cart management and checkout functionality
- **Port**: 4203
- **Key Features**:
  - Cart item management
  - Checkout process
  - Product quantity management
- **Components**: [`CartPageComponent`](code-base/micro-fe/mfe-cart-page/src/app/app.module.ts)
- **Main Component**: [`AppComponent`](code-base/micro-fe/mfe-cart-page/src/app/app.component.ts)

### 6. **Product Details Parcel** (`parcel-product-details/`)
- **Purpose**: Detailed product view and information display
- **Port**: 4204
- **Type**: Single-SPA Parcel (can be mounted/unmounted dynamically)
- **Technology**: Angular standalone application

## 🌐 Backend Integration

ModuCart integrates with **FakeStore API** for backend functionality:
- **Base URL**: `https://fakestoreapi.com/`
- **Purpose**: Provides mock e-commerce data for development and demonstration
### API Endpoints Used:
- `GET /products` - Fetch all products
- `GET /products/{id}` - Get product details
- `GET /products/categories` - Get product categories
- `POST /auth/login` - User authentication
- `GET /carts` - Shopping cart operations


## 🚀 Getting Started

### Prerequisites
- Node.js (version compatible with Angular 16.2.16)
- npm package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ModuCart
```

2. **Install dependencies for each microfrontend**
```bash
# In Root Config Repo
npm install

# Header MFE
cd ../micro-fe/mfe-header
npm install

# Product Page MFE
cd ../mfe-product-page
npm install

# Login Page MFE
cd ../mfe-login-page
npm install

# Cart Page MFE
cd ../mfe-cart-page
npm install

# Product Details Parcel
cd ../parcel-product-details
npm install
```

### Development Setup

1. **Start Root Config**
```bash
npm start
```

2. **Start each microfrontend** (in separate terminals)
```bash
# Header MFE
cd code-base/micro-fe/mfe-header
ng serve

# Product Page MFE
cd code-base/micro-fe/mfe-product-page
ng serve

# Login Page MFE
cd code-base/micro-fe/mfe-login-page
ng serve

# Cart Page MFE
cd code-base/micro-fe/mfe-cart-page
ng serve

# Product Details Parcel
cd code-base/micro-fe/parcel-product-details
ng serve
```

## 🔧 Build & Deployment

Each microfrontend can be built independently:

```bash
# For any MFE
ng build

# Build artifacts will be stored in the dist/ directory
```

## 📁 Project Structure

```
ModuCart/
├── README.md
├── code-base/
│   ├── micro-fe/
│   │   ├── mfe-cart-page/          # Shopping cart microfrontend
│   │   ├── mfe-header/             # Navigation header microfrontend
│   │   ├── mfe-login-page/         # Authentication microfrontend
│   │   ├── mfe-product-page/       # Product listing microfrontend
│   │   └── parcel-product-details/ # Product details parcel
│   ├── root-config/                # Single-SPA root configuration
│   └── Screenshots/                # Application screenshots
```

## 🎨 Design System

- **CSS Framework**: Tailwind CSS
- **Design Language**: Modern, clean e-commerce interface
- **Color Scheme**: Teal primary color (`teal-600`)
- **Responsive**: Mobile-first responsive design

## 🔗 Inter-MFE Communication

- **Event-driven**: Custom events for cart management
- **LocalStorage**: Shared state for cart items and authentication tokens
- **URL Navigation**: Single-SPA routing for page transitions

## 📸 Screenshots

This section includes screenshots of different views:
- Login interface
![alt text](./code-base/Screenshots/moduCart-login.png)
- Product listing
![alt text](./code-base/Screenshots/moduCart-product_list.png)
- Product details
![alt text](./code-base/Screenshots/moduCart-product-details.png)
- Cart page view
![alt text](./code-base/Screenshots/moduCart-cart-page.png)