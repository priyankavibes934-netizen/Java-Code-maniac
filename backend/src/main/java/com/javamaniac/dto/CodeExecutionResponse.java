package com.javamaniac.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CodeExecutionResponse {
    private boolean success;
    private String output;
    private String errors;
    private long executionTime;
    private String status;

    public static CodeExecutionResponse success(String output, long executionTime) {
        return CodeExecutionResponse.builder()
                .success(true)
                .output(output)
                .errors("")
                .executionTime(executionTime)
                .status("SUCCESS")
                .build();
    }

    public static CodeExecutionResponse failure(String error) {
        return CodeExecutionResponse.builder()
                .success(false)
                .output("")
                .errors(error)
                .executionTime(0)
                .status("FAILED")
                .build();
    }

    public static CodeExecutionResponse timeout() {
        return CodeExecutionResponse.builder()
                .success(false)
                .output("")
                .errors("Execution timeout: Program took too long to execute")
                .executionTime(0)
                .status("TIMEOUT")
                .build();
    }
}