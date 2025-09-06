import React from 'react';

// Completion popup component props
interface CompletionPopupProps {
  isVisible: boolean; // Whether to show the popup
  txCount: number; // Final transaction count
  onShare: () => void; // Share results callback
  onPlayAgain: () => void; // Play again callback
  onClose: () => void; // Close popup callback
}

// Mission completion popup with results and actions
const CompletionPopup: React.FC<CompletionPopupProps> = ({ 
  isVisible, 
  txCount, 
  onShare, 
  onPlayAgain, 
  onClose 
}) => {
  if (!isVisible) return null;

  // Close popup when clicking outside
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="completion-popup-overlay" onClick={handleOverlayClick}>
      <div className="completion-popup">
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="popup-content">
          <div className="celebration-icon">🚀</div>
          <h1 className="popup-title">Mission Complete!</h1>
          
          <div className="tx-result">
            <div className="tx-count">{txCount.toLocaleString()}</div>
            <div className="tx-label">Total Transactions</div>
          </div>
          
          <div className="popup-actions">
            <button className="action-btn share-btn" onClick={onShare}>
              📤 Share Results
            </button>
            <button className="action-btn play-again-btn" onClick={onPlayAgain}>
              🔄 Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionPopup;
