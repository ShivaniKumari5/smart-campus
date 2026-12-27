# 🎓 Campus Management System
🌐 **Live Demo:** [EduSphere – Campus Management System](https://smart-campus-lake.vercel.app/)

📂 **GitHub Repository:** [Smart Campus](https://github.com/ShivaniKumari5/smart-campus)

A web-based **Campus Management System** designed to digitalize and simplify campus activities through a centralized platform. The system helps manage users, events, competitions, resource bookings, complaints, notices, and certificates efficiently.

It provides separate role-based access for Admin, Faculty, and Students, along with an integrated AI-powered chatbot for user assistance.

---

## 🌟 Features

### 👥 1. User Management
- Manage Admin, Faculty, and Student accounts.
- User profile management.
- Role-based access control.
- Secure authentication using JWT.
- Password hashing using Bcrypt.

### 📅 2. Event Management
- Create, update, and manage campus events.
- View event descriptions, dates, times, and venues.
- Manage event registration.
- Track event status.

### 🏆 3. Competition Management
- Create and manage competitions.
- View competition categories and details.
- Register for competitions.
- Manage competition results and positions.

### 🏫 4. Resource Management
- Manage classrooms, laboratories, and equipment.
- Check resource availability.
- Book campus resources.
- Manage booking requests and approval status.

### 📢 5. Complaint Management
- Submit campus-related complaints.
- Track complaint status.
- Assign complaints for resolution.
- Manage administrative remarks and resolution details.

### 📌 6. Notice Management
- Publish campus announcements and notices.
- Manage notice categories.
- Target specific audiences.
- Set publication and expiry dates.

### 🤖 7. AI Chatbot
- Integrated chatbot for user assistance.
- Interactive conversational interface.
- AI-powered responses using OpenAI integration.

---

## 👤 User Roles

| Role | Responsibilities |
|---|---|
| Admin | Manage users, events, competitions, resources, complaints, notices, and certificates. |
| Faculty | Access relevant campus facilities and management features. |
| Student | View events, register for competitions, book resources, submit complaints, and access notices and certificates. |

*Available permissions depend on the role-based authorization implemented in the application.*

---

## 🛠️ Technology Stack

### Frontend
- React.js

### Backend
- Node.js
- Express.js 5

### Database
- MongoDB
- Mongoose (ODM)

### Authentication & Security
- JSON Web Token (JWT)
- Bcrypt for password hashing
- Joi for data validation

### File & Image Management
- Multer for file uploads
- Cloudinary for cloud-based media storage

### Additional Libraries & Services
- Nodemailer for email functionality
- OpenAI API for AI chatbot integration
- CORS for cross-origin resource sharing
- Dotenv for environment variable management

### Deployment
- Vercel – Frontend
- Render – Backend
- MongoDB – Database

---

## 🗄️ Database Structure

The application uses MongoDB with Mongoose for database management.

It consists of the following main collections:

| Collection | Description |
|---|---|
| User | Stores user profiles, roles, and account information. |
| Event | Stores campus event details. |
| Competition | Stores competition information. |
| CompetitionRegistration | Stores competition registration details. |
| Resource | Stores classrooms, laboratories, and equipment. |
| ResourceBooking | Stores resource booking records. |
| Complaint | Stores user complaints and resolution details. |
| Notice | Stores campus notices and announcements. |
| Certificate | Stores issued certificate information. |

---

## 📸 Screenshots

Screenshots of the application will be added here.

### Dashboard
<!-- Add dashboard screenshot -->
![EduSphere Dashboard](screenshots/dashboard.png)

### Login Page
![Login Page](screenshots/login.png) 

### Event Management
![Event Management](screenshots/events.png)

### Competition Management
![Competition Management](screenshots/competitions.png) 

### Resource Booking
![Resource Booking](screenshots/resource-booking.png) 

### Complaint Management
![Complaint Management](screenshots/complaints.png) 

### AI Chatbot
![Chatbot](screenshots/chatbot.png) 

### Notice Management
![Notice Management](screenshots/notices.png) 

### Certificate Management
![Certificates](screenshots/certificates.png) 

### Profile
![profile](screenshots/profile.png) 

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ShivaniKumari5/smart-campus.git
```

### 2. Navigate to the Project Directory

```bash
cd smart-campus
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the required environment variables:

# Server Configuration
PORT=3000

# Database Configuration
DATABASE_URL=your_mongodb_connection_string

# JWT Authentication
JWT_KEY=your_jwt_secret_key
SALT=your_bcrypt_salt_value

# Cloudinary Configuration
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

# Email Configuration
EMAIL=your_email_address
EMAIL_PASSWORD=your_email_app_password

# Groq AI Configuration
GROQ_API_KEY=your_groq_api_key

**Note:** Replace all placeholder values with your actual credentials.
Never upload your `.env` file or expose API keys, passwords, or database credentials on GitHub.

### 5. Start the Backend Server

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 6. Install Frontend Dependencies

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

The frontend and backend should now be running locally.

*Note: Adjust the frontend directory and environment variable names according to your actual project configuration.*

---

## 🚀 Deployment

The project uses the following deployment platforms:

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB |

Production environment variables and API URLs must be configured on the respective platforms.

---

## 🔐 Security

- JWT-based authentication.
- Password hashing using Bcrypt.
- Role-based access control.
- Request validation using Joi.
- Environment variables for sensitive credentials.
- Protected application routes and APIs.

---

## 🔮 Future Enhancements

- Advanced chatbot capabilities.
- Email and real-time notification integration.
- Advanced analytics and reporting.
- Improved mobile responsiveness.
- Additional campus management features.

---

## 👩‍💻 Author

**Shivani Kumari**

GitHub: [ShivaniKumari5](https://github.com/ShivaniKumari5)

---

## 🔗 Project Repository

[Campus Management System – GitHub Repository](https://github.com/ShivaniKumari5/smart-campus)

---

## 📄 License

This project is available for educational and learning purposes. A formal open-source license can be added if required.

---

⭐ If you find this project useful, don't forget to give the repository a star!
