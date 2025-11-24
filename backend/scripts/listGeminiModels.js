/**
 * Script to list available Gemini models
 * Run with: node backend/scripts/listGeminiModels.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listGeminiModels() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    process.exit(1);
  }

  console.log('🔍 Fetching available Gemini models...\n');

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const models = await genAI.listModels();

    console.log(`✅ Found ${models.length} models:\n`);

    models.forEach((model, index) => {
      console.log(`${index + 1}. ${model.name}`);
      console.log(`   Display Name: ${model.displayName}`);
      console.log(`   Description: ${model.description}`);
      console.log(`   Supported Methods: ${model.supportedGenerationMethods?.join(', ') || 'N/A'}`);
      console.log('');
    });

    // Recommend models for summarization
    console.log('\n📌 Recommended models for summarization:');
    const recommendedModels = models.filter(m => 
      m.supportedGenerationMethods?.includes('generateContent')
    );

    if (recommendedModels.length > 0) {
      recommendedModels.forEach(model => {
        const modelId = model.name.split('/').pop();
        console.log(`   - ${modelId}`);
      });
      
      console.log('\n💡 Update your .env file:');
      console.log(`   GEMINI_MODEL=${recommendedModels[0].name.split('/').pop()}`);
    } else {
      console.log('   No models found with generateContent support');
    }

  } catch (error) {
    console.error('❌ Error fetching models:', error.message);
    
    if (error.message.includes('API key')) {
      console.error('\n💡 Your API key might be invalid. Get a new one at:');
      console.error('   https://makersuite.google.com/app/apikey');
    }
    
    process.exit(1);
  }
}

// Run the script
listGeminiModels();
