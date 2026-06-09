package com.javamaniac.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.tools.*;
import java.io.*;
import java.lang.reflect.Method;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.concurrent.*;

@Service
@Slf4j
public class JavaCodeCompiler {

    private static final String TEMP_DIR = System.getProperty("java.io.tmpdir") + "/javamaniac";

    public JavaCodeCompiler() {
        // Create temp directory if it doesn't exist
        Path tempPath = Paths.get(TEMP_DIR);
        try {
            Files.createDirectories(tempPath);
        } catch (IOException e) {
            log.warn("Could not create temp directory: {}", TEMP_DIR, e);
        }
    }

    /**
     * Compile and execute Java code
     *
     * @param code The Java code to compile and execute
     * @param className The main class name (should be "Main" by default)
     * @param timeout Maximum execution time in milliseconds
     * @return Execution result with output and errors
     */
    public ExecutionResult executeCode(String code, String className, long timeout) {
        long startTime = System.currentTimeMillis();
        ExecutionResult result = new ExecutionResult();

        try {
            // Step 1: Compile the code
            File compiledDir = compileCode(code, className);
            if (compiledDir == null) {
                return result;
            }

            // Step 2: Execute the compiled code
            result = executeCompiledCode(compiledDir, className, timeout);
            result.executionTime = System.currentTimeMillis() - startTime;

            return result;
        } catch (Exception e) {
            log.error("Error executing code", e);
            result.success = false;
            result.errors = e.getMessage();
            result.executionTime = System.currentTimeMillis() - startTime;
            return result;
        } finally {
            // Cleanup
            cleanupTempFiles();
        }
    }

    /**
     * Compile Java code to bytecode
     */
    private File compileCode(String code, String className) throws IOException {
        File sourceFile = null;
        try {
            // Create source file
            Path sourcePath = Paths.get(TEMP_DIR, className + ".java");
            sourceFile = sourcePath.toFile();
            
            Files.write(sourcePath, code.getBytes(StandardCharsets.UTF_8));

            // Compile
            JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
            if (compiler == null) {
                throw new RuntimeException("Java Compiler not available. Please ensure JDK is installed.");
            }

            DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<>();
            StandardJavaFileManager fileManager = compiler.getStandardFileManager(
                    diagnostics, null, StandardCharsets.UTF_8);

            Iterable<? extends JavaFileObject> compilationUnits =
                    fileManager.getJavaFileObjectsFromFiles(Collections.singletonList(sourceFile));

            List<String> options = Arrays.asList(
                    "-d", TEMP_DIR,
                    "-encoding", "UTF-8"
            );

            CompilationTask task = compiler.getTask(
                    null,
                    fileManager,
                    diagnostics,
                    options,
                    null,
                    compilationUnits
            );

            boolean success = task.call();
            fileManager.close();

            if (!success) {
                StringBuilder errorMsg = new StringBuilder();
                for (Diagnostic<? extends JavaFileObject> diagnostic : diagnostics.getDiagnostics()) {
                    errorMsg.append(diagnostic.toString()).append("\n");
                }
                throw new RuntimeException("Compilation failed:\n" + errorMsg.toString());
            }

            return new File(TEMP_DIR);
        } catch (Exception e) {
            log.error("Compilation error", e);
            throw new RuntimeException("Compilation error: " + e.getMessage(), e);
        }
    }

    /**
     * Execute compiled Java code
     */
    private ExecutionResult executeCompiledCode(File classDir, String className, long timeout) {
        ExecutionResult result = new ExecutionResult();

        try {
            // Setup class loader
            URL[] urls = {classDir.toURI().toURL()};
            URLClassLoader classLoader = new URLClassLoader(urls, ClassLoader.getSystemClassLoader());

            // Load class
            Class<?> loadedClass = classLoader.loadClass(className);

            // Capture output
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            PrintStream printStream = new PrintStream(outputStream);
            PrintStream originalOut = System.out;
            PrintStream originalErr = System.err;

            System.setOut(printStream);
            System.setErr(printStream);

            try {
                // Execute main method with timeout
                ExecutorService executor = Executors.newSingleThreadExecutor();
                Future<?> future = executor.submit(() -> {
                    try {
                        Method mainMethod = loadedClass.getMethod("main", String[].class);
                        mainMethod.invoke(null, (Object) new String[]{});
                    } catch (Exception e) {
                        throw new RuntimeException(e);
                    }
                });

                try {
                    future.get(timeout, TimeUnit.MILLISECONDS);
                    result.success = true;
                } catch (TimeoutException e) {
                    future.cancel(true);
                    result.success = false;
                    result.errors = "Execution timeout: Program exceeded " + timeout + "ms";
                } finally {
                    executor.shutdown();
                }

                printStream.flush();
                String output = outputStream.toString(StandardCharsets.UTF_8);
                result.output = output.isEmpty() ? "(No output)" : output;

            } catch (Exception e) {
                printStream.flush();
                result.success = false;
                result.errors = e.getCause() != null ? 
                        e.getCause().getMessage() : e.getMessage();
                if (result.output.isEmpty()) {
                    result.output = outputStream.toString(StandardCharsets.UTF_8);
                }
            } finally {
                System.setOut(originalOut);
                System.setErr(originalErr);
                printStream.close();
                classLoader.close();
            }

        } catch (Exception e) {
            log.error("Execution error", e);
            result.success = false;
            result.errors = "Execution error: " + e.getMessage();
        }

        return result;
    }

    /**
     * Clean up temporary files
     */
    private void cleanupTempFiles() {
        try {
            Path tempPath = Paths.get(TEMP_DIR);
            if (Files.exists(tempPath)) {
                Files.list(tempPath)
                        .forEach(path -> {
                            try {
                                Files.delete(path);
                            } catch (IOException e) {
                                log.warn("Could not delete temp file: {}", path, e);
                            }
                        });
            }
        } catch (IOException e) {
            log.warn("Error cleaning up temp files", e);
        }
    }

    /**
     * Result holder for code execution
     */
    public static class ExecutionResult {
        public boolean success = false;
        public String output = "";
        public String errors = "";
        public long executionTime = 0;

        public ExecutionResult() {
        }

        public ExecutionResult(boolean success, String output, String errors, long executionTime) {
            this.success = success;
            this.output = output;
            this.errors = errors;
            this.executionTime = executionTime;
        }
    }
}