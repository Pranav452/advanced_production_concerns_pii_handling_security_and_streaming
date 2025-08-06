import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './ui_components.css';

// ModeSwitcher Component
const ModeSwitcher = ({ modes, currentMode, onModeChange }) => {
    return (
        <div className="mode-switcher">
            {modes.map((mode) => (
                <button
                    key={mode}
                    className={`mode-button ${currentMode === mode ? 'active' : ''}`}
                    onClick={() => onModeChange(mode)}
                >
                    {mode}
                </button>
            ))}
        </div>
    );
};

ModeSwitcher.propTypes = {
    modes: PropTypes.arrayOf(PropTypes.string).isRequired,
    currentMode: PropTypes.string.isRequired,
    onModeChange: PropTypes.func.isRequired,
};

// EvaluationDashboard Component
const EvaluationDashboard = ({ metrics }) => {
    return (
        <div className="evaluation-dashboard">
            <h2>Performance Metrics</h2>
            <ul>
                {Object.entries(metrics).map(([key, value]) => (
                    <li key={key}>
                        <strong>{key}:</strong> {value}
                    </li>
                ))}
            </ul>
        </div>
    );
};

EvaluationDashboard.propTypes = {
    metrics: PropTypes.object.isRequired,
};

// LoadingIndicator Component
const LoadingIndicator = () => {
    return (
        <div className="loading-indicator">
            <p>Loading...</p>
        </div>
    );
};

// ErrorBoundary Component
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Error caught in ErrorBoundary: ", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return <h1>Something went wrong.</h1>;
        }

        return this.props.children; 
    }
}

// Main UI Component
const UIComponents = () => {
    const [currentMode, setCurrentMode] = useState('Code Mode');
    const [loading, setLoading] = useState(false);
    const metrics = {
        'Task Completion Rate': '85%',
        'User Approval Rate': '90%',
        'Code Quality': 'High',
        'Response Time': '200ms',
    };

    const modes = ['Code Mode', 'Explain Mode', 'Refactor Mode'];

    const handleModeChange = (mode) => {
        setLoading(true);
        setCurrentMode(mode);
        setTimeout(() => setLoading(false), 1000); // Simulate loading
    };

    return (
        <ErrorBoundary>
            <div className="ui-container">
                <ModeSwitcher modes={modes} currentMode={currentMode} onModeChange={handleModeChange} />
                {loading ? <LoadingIndicator /> : <EvaluationDashboard metrics={metrics} />}
            </div>
        </ErrorBoundary>
    );
};

export default UIComponents;