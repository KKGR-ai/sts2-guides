import Link from 'next/link';

type ArticleCardProps = {
  href: string;
  title: string;
  description: string;
  tag?: string;
  tagColor?: string;
};

export default function ArticleCard({ href, title, description, tag, tagColor }: ArticleCardProps) {
  return (
    <Link
      href={href}
      className="block bg-[#161b22] border border-[#21262d] rounded-lg p-6 hover:border-[#f0883e]/40 hover:bg-[#1a1f28] transition-all group"
    >
      {tag && (
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-3 ${tagColor ?? 'bg-[#f0883e]/15 text-[#f0883e]'}`}>
          {tag}
        </span>
      )}
      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#f0883e] transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </Link>
  );
}
