# Java Code Maniac 🚀

A web-based Java code editor that allows you to write, compile, and execute Java code directly in your browser.

## Features

✨ **Live Code Editor** - Write Java code with syntax highlighting
🔨 **Compile & Execute** - Compile and run Java programs instantly
📊 **Output Display** - View program output and error messages in real-time
🎨 **Clean UI** - Intuitive and responsive user interface
💾 **Code Management** - Save and manage your code snippets

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Monaco Editor)
- **Backend**: Spring Boot 3.x, Java 17+
- **Build Tools**: Maven
- **Deployment**: Docker (optional)

## Project Structure

```
java-code-maniac/
├── backend/                 # Spring Boot backend
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/                # Web frontend
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── lib/
└── README.md
```

## Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.8+
- Node.js (optional, for frontend development)
- Docker (optional)

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/priyankavibes934-netizen/Java-Code-maniac.git
   cd Java-Code-maniac
   ```

2. **Start the Backend**
   ```bash
   cd backend
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will run on `http://localhost:8080`

3. **Open the Frontend**
   ```bash
   cd ../frontend
   # Open index.html in your browser or use a local server
   # Option: Use Python's built-in server
   python -m http.server 3000
   ```
   Visit `http://localhost:3000`

## API Endpoints

### Compile and Execute Code
- **POST** `/api/code/execute`
- **Request Body**:
  ```json
  {
    "code": "public class Main { public static void main(String[] args) { System.out.println(\"Hello\"); } }"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "output": "Hello",
    "errors": "",
    "executionTime": 245
  }
  ```

## Usage

1. Write your Java code in the editor
2. Click the "Run" button
3. View output and any compilation errors in real-time

## Example Code

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java Code Maniac!");
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}
```

## Security Considerations

⚠️ **Important**: This project includes code execution capabilities. 
- Input validation and sandboxing should be implemented for production use
- Use in trusted environments only
- Consider resource limits for long-running programs

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues and questions, please open an issue on GitHub.

---

**Happy Coding!** 💻