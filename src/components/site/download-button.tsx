import { Download } from 'lucide-react';
import { APP_DOWNLOAD_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

type DownloadButtonProps = {
  /** 按钮尺寸 */
  size?: 'default' | 'large';
  /** 是否展示箭头/图标 */
  className?: string;
  /** 可访问性标签 */
  ariaLabel?: string;
};

/**
 * 全站唯一的转化按钮：免费获取下载地址。
 * 指向漫画屋 Android APK 官方直链，点击即开始下载。
 */
export function DownloadButton({
  size = 'default',
  className,
  ariaLabel = '免费获取漫画屋APP下载地址',
}: DownloadButtonProps) {
  return (
    <a
      href={APP_DOWNLOAD_URL}
      aria-label={ariaLabel}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground shadow-soft transition-all duration-200 ease-out hover:scale-[1.03] hover:bg-[#f03e74] hover:shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        size === 'default' ? 'h-12 px-7 text-base' : 'h-14 px-9 text-lg',
        className,
      )}
    >
      <Download className="size-5 transition-transform duration-200 group-hover:translate-y-0.5" />
      免费获取下载地址
    </a>
  );
}
