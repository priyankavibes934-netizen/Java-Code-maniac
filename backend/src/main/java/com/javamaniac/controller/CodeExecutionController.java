package com.javamaniac.controller;

import com.javamaniac.dto.CodeExecutionRequest;
import com.javamaniac.dto.CodeExecutionResponse;
import com.javamaniac.service.JavaCodeCompiler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/code")
@RequiredArgsConstructor
@Slf4j
public class CodeExecutionController {

    private final JavaCodeCompiler compiler;

    /**
     * Execute Java code
     */
    @PostMapping("/execute")
    public ResponseEntity<CodeExecutionResponse> executeCode(@RequestBody CodeExecutionRequest request) {
        log.info("Executing code with class name: {}", request.getClassName());

        if (request.getCode() == null || request.getCode().trim().isEmpty()) {
            return ResponseEntity.badRequest().body(
                    CodeExecutionResponse.failure("Code cannot be empty")
            );
        }

        try {
            // Execute the code
            JavaCodeCompiler.ExecutionResult executionResult = compiler.executeCode(
                    request.getCode(),
                    request.getClassName(),
                    request.getTimeout()
            );

            // Convert to response
            CodeExecutionResponse response = CodeExecutionResponse.builder()
                    .success(executionResult.success)
                    .output(executionResult.output)
                    .errors(executionResult.errors)
                    .executionTime(executionResult.executionTime)
                    .status(executionResult.success ? "SUCCESS" : "FAILED")
                    .build();

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            log.error("Error executing code", e);
            return ResponseEntity.internalServerError().body(
                    CodeExecutionResponse.failure("Error: " + e.getMessage())
            );
        }
    }

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Java Code Maniac Backend is running!");
    }
}