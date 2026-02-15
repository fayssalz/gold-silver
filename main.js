const axios = require('axios');

const getExchangeRate = async () => {
  const url = 'https://apionline.emiratesnbd.com/a/o/retail/payments/v1/currencies/preferred-rate';
  const accessToken = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBVVRIX0RFRkFVTFRfVVNFUiIsInJvbGVzIjpbXSwiZXhwIjoxNzcwNDg3MjUyLCJ0b2tlbi1jbGFpbSI6IkJ5N1dIZTkyYVk4QXF2ZjJTc3pjWU11Qy0rX2prVHhWaDdvcWowT0pqNGc4Ty0rX1dPZ3d3enk3Vm5iNmt0b01VVWZaUnBJY0I5c2RBU1ZnZnpzckg0Z1JTUTlXRXJJdWYzUU05NFJSa0ZCclVBY0RvNFJMWHE0YnJScHQtK19WTEVBQXord1ZNOGNZWGo1UDJBUWYwYzU4aDJaWDAzYVNubXRNdmVWdWxIUktkcXZsbU1zMG5GSGgxNEdVcHJGTisyN1Eza3NBdDJkcks3bTZseFlVcUNlbVY1dkNyNC0rX1JBNnRNZk0rNlNBWkpqcFJQa25LNzhtbWVKSk1YSXZWSThJVEh0Q0QwMG15UHhNS3dDejNsWXhMUExrWTRoMjVYNHREK242bWhJaFZKMGtxZzQ5N1NZZXlYZlYxWnZlbkxOS052TTcwWENvaG4xNnpxdXJVVFJlVmZyeHFvOHE2cWZWc1pGYUoyODhrUG1kdGpzWUNGRjR6cnNWTkdhWlAzTDhmZGc1YmVSQzctK196UllkamdmZHFaQ0M5ei0rX0lqazlMK21TZGM1N09NOUphUEVvVjA0azFFSWxibzBSNk9kSVJGVHV0bWNMRm5wTFZ6R3laZk5aYllPemFtcGNvQmlZYzBISnRxT2hPSVllYjZLd0pWS200eWRJV2w0anZvZXhJQjE5VXlTZnJ4bnE3M1h4WUZqK2s5SlJSdEIzSzM4OGRuZkkrSCt4Rzh1OGw4cW95WVJ0S0tBd1FxVG5HdkM3LStfOVN1NkdYRXgySzR4dzA0dzdBVVZiMnBibW4wNzlVMTdrdnJHWnY1UEJhckVOQ1N0S0k4SHdWVm1IU1hUMWlhdm9pSnZsV0JYeVhpWXNvQ0kyeXRqTng5aytOQUE9PSIsImlhdCI6MTc3MDQ4MzY1Mn0.arAUNku_kOh3zc8PrEFXA89_9TYEk5zEUrKfSPah-Gs';

  try {
    const response = await axios.get(url, {
      params: {
        destinationAmount: '1',
        destinationCurrency: 'XAG',
        sourceCurrency: 'AED',
        transactionType: 'self-payment'
      },
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 Edg/144.0.0.0',
        'Referer': 'https://online.emiratesnbd.com/',
        'Origin': 'https://online.emiratesnbd.com'
      }
    });

    console.log('Rate Data:', response.data);

  } catch (error) {
    if (error.response) {
      // The server responded with a status code out of the 2xx range
      console.error('Error Status:', error.response.status);
      console.error('Error Data:', error.response.data);
    } else {
      console.error('Error Message:', error.message);
    }
  }
};

getExchangeRate();
