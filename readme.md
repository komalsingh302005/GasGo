# 🔥 GasGo - LPG Cylinder Booking System

## 📝 Project Overview

**GasGo** is a full-stack web application that modernizes the LPG cylinder booking process. It provides a seamless platform for customers to order gas cylinders online and enables administrators to manage bookings efficiently through a dedicated admin panel.

## 🌐 Live Demo

**🚀 Deployed Application**: [https://gasgo-c04b0.web.app](https://gasgo-c04b0.web.app)

### 🔐 Test Credentials

**Customer Account:**
- Email: `user@demo.com`
- Password: `demo123`

**Admin Account:**
- Email: `admin@demo.com`
- Password: `demo123`

---

## 💡 What is GasGo?

GasGo is an online LPG cylinder booking platform that bridges the gap between customers and gas distributors. The application eliminates the need for traditional phone-based bookings by providing:

- **For Customers**: A user-friendly interface to book cylinders, choose delivery dates, select payment methods, and track order status
- **For Administrators**: A comprehensive dashboard to manage all bookings, approve/reject orders, monitor revenue, and view customer analytics

The system ensures transparency, convenience, and efficiency in the cylinder delivery process.

---

## ⚙️ How It Works

### 🔄 Customer Flow

1. **Registration/Login**
   - New users register with email and password
   - Existing users login to access their dashboard
   - Firebase Authentication ensures secure access

2. **Browse & Select**
   - Choose from three cylinder types:
     - 5 KG (₹485) - For small families
     - 14.2 KG (₹803) - Most popular choice
     - 19 KG (₹1,693) - Commercial use
   
3. **Book Cylinder**
   - Enter delivery address and preferred date
   - Add contact number and special instructions
   - Select payment method (COD/UPI/Paytm)

4. **Track Order**
   - View booking status (Pending/Approved/Delivered)
   - Check booking history
   - Monitor total spending

### 🔄 Admin Flow

1. **Login to Admin Panel**
   - Secure admin authentication
   - Access comprehensive dashboard

2. **Manage Bookings**
   - View all customer booking requests
   - Approve or reject pending orders
   - Track delivery status

3. **Monitor Analytics**
   - Total bookings count
   - Pending approvals
   - Total revenue generated
   - Active users count

4. **User Management**
   - View all registered customers
   - Check customer booking history
   - Monitor user spending patterns

---

## 🛠️ Technologies Used

### Frontend Technologies

**HTML5**
- Semantic markup for better SEO
- Modern HTML structure
- Form validation attributes
- Accessible elements

**CSS3**
- Custom properties (CSS variables) for theming
- CSS Grid for complex layouts
- Flexbox for component alignment
- Gradient backgrounds and animations
- Media queries for responsive design
- Smooth transitions and hover effects

**JavaScript (ES6+)**
- Modular code structure with ES6 imports
- Async/Await for asynchronous operations
- Arrow functions and template literals
- Event handling and DOM manipulation
- Form validation and error handling

### Backend Technologies

**Firebase Platform**

1. **Firebase Authentication**
   - Email/password authentication
   - User session management
   - Secure login/logout functionality
   - Role-based access (User/Admin)

2. **Cloud Firestore (NoSQL Database)**
   - Real-time data synchronization
   - Collections: `users` and `bookings`
   - Query operations (where, orderBy)
   - Serverless architecture
   - Automatic scaling

3. **Firebase Hosting**
   - Fast global CDN
   - Automatic SSL/HTTPS
   - Single command deployment
   - Custom domain support

### Development Tools

- **Git & GitHub** - Version control and collaboration
- **Firebase CLI** - Deployment and management
- **Chrome DevTools** - Debugging and testing
- **VS Code** - Code editor

---

## ✨ Key Features

### 👤 Customer Features
✅ User registration and secure login  
✅ Interactive cylinder selection (5kg, 14.2kg, 19kg)  
✅ Delivery address and date selection  
✅ Multiple payment options (COD, UPI, Paytm)  
✅ Real-time order status tracking  
✅ Booking history with order details  
✅ Profile management and updates  
✅ Order statistics dashboard  
✅ Mobile-responsive design  

### ⚙️ Admin Features
✅ Secure admin authentication  
✅ Comprehensive analytics dashboard  
✅ View all customer bookings  
✅ Approve/reject booking requests  
✅ User management system  
✅ Revenue tracking  
✅ Real-time data updates  
✅ Booking status management  

### 🎨 Design Features
✅ Modern gradient-based UI  
✅ Smooth animations and transitions  
✅ Fully responsive (Mobile to Desktop)  
✅ Intuitive navigation  
✅ Clean and professional layout  
✅ Interactive hover effects  
✅ Loading states and feedback  

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────┐
│                  User Interface                  │
│         (HTML + CSS + JavaScript)                │
└─────────────────┬───────────────────────────────┘
                  │
                  ├── Authentication Requests
                  ├── Data Read/Write Operations
                  └── Real-time Updates
                  │
┌─────────────────▼───────────────────────────────┐
│              Firebase Services                   │
│  ┌──────────────┐  ┌─────────────────────────┐ │
│  │ Auth Service │  │  Firestore Database     │ │
│  │ - Login      │  │  - users collection     │ │
│  │ - Register   │  │  - bookings collection  │ │
│  │ - Session    │  │  - Real-time sync       │ │
│  └──────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

---

## 📊 Database Structure

### Users Collection
```javascript
{
  uid: "unique_user_id",
  email: "user@example.com",
  firstName: "John",
  lastName: "Doe",
  phone: "+91 98765 43210",
  address: "House No. 123, Street Name...",
  userType: "user" | "admin",
  totalBookings: 5,
  totalSpent: 4015,
  createdAt: timestamp
}
```

### Bookings Collection
```javascript
{
  id: "unique_booking_id",
  userId: "user_uid",
  userName: "John Doe",
  userEmail: "user@example.com",
  cylinderType: "14.2kg",
  amount: 803,
  paymentMethod: "cod" | "upi" | "paytm",
  deliveryAddress: "Full address...",
  deliveryDate: "2026-01-15",
  contactPhone: "+91 98765 43210",
  specialInstructions: "Ring doorbell twice",
  status: "pending" | "approved" | "rejected" | "delivered",
  createdAt: timestamp
}
```


## 🙏 Acknowledgments

I would like to express my sincere gratitude to:

- **My Course Instructor** for providing guidance and support throughout the project development
- **Firebase Team** at Google for providing an excellent backend platform with comprehensive documentation
- **MDN Web Docs** and **Stack Overflow Community** for technical resources and solutions
- **My College/University** for providing the opportunity to work on this practical project
- **Family and Friends** for their continuous encouragement and support

---

## 📄 Declaration

This project has been developed as part of my academic coursework. All the code and design work presented here is my original work, created with the help of online resources and documentation.


**🔥 GasGo - Fast, Safe & Reliable LPG Delivery**

Built by Komal Singh | January 2026

**⭐ Thank you for reviewing this project!**

</div>