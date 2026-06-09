package com.javamaniac.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CodeExecutionRequest {
    private String code;
    private String className;
    private long timeout;

    public String getClassName() {
        if (className == null || className.isEmpty()) {
            return "Main";
        }
        return className;
    }

    public long getTimeout() {
        if (timeout <= 0) {
            return 10000; // Default 10 seconds
        }
        return timeout;
    }
}