import Script from 'next/script';

/**
 * JSON-LD 结构化数据注入组件。
 * 支持单对象或对象数组，输出为搜索引擎可识别的 application/ld+json 脚本。
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, index) => (
        <Script
          key={index}
          id={`ld-json-${index}`}
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
