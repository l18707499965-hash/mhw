import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  /** 小标签，如 FEATURES */
  eyebrow?: string;
  /** 区块主标题 */
  title: React.ReactNode;
  /** 副标题描述 */
  description?: React.ReactNode;
  align?: 'center' | 'left';
  className?: string;
};

/** 统一的区块标题：小标签 + H2 + 描述 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-sm font-medium text-accent-foreground">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
