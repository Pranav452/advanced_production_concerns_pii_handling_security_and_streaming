const assert = require('assert');
const { evaluateMetrics } = require('./evaluation_metrics');

describe('Evaluation Metrics', () => {
    let metrics;

    beforeEach(() => {
        metrics = {
            taskCompletionRate: 0,
            userApprovalRate: 0,
            codeQuality: {
                complexity: 0,
                maintainability: 0,
                testCoverage: 0,
            },
            responseTime: 0,
        };
    });

    it('should calculate task completion rate correctly', () => {
        const completedTasks = 8;
        const totalTasks = 10;
        const expectedRate = 0.8;

        metrics.taskCompletionRate = evaluateMetrics.calculateTaskCompletionRate(completedTasks, totalTasks);
        assert.strictEqual(metrics.taskCompletionRate, expectedRate);
    });

    it('should calculate user approval rate correctly', () => {
        const approved = 15;
        const totalResponses = 20;
        const expectedRate = 0.75;

        metrics.userApprovalRate = evaluateMetrics.calculateUserApprovalRate(approved, totalResponses);
        assert.strictEqual(metrics.userApprovalRate, expectedRate);
    });

    it('should calculate code quality metrics correctly', () => {
        const complexity = 5;
        const maintainability = 8;
        const testCoverage = 90;

        metrics.codeQuality.complexity = evaluateMetrics.calculateComplexity(complexity);
        metrics.codeQuality.maintainability = evaluateMetrics.calculateMaintainability(maintainability);
        metrics.codeQuality.testCoverage = evaluateMetrics.calculateTestCoverage(testCoverage);

        assert.strictEqual(metrics.codeQuality.complexity, complexity);
        assert.strictEqual(metrics.codeQuality.maintainability, maintainability);
        assert.strictEqual(metrics.codeQuality.testCoverage, testCoverage);
    });

    it('should measure response time correctly', () => {
        const startTime = Date.now();
        // Simulate a process
        for (let i = 0; i < 1000000; i++) {}
        const endTime = Date.now();

        metrics.responseTime = evaluateMetrics.measureResponseTime(startTime, endTime);
        assert(metrics.responseTime >= 0);
    });
});