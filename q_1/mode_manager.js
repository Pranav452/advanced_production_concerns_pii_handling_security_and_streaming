const vscode = require('vscode');

class ModeManager {
    constructor() {
        this.currentMode = 'Code'; // Default mode
        this.modes = {
            Code: {
                description: 'Full editing capabilities with file modification permissions',
                canEdit: true,
                canAnalyze: false,
                canRefactor: false,
            },
            Explain: {
                description: 'Read-only exploration and code analysis functionality',
                canEdit: false,
                canAnalyze: true,
                canRefactor: false,
            },
            Refactor: {
                description: 'Focused on code improvement and optimization tasks',
                canEdit: true,
                canAnalyze: false,
                canRefactor: true,
            },
        };
    }

    switchMode(newMode) {
        if (this.modes[newMode]) {
            this.currentMode = newMode;
            this.updateUI();
            vscode.window.showInformationMessage(`Switched to ${newMode} mode.`);
        } else {
            vscode.window.showErrorMessage(`Mode ${newMode} does not exist.`);
        }
    }

    updateUI() {
        // Update the UI based on the current mode
        const modeInfo = this.modes[this.currentMode];
        // Logic to update UI elements based on modeInfo
        // For example, enable/disable buttons or change icons
    }

    getCurrentMode() {
        return this.currentMode;
    }

    getModeDescription() {
        return this.modes[this.currentMode].description;
    }

    canEdit() {
        return this.modes[this.currentMode].canEdit;
    }

    canAnalyze() {
        return this.modes[this.currentMode].canAnalyze;
    }

    canRefactor() {
        return this.modes[this.currentMode].canRefactor;
    }
}

function activate(context) {
    const modeManager = new ModeManager();

    context.subscriptions.push(
        vscode.commands.registerCommand('extension.switchMode', (mode) => {
            modeManager.switchMode(mode);
        }),
        vscode.commands.registerCommand('extension.getCurrentMode', () => {
            vscode.window.showInformationMessage(`Current mode: ${modeManager.getCurrentMode()}`);
        }),
        vscode.commands.registerCommand('extension.getModeDescription', () => {
            vscode.window.showInformationMessage(modeManager.getModeDescription());
        })
    );
}

function deactivate() {}

module.exports = {
    activate,
    deactivate,
};