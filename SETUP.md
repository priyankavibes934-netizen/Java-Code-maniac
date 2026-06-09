# Java Code Maniac - Setup Guide

## Prerequisites

Before you start, make sure you have the following installed:

- **Java Development Kit (JDK) 17+** - [Download](https://www.oracle.com/java/technologies/downloads/#java17)
- **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
- **Git** - [Download](https://git-scm.com/)
- **Docker & Docker Compose** (optional, for containerized deployment) - [Download](https://www.docker.com/products/docker-desktop)

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/priyankavibes934-netizen/Java-Code-maniac.git
cd Java-Code-maniac
```

### 2. Start the Backend

```bash
cd backend

# Install dependencies and build
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

You should see output like:
```
Started JavaCodeManiacApplication in X.XXX seconds
```

### 3. Start the Frontend

Open a new terminal window:

```bash
cd frontend

# Option 1: Using Python's built-in server
python -m http.server 3000

# Option 2: Using Node.js http-server (if installed)
npm install -g http-server
http-server -p 3000

# Option 3: Using PHP's built-in server
php -S localhost:3000
```

### 4. Access the Application

Open your browser and navigate to: `http://localhost:3000`

You should see the Java Code Maniac interface with the Monaco editor.

## Docker Deployment

If you prefer to run everything in Docker:

### 1. Build and Run with Docker Compose

```bash
# From the project root directory
docker-compose up --build
```

This will:
- Build and run the backend on `http://localhost:8080`
- Serve the frontend on `http://localhost:80`

### 2. Access the Application

Open your browser and navigate to: `http://localhost`

### 3. Stop the Services

```bash
docker-compose down
```

## Project Structure

```
Java-Code-maniac/
├── backend/
│   ├── src/main/java/
│   │   └── com/javamaniac/
│   │       ├── JavaCodeManiacApplication.java    # Main entry point
│   │       ├── controller/
│   │       │   └── CodeExecutionController.java  # REST API endpoints
│   │       ├── service/
│   │       │   └── JavaCodeCompiler.java         # Code compilation & execution
│   │       └── dto/                               # Data transfer objects
│   ├── src/main/resources/
│   │   └── application.properties                 # Spring Boot config
│   ├── pom.xml                                    # Maven configuration
│   └── Dockerfile                                 # Docker build config
├── frontend/
│   ├── index.html                                 # Main HTML file
│   ├── css/
│   │   └── style.css                              # Styles
│   └── js/
│       ├── config.js                              # Configuration
│       ├── api.js                                 # API service
│       ├── editor.js                              # Editor logic
│       └── app.js                                 # Main app logic
├── README.md                                       # Project overview
├── SETUP.md                                        # This file
├── docker-compose.yml                             # Docker Compose config
└── .gitignore                                      # Git ignore rules
```

## API Documentation

### Execute Code Endpoint

**Endpoint:** `POST /api/code/execute`

**Request Body:**
```json
{
  "code": "public class Main { public static void main(String[] args) { System.out.println(\"Hello\"); } }",
  "className": "Main",
  "timeout": 10000
}
```

**Response (Success):**
```json
{
  "success": true,
  "output": "Hello\n",
  "errors": "",
  "executionTime": 245,
  "status": "SUCCESS"
}
```

**Response (Error):**
```json
{
  "success": false,
  "output": "",
  "errors": "error: class Main is public, should be declared in a file named Main.java",
  "executionTime": 0,
  "status": "FAILED"
}
```

### Health Check Endpoint

**Endpoint:** `GET /api/code/health`

**Response:**
```
Java Code Maniac Backend is running!
```

## Features

✨ **Live Code Editor** with syntax highlighting
- Monaco Editor integration
- Java language support
- Real-time character and line counting

🔨 **Compile & Execute**
- Direct Java compilation using Java Compiler API
- Safe code execution with timeout protection
- Real-time output display

📊 **Output Management**
- Display program output
- Show compilation and runtime errors
- Execution time tracking
- Copy output to clipboard

💾 **Code Management**
- Auto-save to browser localStorage
- Clear editor with confirmation
- Share code (copy to clipboard)

🎨 **User Interface**
- Dark theme with VS Code styling
- Responsive design (desktop & mobile)
- Toast notifications
- Loading indicators
- Status bar with backend health

## Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
server.port=8080                          # Server port
spring.application.name=Java Code Maniac
logging.level.com.javamaniac=DEBUG       # Log level
```

### Frontend Configuration

Edit `frontend/js/config.js`:

```javascript
const CONFIG = {
    API: {
        BASE_URL: 'http://localhost:8080',
        TIMEOUT: 10000
    },
    EXECUTION: {
        TIMEOUT: 10000,
        CLASS_NAME: 'Main'
    }
};
```

## Troubleshooting

### Backend won't start

**Error:** `Java Compiler not available. Please ensure JDK is installed.`

**Solution:** Make sure you have JDK installed (not just JRE). Check:
```bash
java -version
javac -version
```

### CORS errors in browser

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:** The backend CORS configuration should allow all origins. Check `JavaCodeManiacApplication.java` has proper CORS setup.

### Port already in use

**Error:** `Address already in use: bind`

**Solution:** Change the port in `application.properties` or kill the process using the port:
```bash
# macOS/Linux
lsof -i :8080
kill -9 <PID>

# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Code execution timeout

**Error:** `Execution timeout: Program exceeded 10000ms`

**Solution:** Your code is taking too long. Either:
- Optimize your code
- Increase the timeout in `frontend/js/config.js`:
```javascript
EXECUTION: {
    TIMEOUT: 30000  // 30 seconds
}
```

## Performance Tips

1. **Close unused programs** to free up system resources
2. **Keep code simple** for faster compilation
3. **Avoid infinite loops** - use the timeout feature
4. **Clear browser cache** if editor behaves strangely

## Security Notes

⚠️ **Important:** This project includes direct code execution capabilities.

For production use:
- Implement proper input validation and sandboxing
- Use resource limits (CPU, memory, disk)
- Consider using Docker containers for isolation
- Implement authentication and authorization
- Monitor and log all code executions
- Use in trusted environments only

## Development

### Adding New Features

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Test thoroughly
4. Commit: `git commit -m "feat: add your feature"`
5. Push: `git push origin feature/your-feature`
6. Create a Pull Request

### Testing

For backend testing:
```bash
cd backend
mvn test
```

## Support & Contribution

- **Issues:** Report bugs on GitHub Issues
- **Discussions:** Ask questions in GitHub Discussions
- **Pull Requests:** Submit improvements via PRs

## License

MIT License - Feel free to use for learning and development.

## Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Java Compiler API](https://docs.oracle.com/javase/8/docs/api/javax/tools/JavaCompiler.html)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Docker Documentation](https://docs.docker.com/)

---

**Happy Coding!** 🚀

For more information, see [README.md](README.md)