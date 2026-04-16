// ============================================
// Main Application Script
// ============================================

// State Management
let appState = {
    currentTab: 'text-workflow',
    textWorkflow: {
        originalText: '',
        analysis: null,
        enhancedText: '',
        generatedImages: []
    },
    imageWorkflow: {
        imageUrl: '',
        imageData: null,
        analysis: null,
        selectedStyle: 'realistic',
        variations: []
    }
};

// ============================================
// Tab Switching
// ============================================

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        // Add active class to clicked button and related content
        e.target.classList.add('active');
        const tabId = e.target.dataset.tab;
        document.getElementById(tabId).classList.add('active');
        appState.currentTab = tabId;
    });
});

// ============================================
// TEXT WORKFLOW FUNCTIONS
// ============================================

/**
 * Analyze and enhance text
 */
async function analyzeText() {
    const textInput = document.getElementById('textInput').value.trim();

    if (!textInput) {
        showToast('Please enter some text first!', 'warning');
        return;
    }

    appState.textWorkflow.originalText = textInput;
    showLoading('analyze-loader', true);

    try {
        let analysis;

        if (DEMO_MODE) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            analysis = generateMockAnalysis(textInput);
        } else {
            // In production, call actual API
            analysis = await analyzeTextWithAPI(textInput);
        }

        appState.textWorkflow.analysis = analysis;

        // Display results
        document.getElementById('analyzedTone').textContent = analysis.tone;
        document.getElementById('analyzedIntent').textContent = analysis.intent;
        document.getElementById('analyzedObjects').textContent = analysis.objects;
        document.getElementById('enhancedPrompt').value = analysis.enhanced;

        // Show step 2
        document.getElementById('analyzeResults').classList.remove('hidden');
        updateStepIndicator('step', 1);

        showToast('Text analysis complete! Review the enhanced prompt.', 'success');
        scrollToElement(document.getElementById('analyzeResults'));
    } catch (error) {
        console.error('Text analysis error:', error);
        showToast('Error analyzing text: ' + error.message, 'error');
    } finally {
        showLoading('analyze-loader', false);
    }
}

/**
 * Approve enhanced text and generate images
 */
async function approveAndGenerate() {
    const enhancedPrompt = document.getElementById('enhancedPrompt').value;

    if (!enhancedPrompt) {
        showToast('No enhanced prompt available!', 'warning');
        return;
    }

    showLoading('generate-loader', true);

    try {
        let images;

        if (DEMO_MODE) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            images = generateMockImages(enhancedPrompt, 3);
        } else {
            // In production, call actual image generation API
            images = await generateImagesWithAPI(enhancedPrompt);
        }

        appState.textWorkflow.generatedImages = images;

        // Display images
        const imageGrid = document.getElementById('imageGrid');
        imageGrid.innerHTML = '';

        images.forEach((img, index) => {
            const card = document.createElement('div');
            card.className = 'image-card';
            card.innerHTML = `
                <img src="${img.url}" alt="Generated image ${index + 1}" />
                <div class="image-caption">
                    <strong>Generated Image ${index + 1}</strong>
                    <p>${img.caption}</p>
                </div>
            `;
            imageGrid.appendChild(card);
        });

        // Show step 3
        document.getElementById('generatedImages').classList.remove('hidden');
        updateStepIndicator('step', 2);

        showToast('Images generated successfully!', 'success');
        scrollToElement(document.getElementById('generatedImages'));
    } catch (error) {
        console.error('Image generation error:', error);
        showToast('Error generating images: ' + error.message, 'error');
    } finally {
        showLoading('generate-loader', false);
    }
}

/**
 * Reset text workflow
 */
function resetTextWorkflow() {
    document.getElementById('textInput').value = '';
    document.getElementById('analyzeResults').classList.add('hidden');
    document.getElementById('generatedImages').classList.add('hidden');
    updateStepIndicator('step', 0);
    
    appState.textWorkflow = {
        originalText: '',
        analysis: null,
        enhancedText: '',
        generatedImages: []
    };

    scrollToElement(document.getElementById('text-workflow'));
}

/**
 * Actual API call for text analysis (uncomment to use)
 */
async function analyzeTextWithAPI(text) {
    // Using OpenAI API for text analysis
    const prompt = `Analyze this text and provide: tone, intent, key objects/concepts, and an enhanced version optimized for image generation. 
    
Text: "${text}"

Respond in JSON format: {
  "tone": "...",
  "intent": "...",
  "objects": "...",
  "enhanced": "..."
}`;

    const response = await callAPI(API_CONFIG.OPENAI.ENDPOINT, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_CONFIG.OPENAI.API_KEY}`
        },
        body: JSON.stringify({
            model: API_CONFIG.OPENAI.MODEL,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7
        })
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
}

/**
 * Actual API call for image generation (uncomment to use)
 */
async function generateImagesWithAPI(prompt) {
    // This example uses Stability AI
    const response = await callAPI(`${API_CONFIG.STABILITY_AI.ENDPOINT}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${API_CONFIG.STABILITY_AI.API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            text_prompts: [{ text: prompt }],
            cfg_scale: 7,
            height: 512,
            width: 512,
            samples: 3,
            steps: 30
        })
    });

    // Process response to extract image URLs
    // This will depend on the specific API response format
    return response.artifacts.map((artifact, i) => ({
        url: `data:image/png;base64,${artifact.base64}`,
        caption: `Generated variation ${i + 1}`
    }));
}

// ============================================
// IMAGE WORKFLOW FUNCTIONS
// ============================================

/**
 * Handle image file upload
 */
function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file!', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        appState.imageWorkflow.imageUrl = e.target.result;
        document.getElementById('imageUrl').value = '(Image uploaded from file)';
        showToast('Image uploaded successfully!', 'success');
    };
    reader.readAsDataURL(file);
}

/**
 * Analyze uploaded image
 */
async function analyzeImage() {
    let imageUrl = appState.imageWorkflow.imageUrl || document.getElementById('imageUrl').value.trim();

    if (!imageUrl) {
        showToast('Please upload an image or enter an image URL!', 'warning');
        return;
    }

    appState.imageWorkflow.imageUrl = imageUrl;
    showLoading('image-analyze-loader', true);

    try {
        let analysis;

        if (DEMO_MODE) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            analysis = generateMockImageAnalysis();
        } else {
            // In production, call actual image analysis API
            analysis = await analyzeImageWithAPI(imageUrl);
        }

        appState.imageWorkflow.analysis = analysis;

        // Display preview
        document.getElementById('previewImage').src = imageUrl;

        // Display analysis results
        document.getElementById('detectedObjects').textContent = analysis.objects;
        document.getElementById('detectedTheme').textContent = analysis.theme;
        document.getElementById('detectedStyle').textContent = analysis.style;
        document.getElementById('colorPalette').textContent = analysis.colors;
        document.getElementById('descriptionPrompt').value = analysis.description;

        // Setup style selection
        setupStyleSelection();

        // Show step 2
        document.getElementById('imageAnalysis').classList.remove('hidden');
        updateStepIndicator('step', 1, 'image-workflow');

        showToast('Image analyzed successfully!', 'success');
        scrollToElement(document.getElementById('imageAnalysis'));
    } catch (error) {
        console.error('Image analysis error:', error);
        showToast('Error analyzing image: ' + error.message, 'error');
    } finally {
        showLoading('image-analyze-loader', false);
    }
}

/**
 * Setup style selection buttons
 */
function setupStyleSelection() {
    document.querySelectorAll('.style-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            appState.imageWorkflow.selectedStyle = btn.dataset.style;
        });
    });
}

/**
 * Generate image variations
 */
async function generateVariations() {
    const prompt = document.getElementById('descriptionPrompt').value;
    const style = appState.imageWorkflow.selectedStyle;

    if (!prompt) {
        showToast('No description available!', 'warning');
        return;
    }

    const enhancedPrompt = `${prompt}, in ${style} style`;
    showLoading('variation-loader', true);

    try {
        let variations;

        if (DEMO_MODE) {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            variations = generateMockImages(enhancedPrompt, 4);
        } else {
            // In production, call actual image generation API
            variations = await generateImagesWithAPI(enhancedPrompt);
        }

        appState.imageWorkflow.variations = variations;

        // Display variations
        const variationGrid = document.getElementById('variationGrid');
        variationGrid.innerHTML = '';

        variations.forEach((img, index) => {
            const card = document.createElement('div');
            card.className = 'image-card';
            card.innerHTML = `
                <img src="${img.url}" alt="Variation ${index + 1}" />
                <div class="image-caption">
                    <strong>${style.charAt(0).toUpperCase() + style.slice(1)} Variation ${index + 1}</strong>
                    <p>${img.caption}</p>
                </div>
            `;
            variationGrid.appendChild(card);
        });

        // Show step 3
        document.getElementById('generateVariations').classList.remove('hidden');
        updateStepIndicator('step', 2, 'image-workflow');

        showToast('Image variations generated successfully!', 'success');
        scrollToElement(document.getElementById('generateVariations'));
    } catch (error) {
        console.error('Variation generation error:', error);
        showToast('Error generating variations: ' + error.message, 'error');
    } finally {
        showLoading('variation-loader', false);
    }
}

/**
 * Reset image workflow
 */
function resetImageWorkflow() {
    document.getElementById('imageInput').value = '';
    document.getElementById('imageUrl').value = '';
    document.getElementById('imageAnalysis').classList.add('hidden');
    document.getElementById('generateVariations').classList.add('hidden');
    updateStepIndicator('step', 0, 'image-workflow');

    appState.imageWorkflow = {
        imageUrl: '',
        imageData: null,
        analysis: null,
        selectedStyle: 'realistic',
        variations: []
    };

    scrollToElement(document.getElementById('image-workflow'));
}

/**
 * Actual API call for image analysis (uncomment to use)
 */
async function analyzeImageWithAPI(imageUrl) {
    // Using Google Cloud Vision API or similar
    // This is a placeholder implementation
    const response = await callAPI('your-image-analysis-endpoint', {
        method: 'POST',
        body: JSON.stringify({ image_url: imageUrl })
    });

    return response;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Update step indicator
 */
function updateStepIndicator(selector, stepIndex, workflowId = 'text-workflow') {
    const steps = document.querySelectorAll(`#${workflowId} .${selector}`);
    steps.forEach((step, index) => {
        if (index <= stepIndex) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

/**
 * Show/hide loading spinner
 */
function showLoading(elementId, isLoading) {
    const element = document.getElementById(elementId);
    if (isLoading) {
        element.classList.add('loader-active');
    } else {
        element.classList.remove('loader-active');
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toastEl = document.getElementById('toast');
    toastEl.textContent = message;
    toastEl.className = `toast show ${type}`;

    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 4000);
}

/**
 * Smooth scroll to element
 */
function scrollToElement(element) {
    setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Set initial active tab
    document.querySelector('.tab-btn').classList.add('active');
    document.querySelector('.tab-content').classList.add('active');

    // Initialize any event listeners that need DOM to be ready
    setupStyleSelection();

    // Log app status
    console.log('✨ AI Content Generator App Initialized');
    console.log(`Demo Mode: ${DEMO_MODE}`);
});
