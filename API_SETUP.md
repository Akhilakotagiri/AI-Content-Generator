# 🔑 API Setup Guide - Complete Instructions

This guide walks you through setting up all the necessary APIs for the Pear Media application.

## ⏱️ Time Required: 30-45 minutes

## 📋 Overview

You need APIs for:
1. **Text Enhancement** (NLP/LLM)
2. **Image Generation**
3. **Image Analysis** (optional)

## TEXT ENHANCEMENT APIs

### Option 1: OpenAI GPT ⭐ (Recommended)

**Why Choose OpenAI?**
- Most powerful text analysis
- Easy integration
- Flexible API
- Good documentation

**Steps:**

1. **Create Account**
   - Go to https://platform.openai.com/signup
   - Sign up with Gmail: `namepearmedia@gmail.com`
   - Verify email

2. **Get API Key**
   - Login to https://platform.openai.com
   - Go to API Keys: https://platform.openai.com/account/api-keys
   - Click "Create new secret key"
   - Copy and save securely ⚠️

3. **Add Billing**
   - Go to Billing: https://platform.openai.com/account/billing/overview
   - Add payment method (credit/debit card)
   - Set usage limits (optional)

4. **Test API**
   ```bash
   # Test with curl
   curl https://api.openai.com/v1/chat/completions \
   -H "Authorization: Bearer YOUR_API_KEY" \
   -H "Content-Type: application/json" \
   -d '{
     "model": "gpt-3.5-turbo",
     "messages": [{"role": "user", "content": "Hello!"}]
   }'
   ```

5. **Add to config.js**
   ```javascript
   OPENAI: {
       API_KEY: 'sk-xxxxxxxxxxxxxxxxxxxxxxxx',
       MODEL: 'gpt-3.5-turbo',
       ENDPOINT: 'https://api.openai.com/v1/chat/completions'
   }
   ```

**Cost**: Free $5 credit for 3 months, then pay-per-use

---

### Option 2: Cohere

**Steps:**

1. Sign up: https://dashboard.cohere.ai
2. Go to API Keys
3. Generate API key
4. Add to config.js

**Code:**
```javascript
COHERE: {
    API_KEY: 'your-cohere-api-key',
    ENDPOINT: 'https://api.cohere.ai/v1/generate'
}
```

**Cost**: Free tier with monthly limits

---

### Option 3: Hugging Face

**Steps:**

1. Sign up: https://huggingface.co/join
2. Go to Settings → API tokens
3. Create new token
4. Add to config.js

**Code:**
```javascript
HUGGING_FACE: {
    API_KEY: 'hf_xxxxxxxxxxxx',
    ENDPOINT: 'https://api-inference.huggingface.co/models'
}
```

**Cost**: Free

---

## IMAGE GENERATION APIs

### Option 1: Stability AI ⭐ (Recommended)

**Why Choose?**
- Best free tier (25 monthly credits)
- High quality images
- Easy integration
- Fast generation

**Steps:**

1. **Create Account**
   - Go to https://platform.stability.ai
   - Sign up with Gmail: `namepearmedia@gmail.com`
   - Verify email

2. **Get API Key**
   - Login to Dashboard: https://platform.stability.ai/account
   - Copy your API Key
   - Save securely ⚠️

3. **Select Engine**
   - Default: `stable-diffusion-v1-6`
   - Better quality: `stable-diffusion-xl-beta-v2-2-2`

4. **Test API**
   ```bash
   curl --request POST \
   --header "Authorization: Bearer YOUR_API_KEY" \
   --header "Content-Type: application/json" \
   --data '{
     "text_prompts": [{"text": "A cat"}],
     "cfg_scale": 7,
     "height": 512,
     "width": 512,
     "samples": 1,
     "steps": 30
   }' \
   https://api.stability.ai/v1/generate/text-to-image/stable-diffusion-v1-6
   ```

5. **Add to config.js**
   ```javascript
   STABILITY_AI: {
       API_KEY: 'sk-xxxxxxxxxxxxx',
       ENGINE_ID: 'stable-diffusion-v1-6',
       ENDPOINT: 'https://api.stability.ai/v1/generate/text-to-image'
   }
   ```

**Cost**: Free 25 credits/month, then $0.016 per 512x512 image

---

### Option 2: OpenAI DALL-E 3

**Steps:**

1. Use same OpenAI account (setup above)
2. In config.js, use same API key
3. Change model to `dall-e-3`

**Code:**
```javascript
OPENAI_DALLE: {
    API_KEY: 'sk-xxxxxxxxxxxxxxxx',
    MODEL: 'dall-e-3',
    ENDPOINT: 'https://api.openai.com/v1/images/generations'
}
```

**Cost**: $0.080 per image (1024x1024)

---

### Option 3: Replicate

**Steps:**

1. Sign up: https://replicate.com
2. Go to API tokens: https://replicate.com/account/api-tokens
3. Copy token
4. Add to config.js

**Code:**
```javascript
REPLICATE: {
    API_KEY: 'r8_xxxxxxxxxxxx',
    ENDPOINT: 'https://api.replicate.com/v1'
}
```

**Cost**: Free with limited tokens, then pay-per-use

---

### Option 4: Hugging Face Diffusion

**Steps:**

1. Use Hugging Face account (setup above)
2. Use same API key
3. Select model: `stabilityai/stable-diffusion-2`

**Code:**
```javascript
HF_IMAGE_GEN: {
    API_KEY: 'hf_xxxxxxxxxxxx',
    MODEL: 'stabilityai/stable-diffusion-2',
    ENDPOINT: 'https://api-inference.huggingface.co/models'
}
```

**Cost**: Free (limited inference time)

---

## IMAGE ANALYSIS APIs

### Option 1: Google Cloud Vision ⭐

**Steps:**

1. Go to https://cloud.google.com/vision
2. Click "Get Started"
3. Create new project
4. Enable Vision API
5. Create service account
6. Download JSON key
7. Use in backend (not frontend for security)

**Cost**: Free 1000 requests/month

---

### Option 2: AWS Rekognition

**Steps:**

1. Create AWS account: https://aws.amazon.com
2. Go to Rekognition
3. Create IAM user with Rekognition permissions
4. Get access keys

**Cost**: Free tier available

---

### Option 3: Azure Computer Vision

**Steps:**

1. Create Azure account
2. Create Computer Vision resource
3. Get API key and endpoint
4. Implement in backend

**Cost**: Free tier available

---

## 📝 Complete config.js Template

```javascript
const API_CONFIG = {
    // TEXT APIs
    OPENAI: {
        API_KEY: 'sk-YOUR_OPENAI_KEY',
        MODEL: 'gpt-3.5-turbo',
        ENDPOINT: 'https://api.openai.com/v1/chat/completions'
    },
    
    COHERE: {
        API_KEY: 'YOUR_COHERE_KEY',
        ENDPOINT: 'https://api.cohere.ai/v1/generate'
    },
    
    HUGGING_FACE: {
        API_KEY: 'hf_YOUR_HF_KEY',
        ENDPOINT: 'https://api-inference.huggingface.co/models'
    },
    
    // IMAGE GENERATION
    STABILITY_AI: {
        API_KEY: 'sk-YOUR_STABILITY_KEY',
        ENGINE_ID: 'stable-diffusion-v1-6',
        ENDPOINT: 'https://api.stability.ai/v1/generate/text-to-image'
    },
    
    REPLICATE: {
        API_KEY: 'r8_YOUR_REPLICATE_TOKEN',
        ENDPOINT: 'https://api.replicate.com/v1'
    },
    
    // IMAGE ANALYSIS
    GOOGLE_VISION: {
        API_KEY: 'YOUR_GOOGLE_VISION_KEY',
        ENDPOINT: 'https://vision.googleapis.com/v1'
    }
};
```

---

## ✅ Verification Checklist

- [ ] OpenAI API key acquired and tested
- [ ] Stability AI API key acquired
- [ ] Both keys added to config.js
- [ ] API keys NOT committed to git
- [ ] .gitignore includes config.js or secrets
- [ ] DEMO_MODE set appropriately
- [ ] Credits/quota sufficient for testing
- [ ] All APIs responding correctly

---

## 🚨 Security Best Practices

⚠️ **NEVER commit API keys to GitHub!**

**How to Protect Keys:**

1. **Add to .gitignore**
   ```
   config.js
   .env
   secrets/
   ```

2. **Use Environment Variables** (for deployment)
   ```javascript
   const API_KEY = process.env.OPENAI_API_KEY;
   ```

3. **Backend Proxy** (for additional security)
   - Don't expose keys in frontend code
   - Create backend proxy endpoints
   - Backend handles API calls

4. **Rate Limiting**
   - Set API limits in respective dashboards
   - Monitor usage regularly
   - Set up billing alerts

---

## 💰 Cost Summary

**Free Tier Usage (Per Month)**:
- OpenAI: $5 credit (3 months)
- Stability AI: 25 images
- Replicate: Free tier available
- Hugging Face: Free (limited)
- Google Vision: 1000 requests

**Total**: Completely free to start!

---

## 🔗 Quick Links Summary

| API | Sign Up | Docs | Free Tier |
|-----|---------|------|-----------|
| OpenAI | https://platform.openai.com | [Docs](https://platform.openai.com/docs) | $5 |
| Stability | https://platform.stability.ai | [Docs](https://platform.stability.ai/docs) | 25/mo |
| Replicate | https://replicate.com | [Docs](https://replicate.com/docs) | Token |
| Hugging Face | https://huggingface.co | [Docs](https://huggingface.co/docs) | Limited |
| Google Vision | https://cloud.google.com/vision | [Docs](https://cloud.google.com/vision/docs) | 1000 |

---

## 🆘 Troubleshooting

**"Invalid API Key"**
- Check for extra spaces
- Verify key is not expired
- Regenerate key if necessary

**"Quota Exceeded"**
- Check usage in API dashboard
- Wait for quota reset
- Upgrade plan if needed

**"CORS Error"**
- APIs blocked by browser
- Solution: Use backend proxy
- Or deploy to server

**"Rate Limited"**
- Too many requests per minute
- Add delay between calls
- Upgrade API plan

---

Next Steps: See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting instructions.
