# 🍐 Pear Media - Text & Image Generation Tool

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](YOUR_GITHUB_REPO_URL)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen)]()

A modern, AI-powered web application that integrates multiple APIs to perform text enhancement and image generation workflows. Built with HTML/CSS/JavaScript, featuring a beautiful UI and comprehensive API integration capabilities.

## 🎯 Features

### Text Enhancement Workflow
- **Text Analysis**: Analyzes tone, intent, and conceptual elements
- **Prompt Enhancement**: Intelligently enhances prompts optimized for image generation
- **Image Generation**: Creates multiple image variations from enhanced prompts
- **Approval Flow**: User can review and approve enhanced prompts before generation

### Image Processing Workflow
- **Image Analysis**: Detects objects, themes, styles, and color palettes
- **Style Variations**: Generate variations in multiple styles (Realistic, Artistic, Anime, Abstract, Vintage)
- **Multi-Style Generation**: Create variations with different artistic styles
- **URL & Upload Support**: Accept images via file upload or external URLs

## 🏗️ Project Structure

```
pearmedia/
├── index.html          # Main HTML file
├── styles.css          # Complete styling
├── script.js           # Main application logic
├── config.js           # API configuration
├── .gitignore          # Git ignore file
├── README.md           # This file
├── API_SETUP.md        # API integration guide
├── DEPLOYMENT.md       # Hosting & deployment guide
└── DEMO.md            # Demo & testing guide
```

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/pearmedia.git
cd pearmedia
```

### 2. Configure API Keys
Edit `config.js` and add your API keys:

```javascript
const API_CONFIG = {
    OPENAI: {
        API_KEY: 'your-openai-api-key-here',
        // ... other config
    },
    STABILITY_AI: {
        API_KEY: 'your-stability-ai-key-here',
        // ... other config
    },
    // ... other APIs
};

// Set to false to use real APIs
const DEMO_MODE = false;
```

### 3. Run Locally
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server)
npx http-server

# Or simply open index.html in your browser
```

Visit `http://localhost:8000` in your browser.

## 🔑 API Integration

### Text Workflow APIs

#### OpenAI GPT
- **Function**: Text analysis and prompt enhancement
- **Sign Up**: https://platform.openai.com
- **Free Tier**: $5 credits
- **Implementation**: Already integrated in `analyzeTextWithAPI()`

#### Alternative: Cohere or Hugging Face
- **Cohere**: https://cohere.ai
- **Hugging Face**: https://huggingface.co

### Image Generation APIs

#### Stability AI (Recommended)
- **Function**: Image generation from text prompts
- **Sign Up**: https://platform.stability.ai
- **Free Tier**: 25 monthly credits
- **Implementation**: Ready in `generateImagesWithAPI()`

#### Replicate
- **Function**: Multiple model options for image generation
- **Sign Up**: https://replicate.com
- **Free Tier**: Free usage with tokens

#### OpenAI DALL-E 3
- **Function**: High-quality image generation
- **Sign Up**: https://platform.openai.com
- **Pricing**: Pay per image

#### Hugging Face
- **Function**: Multiple diffusion models
- **Sign Up**: https://huggingface.co
- **Free Tier**: Limited inference time

### Image Analysis APIs

#### Google Cloud Vision
- **Function**: Object detection, scene analysis
- **Sign Up**: https://cloud.google.com/vision
- **Free Tier**: 1000 requests/month

## 📋 Step-by-Step Process

### Text Enhancement Workflow:
1. **Input**: User enters text prompt
2. **Analysis**: System analyzes tone, intent, and key concepts
3. **Enhancement**: Prompt is enhanced for image generation
4. **Approval**: User reviews and approves enhanced prompt
5. **Generation**: Images are generated from approved prompt
6. **Output**: Multiple image variations displayed

### Image Processing Workflow:
1. **Upload**: User uploads image or provides URL
2. **Analysis**: System detects objects, theme, style, colors
3. **Style Selection**: User selects desired style for variations
4. **Generation**: Variations created in selected style
5. **Output**: Multiple style-specific variations displayed

## 🎨 UI Overview

### Main Components:
- **Header**: Project branding and title
- **Tab Navigation**: Switch between workflows
- **Step Indicator**: Visual progress tracking
- **Input Sections**: Text/image input areas
- **Analysis Results**: Detailed detection results
- **Image Grid**: Display generated images
- **Action Buttons**: Control workflow progression
- **Loading States**: Visual feedback during API calls
- **Toast Notifications**: Real-time user feedback
- **footer**: Links and attribution

## 🔧 Configuration Guide

### Enable/Disable Demo Mode:
```javascript
// Demo mode (uses mock data - no API calls)
const DEMO_MODE = true;

// Production (uses real APIs)
const DEMO_MODE = false;
```

### Add New API:
1. Add configuration to `config.js`
2. Create API function in `script.js`
3. Update relevant workflow function to call new API
4. Test thoroughly

## 📦 Building for Production

### 1. Optimize Assets:
```bash
# Minify CSS (optional)
# Minify JS (optional)
# Compress images
```

### 2. Update Configuration:
- Remove demo data
- Add production API keys (use environment variables)
- Set `DEMO_MODE = false`

### 3. Test All Workflows:
- Test text enhancement end-to-end
- Test image analysis and variations
- Check error handling
- Verify API rate limits

## 🌐 Deployment

### Option 1: Netlify (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Connect GitHub repo to Netlify
# 3. Set environment variables for API keys
# 4. Deploy
```

### Option 2: Vercel
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel
```

### Option 3: GitHub Pages
```bash
# 1. Enable GitHub Pages in repo settings
# 2. Set branch to main
# 3. Site will be available at https://username.github.io/pearmedia
```

## 🎬 Execution Demo

Create a demo video showing:
1. **Text Workflow**: Input → Analysis → Enhancement → Generation
2. **Image Workflow**: Upload → Analysis → Style Selection → Variations
3. **API Calls**: Show real-time API responses
4. **Error Handling**: How app handles errors gracefully
5. **Final Results**: Display quality of generated content

**Video Tips**:
- Keep under 5 minutes
- Use screen recording (OBS Studio, Loom)
- Show complete workflows
- Highlight unique features
- Upload to YouTube/Google Drive

## 📝 Troubleshooting

### Common Issues:

**"API Key Invalid"**
- Verify API key in config.js
- Check API platform for active status
- Ensure proper formatting

**"CORS Error"**
- Use backend proxy for cross-origin requests
- Check API documentation for CORS headers
- Consider using server-side integration

**"Images Not Generating"**
- Check API quota/limits
- Verify enhanced prompt quality
- Review API error messages in console

**"Image Upload Not Working"**
- Check file size limits
- Verify image format (JPG, PNG, WebP)
- Check browser console for errors

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 👤 Author

**Created for Pear Media Assignment**
- Assignment Duration: 6 hours
- Project Status: Complete
- Repository: [Your GitHub Link]

## 🔗 Useful Links

- [OpenAI API Docs](https://platform.openai.com/docs)
- [Stability AI Docs](https://platform.stability.ai/docs)
- [Replicate Docs](https://replicate.com/docs)
- [Hugging Face API](https://huggingface.co/docs/hub/api)
- [Web API Documentation](https://developer.mozilla.org/en-US/docs/Web/API)

## 📞 Support

For issues, questions, or suggestions:
- Open an GitHub Issue
- Check existing documentation
- Review API error logs
- Check browser console for errors

---

**Made with ❤️ for Pear Media** | Last Updated: April 2024
