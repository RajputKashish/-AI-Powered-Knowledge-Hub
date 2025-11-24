const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Gemini Provider for Google Generative AI
 * Handles article summarization using Google's Gemini models
 */
class GeminiProvider {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.modelName = process.env.GEMINI_MODEL || 'gemini-pro';
    
    if (!this.apiKey) {
      console.warn('⚠️  GEMINI_API_KEY not found in environment variables');
      return;
    }

    try {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
      
      // Try different model name formats
      const modelVariants = [
        this.modelName,
        `models/${this.modelName}`,
        'gemini-pro',
        'models/gemini-pro'
      ];
      
      // Use the first variant for now
      this.model = this.genAI.getGenerativeModel({ model: this.modelName });
      console.log(`✅ Gemini Provider initialized with model: ${this.modelName}`);
    } catch (error) {
      console.error('❌ Failed to initialize Gemini Provider:', error.message);
    }
  }

  /**
   * Generate a summary of the provided content using Gemini
   * @param {string} content - The article content to summarize
   * @returns {Promise<string>} - The generated summary
   */
  async summarize(content) {
    if (!this.genAI || !this.model) {
      throw new Error('Gemini Provider not initialized. Check your GEMINI_API_KEY.');
    }

    try {
      const prompt = `You are an expert Content Summarizer for a secure Knowledge Hub. Your output must be a concise, professional summary formatted into exactly two distinct paragraphs.

Paragraph 1: Must cover the main topic, key findings, and purpose of the article.

Paragraph 2: Must discuss the implications, conclusions, or next steps suggested by the article.

Do NOT use bullet points, lists, or any introductory phrases like "The article summarizes...".

Article content:
${content}`;
      
      const result = await this.model.generateContent(prompt);
      
      // Safe extraction - handles different SDK versions
      let summaryText = '';
      
      // Try different response structures
      if (result.response) {
        // Newer SDK versions
        if (typeof result.response.text === 'function') {
          summaryText = result.response.text();
        } else if (result.response.text) {
          summaryText = result.response.text;
        } else if (result.response.candidates && result.response.candidates[0]) {
          const candidate = result.response.candidates[0];
          if (candidate.content && candidate.content.parts && candidate.content.parts[0]) {
            summaryText = candidate.content.parts[0].text;
          }
        }
      }

      if (!summaryText) {
        throw new Error('Failed to extract summary from Gemini response');
      }

      return summaryText.trim();
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Provide helpful error messages
      if (error.message.includes('404') || error.message.includes('not found')) {
        throw new Error(`Gemini model "${this.modelName}" not found. Try: gemini-pro, gemini-1.5-pro, or gemini-1.5-flash`);
      } else if (error.message.includes('API key')) {
        throw new Error('Invalid Gemini API key. Please check your GEMINI_API_KEY.');
      } else if (error.message.includes('quota')) {
        throw new Error('Gemini API quota exceeded. Please try again later.');
      }
      
      throw new Error(`Gemini summarization failed: ${error.message}`);
    }
  }

  /**
   * List available Gemini models (helper function for debugging)
   * @returns {Promise<Array>} - List of available models
   */
  async listModels() {
    if (!this.genAI) {
      throw new Error('Gemini Provider not initialized');
    }

    try {
      const models = await this.genAI.listModels();
      return models.map(model => ({
        name: model.name,
        displayName: model.displayName,
        description: model.description,
        supportedMethods: model.supportedGenerationMethods
      }));
    } catch (error) {
      console.error('Failed to list Gemini models:', error);
      throw error;
    }
  }

  /**
   * Check if the provider is properly configured
   * @returns {boolean}
   */
  isConfigured() {
    return !!(this.genAI && this.model && this.apiKey);
  }
}

module.exports = new GeminiProvider();
