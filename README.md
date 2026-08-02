# 🚀 Feedback Widget

A feedback widget project with:
- Angular frontend for feedback submission
- Spring Boot backend for feedback persistence and email notification
- PostgreSQL database storage
- Screenshot capture support

## 📌 Features
- Widget UI with feedback type selection
- Submit feedback with screenshot attachment (base64 PNG)
- Persist feedback in PostgreSQL
- Send notification email for each new feedback
- Separate web frontend and server backend apps

## 🛠️ Technologies
- **Angular** - Frontend framework
- **Tailwind CSS** - Styling utilities
- **html2canvas-pro** - Screenshot capture
- **Spring Boot** - Backend framework
- **Spring Data JPA** - Database integration
- **Spring Mail** - Email notifications
- **PostgreSQL** - Relational database

## 🗂️ Project structure
```md
feedback-widget/
    - server/                                   # Spring Boot backend application
        - src/main/java/com/example/server/     # Java source code
            - config/                           # Spring configuration classes
            - controller/                       # REST controllers and endpoints
            - domain/                           # Domain enums and value objects
            - dto/                              # Request/response objects
            - model/                            # JPA entities for persistence
            - repository/                       # Spring Data repositories
            - service/                          # Business logic and email handling
            - ServerApplication.java            # Backend entrypoint
        - src/main/resources/                   
            - application.properties            # Application configuration
        - src/test/java/com/example/server/     # Unit and integration tests
    - web/                                      # Angular frontend application
        - public/                               # Static web assets
        - src/                                  # Frontend source code
            - app/                              # Main app module and components
                - @types/                       # Shared TypeScript types
                - components/                   # Widget and UI components
                - environments/                 # Environment configuration
                - services/                     # HTTP services and API clients
                - app.ts                        # Root application component
```

## ⚙️ Setup

### 1. Clone repository
```bash
git clone https://github.com/fellipe27/feedback-widget.git
cd feedback-widget
```

### 2. Backend setup

Create a `.env` file in `server/` based on `.env.example`:
```bash
DATABASE_DB=your-database-name
DATABASE_URL=jdbc:postgresql://localhost:5432/your-database-name
DATABASE_USERNAME=your-database-username
DATABASE_PASSWORD=your-database-password
EMAIL_USERNAME=your-email-account-username
EMAIL_PASSWORD=your-email-account-password
EMAIL_HOST=your-email-smtp-host
EMAIL_PORT=your-email-smtp-port
```

The backend loads these values in `server/src/main/resources/application.properties`.

### 3. Install backend dependencies
```bash
cd server
./mvnw clean package
```

### 4. Install frontend dependencies
```bash
cd ../web
npm install
```

### 5. Run backend

Run locally:
```bash
cd ../server
./mvnw spring-boot:run
```

Or use Docker Compose:
```bash
cd server
docker-compose up --build
```

### 6. Run frontend
```bash
cd ../web
npm start
```

## ▶️ Application usage

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:8080/api/v1`

> The frontend uses `environment.apiUrl` set to `http://localhost:8080/api/v1`.

## 📚 API Endpoints

### Submit feedback
Endpoint:
```md
POST /feedbacks
```
Request body (JSON):
```json
{
  "type": "BUG|IDEA|OTHER",
  "comment": "Your feedback comment",
  "screenshot": "data:image/png;base64,..."
}
```
Response:
- `201 Created` on success
- `400 Bad Request` if validation fails

## 🔐 Security
- Sensitive values are stored in `server/.env`
- `.env.example` is provided for setup guidance
- Screenshot input is validated as Base64 PNG

## 📄 License
MIT

## 👨‍💻 Author
Developed by **[Paulo Fellipe](https://github.com/fellipe27)**
