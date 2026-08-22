document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const imagePreview = document.getElementById('image-preview');
    const previewImage = imagePreview.querySelector('.image-preview__image');
    const clearBtn = imagePreview.querySelector('.image-preview__clear');
    const predictBtn = document.getElementById('predict-btn');
    
    const loadingState = document.getElementById('loading');
    const resultContainer = document.getElementById('result-container');
    const statusIndicator = document.getElementById('status-indicator');
    const diseaseNameEl = document.getElementById('disease-name');
    const confidenceFill = document.getElementById('confidence-fill');
    const confidenceText = document.getElementById('confidence-text');

    let selectedFile = null;

    // Drag and drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
    });

    dropZone.addEventListener('drop', handleDrop, false);
    fileInput.addEventListener('change', handleFileSelect, false);
    
    // Browse click is handled natively by the input wrapping the area
    // but we can ensure clicking anywhere in dropzone triggers it if needed.
    
    clearBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent opening file dialog
        clearPreview();
    });

    predictBtn.addEventListener('click', handlePrediction);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    function handleFileSelect(e) {
        const files = e.target.files;
        handleFiles(files);
    }

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            
            if (file.type.startsWith('image/')) {
                selectedFile = file;
                updatePreview(file);
                predictBtn.disabled = false;
                
                // Hide any previous results
                resultContainer.classList.add('hidden');
                confidenceFill.style.width = '0%';
            } else {
                alert('Please upload an image file.');
            }
        }
    }

    function updatePreview(file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            previewImage.src = reader.result;
            imagePreview.style.display = 'flex';
        };
    }

    function clearPreview() {
        selectedFile = null;
        fileInput.value = '';
        previewImage.src = '';
        imagePreview.style.display = 'none';
        predictBtn.disabled = true;
        resultContainer.classList.add('hidden');
    }

    async function handlePrediction() {
        if (!selectedFile) return;

        // UI State: Loading
        predictBtn.disabled = true;
        loadingState.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        confidenceFill.style.width = '0%';

        const formData = new FormData();
        formData.append('image', selectedFile);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            // UI State: Complete
            loadingState.classList.add('hidden');
            predictBtn.disabled = false;

            if (response.ok && data.success) {
                displayResult(data);
            } else {
                alert(data.error || 'An error occurred during prediction.');
            }

        } catch (error) {
            console.error('Error:', error);
            loadingState.classList.add('hidden');
            predictBtn.disabled = false;
            alert('Cannot connect to the prediction server.');
        }
    }

    function displayResult(data) {
        diseaseNameEl.textContent = data.disease;
        
        // Handle Status Indication
        if (data.status === 'healthy') {
            statusIndicator.className = 'status-indicator';
        } else {
            statusIndicator.className = 'status-indicator diseased';
        }

        // Handle Confidence Bar Animation
        confidenceText.textContent = data.confidence;
        
        resultContainer.classList.remove('hidden');
        
        // Small timeout to ensure transition plays after display block
        setTimeout(() => {
            confidenceFill.style.width = data.confidence;
            
            // Adjust bar color based on confidence level
            const confValue = parseFloat(data.confidence);
            if (confValue > 85) {
                confidenceFill.style.background = 'linear-gradient(90deg, #3b82f6, #60a5fa)';
            } else if (confValue > 60) {
                confidenceFill.style.background = 'linear-gradient(90deg, #f59e0b, #fbbf24)';
            } else {
                confidenceFill.style.background = 'linear-gradient(90deg, #ef4444, #f87171)';
            }
        }, 50);
    }
});
