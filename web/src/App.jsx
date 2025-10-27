// server/web/src/App.jsx
import { useEffect, useState } from 'react';
import request from './utils/request';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    request.get('/api/hello')
      .then(data => {
        setMessage(data.message);
      })
      .catch(error => {
        console.error('请求失败:', error);
      });
  }, []);

  return (
    <div>
      {message}
      <p>1111</p>
    </div>
  );
}

export default App;