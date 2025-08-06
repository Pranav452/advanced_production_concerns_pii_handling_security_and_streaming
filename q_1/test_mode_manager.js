const assert = require('assert');
const { ModeManager } = require('./mode_manager');

describe('ModeManager', () => {
    let modeManager;

    beforeEach(() => {
        modeManager = new ModeManager();
    });

    describe('Initialization', () => {
        it('should initialize with default mode', () => {
            assert.strictEqual(modeManager.currentMode, 'Code Mode');
        });

        it('should have available modes', () => {
            const expectedModes = ['Code Mode', 'Explain Mode', 'Refactor Mode'];
            assert.deepStrictEqual(modeManager.availableModes, expectedModes);
        });
    });

    describe('Mode Switching', () => {
        it('should switch to Explain Mode', () => {
            modeManager.switchMode('Explain Mode');
            assert.strictEqual(modeManager.currentMode, 'Explain Mode');
        });

        it('should switch to Refactor Mode', () => {
            modeManager.switchMode('Refactor Mode');
            assert.strictEqual(modeManager.currentMode, 'Refactor Mode');
        });

        it('should not switch to an invalid mode', () => {
            const result = modeManager.switchMode('Invalid Mode');
            assert.strictEqual(result, false);
            assert.strictEqual(modeManager.currentMode, 'Code Mode');
        });
    });

    describe('Mode Functionality', () => {
        it('should allow editing in Code Mode', () => {
            modeManager.switchMode('Code Mode');
            const canEdit = modeManager.canEdit();
            assert.strictEqual(canEdit, true);
        });

        it('should not allow editing in Explain Mode', () => {
            modeManager.switchMode('Explain Mode');
            const canEdit = modeManager.canEdit();
            assert.strictEqual(canEdit, false);
        });

        it('should allow refactoring in Refactor Mode', () => {
            modeManager.switchMode('Refactor Mode');
            const canRefactor = modeManager.canRefactor();
            assert.strictEqual(canRefactor, true);
        });
    });

    describe('Error Handling', () => {
        it('should handle errors gracefully', () => {
            const error = modeManager.handleError(new Error('Test error'));
            assert.strictEqual(error.message, 'Test error');
        });
    });
});