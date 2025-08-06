const vscode = require('vscode');

// Activation function for the extension
function activate(context) {
    // Register commands for each mode
    let codeModeCommand = vscode.commands.registerCommand('extension.codeMode', () => {
        setMode('Code');
    });

    let explainModeCommand = vscode.commands.registerCommand('extension.explainMode', () => {
        setMode('Explain');
    });

    let refactorModeCommand = vscode.commands.registerCommand('extension.refactorMode', () => {
        setMode('Refactor');
    });

    context.subscriptions.push(codeModeCommand, explainModeCommand, refactorModeCommand);
}

// Function to set the current mode
function setMode(mode) {
    vscode.window.showInformationMessage(`Switched to ${mode} Mode`);
    // Additional logic for mode-specific functionalities can be added here
    updateModeUI(mode);
}

// Function to update the UI based on the current mode
function updateModeUI(mode) {
    // Logic to update the UI elements based on the mode
    // This could include changing the status bar, enabling/disabling commands, etc.
    const statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBar.text = `Mode: ${mode}`;
    statusBar.show();
}

// Deactivation function for the extension
function deactivate() {
    // Cleanup logic if necessary
}

module.exports = {
    activate,
    deactivate
};