// 等待整个 HTML 页面加载完毕后执行
    document.addEventListener('DOMContentLoaded', () => {
      
      const quoteDisplayElement = document.getElementById('quote-display');
      const getQuoteButton = document.getElementById('get-quote-btn');

      // --- 动态核心逻辑 ---
      async function fetchAndDisplayQuote() {
        // 步骤 1: JavaScript 向后端服务器发起“请求”
        // 我们使用了 fetch API，这是现代浏览器内置的强大工具
        // 注意地址和我们 server.js 中定义的 API 接口完全一致
        const response = await fetch('http://localhost:3001/api/quote');
        
        // 步骤 2: 等待并解析后端返回的 JSON 数据
        const data = await response.json(); // data 将会是 { quote: "某句名言" } 的形式
        
        // 步骤 3: 将获取到的动态数据，更新到 HTML 页面指定的位置
        // 这是“动态页面”最直观的体现：只有 h2 标签里的内容变了！
        quoteDisplayElement.textContent = data.quote;
      }

      // 将我们的核心函数绑定到按钮的点击事件上
      getQuoteButton.addEventListener('click', fetchAndDisplayQuote);

      // 可以在页面加载时就先获取一次
      fetchAndDisplayQuote(); 
    });

 