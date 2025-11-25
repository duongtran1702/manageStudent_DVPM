import http from 'http';

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/students',
  method: 'GET',
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  
  if (res.statusCode === 404) {
      console.error("Endpoint /students not found. Server might need a restart.");
      return;
  }

  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('Response:', data);
    console.log("✅ GET /students success");
  });
});

req.on('error', (e) => {
  console.error(`problem with request: ${e.message}`);
});

req.end();
