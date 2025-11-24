const axios = require('axios');

/**
 * Hugging Face Provider - Free AI summarization
 * Uses facebook/bart-large-cnn model for summarization
 */
class HuggingFaceProvider {
  constructor() {
    this.apiUrl = 'https://api-inference.huggingface.co/models/facebook/bart-large-cnn';
    this.apiKey = process.env.HUGGINGFACE_API_KEY || 'hf_demo'; // Demo key for testing
    console.log('✅ Hugging Face Provider initialized (Free API)');
  }

  async summarize(content) {
    try {
      // Truncate content if too long (model limit ~1024 tokens)
      const maxLength = 3000;
      const truncatedContent = content.length > maxLength 
        ? content.substring(0, maxLength) + '...' 
        : content;

      const response = await axios.post(
        this.apiUrl,
        {
          inputs: truncatedContent,
          parameters: {
            max_length: 200,
            min_length: 50,
            do_sample: false
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      if (response.data && response.data[0] && response.data[0].summary_text) {
        return response.data[0].summary_text.trim();
      }

      throw new Error('Invalid response from Hugging Face API');
    } catch (error) {
      console.error('Hugging Face API Error:', error.message);
      
      if (error.response?.status === 503) {
        throw new Error('Model is loading, please try again in 20 seconds');
      }
      
      throw new Error(`Hugging Face summarization failed: ${error.message}`);
    }
  }

  isConfigured() {
    return true; // Always available (uses free API)
  }
}

module.exports = new HuggingFaceProvider();
