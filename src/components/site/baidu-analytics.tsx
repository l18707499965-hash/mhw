import Script from 'next/script';

/**
 * 百度统计代码接入。
 * 使用 Next.js Script 组件异步加载，不阻塞页面渲染。
 */
export function BaiduAnalytics({ id }: { id: string }) {
  return (
    <Script id="baidu-tongji" strategy="afterInteractive">
      {`
        var _hmt = _hmt || [];
        (function() {
          var hm = document.createElement("script");
          hm.src = "https://hm.baidu.com/hm.js?${id}";
          hm.async = 1;
          var s = document.getElementsByTagName("script")[0];
          s.parentNode.insertBefore(hm, s);
        })();
      `}
    </Script>
  );
}
