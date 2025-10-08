// Simple test to verify Gemini API integration
import { generateFriendlyReply } from './src/lib/gemini.ts';

// Mock environment variable for testing
process.env.VITE_GEMINI_API_KEY = 'AIzaSyAKLBwnyx9fRgwJ7qqUAH4SemQhZ7knUL4';

async function testGemini() {
  try {
    console.log('Testing Gemini API integration...');
    const response = await generateFriendlyReply('Hello, I am feeling stressed about my exams');
    console.log('✅ Gemini API Response:', response);
    console.log('✅ Chat integration is working properly!');
  } catch (error) {
    console.error('❌ Error testing Gemini API:', error.message);
  }
}

testGemini();
