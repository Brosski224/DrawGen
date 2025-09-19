import React from 'react';

interface AIPopupProps {
  imageUrl: string;
  onClose: () => void;
}

const AIPopup: React.FC<AIPopupProps> = ({ imageUrl, onClose }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'completed_image.png';
    link.click();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-4 shadow-lg">
        <h2 className="text-lg font-semibold mb-2">AI Completed Image</h2>
        <img src={imageUrl} alt="Completed by AI" className="mb-4 rounded" />
        <div className="flex justify-between">
          <button onClick={handleDownload} className="bg-blue-500 text-white px-4 py-2 rounded">
            Download
          </button>
          <button onClick={onClose} className="bg-gray-300 text-black px-4 py-2 rounded">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIPopup;