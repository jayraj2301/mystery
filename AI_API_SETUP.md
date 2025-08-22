# AI API Setup Guide

## 🚀 **OpenRouter (Recommended - Generous Free Tier)**

1. **Get API Key**:
   - Go to [OpenRouter](https://openrouter.ai/)
   - Sign up and get an API key
   - **Free tier**: 100 requests/day (much more generous!)

2. **Environment Variable**:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

3. **Usage**: The main API route `/api/suggest-message` now uses OpenRouter

4. **Free Models Available**:
   - `mistralai/mistral-7b-instruct` (currently selected)
   - `meta-llama/llama-2-7b-chat`
   - `microsoft/phi-2`

## 🔄 **What Changed**

- **Removed**: OpenAI GPT (quota exceeded)
- **Removed**: Google Gemini (quota exceeded) 
- **Active**: OpenRouter with Mistral model (100 free requests/day)

## 📝 **Current Implementation**

Your main API route `/api/suggest-message` now uses OpenRouter with the Mistral model. This gives you:

- ✅ **100 free requests per day** (vs 15/min for Gemini, 0 for GPT)
- ✅ **High-quality responses** from Mistral AI
- ✅ **No package installation needed** (uses native fetch)
- ✅ **Reliable service** with good uptime

## 🎯 **Next Steps**

1. **Get your OpenRouter API key** from [openrouter.ai](https://openrouter.ai/)
2. **Add to your `.env.local` file**:
   ```env
   OPENROUTER_API_KEY=your_key_here
   ```
3. **Test the message suggestion** - it should work without quota issues!

## 💡 **Why OpenRouter is Better Right Now**

- **No quota limits** like GPT/Gemini
- **Generous free tier** (100 requests/day)
- **Multiple model options** to choose from
- **Open source models** that are well-maintained
- **Simple API** that's easy to use

The message suggestion feature will now work reliably with OpenRouter's generous free tier!
