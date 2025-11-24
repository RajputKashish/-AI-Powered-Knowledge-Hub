const OpenAI = require('openai');
const geminiProvider = require('./geminiProvider');
const huggingfaceProvider = require('./huggingfaceProvider');

/**
 * LLM Service - Unified interface for multiple AI providers
 * Supports OpenAI, Google Gemini, Hugging Face (Free), and Mock mode
 * Includes automatic fallback
 */
class LLMService {
  constructor() {
    this.provider = process.env.LLM_PROVIDER || 'huggingface';
    
    // Initialize OpenAI if configured
    if (process.env.OPENAI_API_KEY) {
      try {
        this.openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY
        });
        console.log('✅ OpenAI Provider initialized');
      } catch (error) {
        console.error('❌ Failed to initialize OpenAI:', error.message);
      }
    }
    
    console.log(`🤖 LLM Service initialized with provider: ${this.provider}`);
  }

  /**
   * Main summarization method with intelligent provider selection and fallback
   * @param {string} content - Article content to summarize
   * @param {string} provider - Optional provider override ('openai', 'gemini', 'mock')
   * @returns {Promise<string>} - Generated summary
   */
  async summarize(content, provider = null) {
    const selectedProvider = provider || this.provider;

    try {
      switch (selectedProvider) {
        case 'huggingface':
          return await this.summarizeWithHuggingFace(content);
        
        case 'gemini':
          return await this.summarizeWithGemini(content);
        
        case 'openai':
          return await this.summarizeWithOpenAI(content);
        
        case 'mock':
        default:
          return await this.mockSummarize(content);
      }
    } catch (error) {
      console.error(`LLM Service Error (${selectedProvider}):`, error.message);
      
      // Automatic fallback: Try Hugging Face first (free)
      if (selectedProvider !== 'huggingface') {
        console.log('⚠️  Trying Hugging Face as fallback...');
        try {
          return await this.summarizeWithHuggingFace(content);
        } catch (fallbackError) {
          console.error('Hugging Face fallback failed:', fallbackError.message);
        }
      }
      
      throw new Error(`Failed to generate summary: ${error.message}`);
    }
  }

  /**
   * Summarize using Hugging Face (Free API)
   * @param {string} content - Article content
   * @returns {Promise<string>} - Summary text
   */
  async summarizeWithHuggingFace(content) {
    return await huggingfaceProvider.summarize(content);
  }

  /**
   * Summarize using Google Gemini
   * @param {string} content - Article content
   * @returns {Promise<string>} - Summary text
   */
  async summarizeWithGemini(content) {
    if (!geminiProvider.isConfigured()) {
      throw new Error('Gemini provider not configured. Check GEMINI_API_KEY.');
    }
    
    return await geminiProvider.summarize(content);
  }

  /**
   * Summarize using OpenAI GPT
   * @param {string} content - Article content
   * @returns {Promise<string>} - Summary text
   */
  async summarizeWithOpenAI(content) {
    if (!this.openai) {
      throw new Error('OpenAI not configured. Check OPENAI_API_KEY.');
    }

    const response = await this.openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise summaries of articles. Keep summaries under 200 words and focus on key points.'
        },
        {
          role: 'user',
          content: `Please summarize the following article:\n\n${content}`
        }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    return response.choices[0].message.content.trim();
  }

  /**
   * Mock summarization for testing without API keys
   * @param {string} content - Article content
   * @returns {Promise<string>} - Mock summary
   */
  async mockSummarize(content) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const words = content.split(' ');
    const summaryLength = Math.min(50, Math.floor(words.length / 3));
    return `[MOCK SUMMARY] ${words.slice(0, summaryLength).join(' ')}...`;
  }

  /**
   * Get current provider information
   * @returns {Object} - Provider status
   */
  getProviderStatus() {
    return {
      currentProvider: this.provider,
      geminiConfigured: geminiProvider.isConfigured(),
      openaiConfigured: !!this.openai,
      fallbackAvailable: geminiProvider.isConfigured() && !!this.openai
    };
  }
}

module.exports = new LLMService();
