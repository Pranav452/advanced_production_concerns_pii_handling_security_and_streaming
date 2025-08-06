const { PerformanceObserver, performance } = require('perf_hooks');

// Class to handle evaluation metrics
class EvaluationMetrics {
    constructor() {
        this.taskCompletionRate = 0;
        this.userApprovalRate = 0;
        this.codeQualityMetrics = {
            complexity: 0,
            maintainability: 0,
            testCoverage: 0,
        };
        this.responseTimes = [];
    }

    // Method to record task completion
    recordTaskCompletion(success) {
        this.taskCompletionRate += success ? 1 : 0;
    }

    // Method to record user approval
    recordUserApproval(approved) {
        this.userApprovalRate += approved ? 1 : 0;
    }

    // Method to update code quality metrics
    updateCodeQualityMetrics(complexity, maintainability, testCoverage) {
        this.codeQualityMetrics.complexity = complexity;
        this.codeQualityMetrics.maintainability = maintainability;
        this.codeQualityMetrics.testCoverage = testCoverage;
    }

    // Method to record response time
    recordResponseTime(startTime) {
        const endTime = performance.now();
        this.responseTimes.push(endTime - startTime);
    }

    // Method to calculate average response time
    getAverageResponseTime() {
        const totalResponseTime = this.responseTimes.reduce((acc, time) => acc + time, 0);
        return this.responseTimes.length > 0 ? totalResponseTime / this.responseTimes.length : 0;
    }

    // Method to generate a summary of metrics
    generateSummary() {
        return {
            taskCompletionRate: this.taskCompletionRate,
            userApprovalRate: this.userApprovalRate,
            codeQualityMetrics: this.codeQualityMetrics,
            averageResponseTime: this.getAverageResponseTime(),
        };
    }
}

// Exporting the EvaluationMetrics class for use in other modules
module.exports = EvaluationMetrics;