import { useEffect } from 'react';

const API_KEY = '22211be8cee37050ce793ae41f2f7def';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const useApiTest = () => {
  useEffect(() => {
    const testApiKey = async () => {
      const testUrl = `${BASE_URL}/weather?q=London&appid=${API_KEY}&units=metric`;
      console.log('🧪 Testing API Key...');
      console.log('🔑 API Key used:', API_KEY);
      console.log('📡 Test URL:', testUrl);
      
      try {
        const response = await fetch(testUrl);
        const data = await response.json();
        
        console.log('✅ API Test Response Status:', response.status);
        console.log('📦 API Test Response Data:', data);
        
        if (response.ok) {
          console.log('✅ API Key is VALID!');
        } else {
          console.error('❌ API Key is INVALID!', data);
          console.error('⚠️ Possible reasons:');
          console.error('   1. Email not confirmed - check frontend2024zahar@gmail.com');
          console.error('   2. API key not activated yet');
          console.error('   3. Wrong API key copied');
          console.error('   4. Try using the "Default" key instead');
          console.error('');
          console.error('💡 Solutions:');
          console.error('   - Check your email and confirm the account');
          console.error('   - Try the "Default" API key: 22211be8cee37050ce793ae41f2f7def');
          console.error('   - Wait a few minutes after creating the key');
        }
      } catch (error) {
        console.error('❌ API Test Error:', error);
      }
    };

    testApiKey();
  }, []);
};

