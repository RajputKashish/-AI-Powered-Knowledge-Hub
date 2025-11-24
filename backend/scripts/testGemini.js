/**
 * Test script for Gemini summarization
 * Run with: node backend/scripts/testGemini.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const geminiProvider = require('../src/services/geminiProvider');

async function testGemini() {
  console.log('🧪 Testing Gemini Summarization...\n');

  const testArticle = `
    Artificial Intelligence has revolutionized the way we interact with technology. 
    Machine learning algorithms can now process vast amounts of data to identify 
    patterns and make predictions. Deep learning, a subset of machine learning, 
    uses neural networks to mimic human brain functions. Natural language processing 
    enables computers to understand and generate human language. Computer vision 
    allows machines to interpret visual information. These technologies are being 
    applied in healthcare for disease diagnosis, in autonomous vehicles for 
    navigation, in finance for fraud detection, and in many other fields.
  `;

  try {
    console.log('📝 Test Article:');
    console.log(testArticle.trim());
    console.log('\n⏳ Generating summary...\n');

    const summary = await geminiProvider.summarize(testArticle);

    console.log('✅ Summary Generated Successfully!\n');
    console.log('📄 Summary:');
    console.log(summary);
    console.log('\n✨ Test passed! Gemini is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('\n💡 Troubleshooting:');
    console.error('   1. Check your GEMINI_API_KEY in .env');
    console.error('   2. Verify the API key at: https://makersuite.google.com/app/apikey');
    console.error('   3. Try changing GEMINI_MODEL to: gemini-1.5-pro or gemini-1.5-flash');
    process.exit(1);
  }
}

// Run the test
testGemini();
