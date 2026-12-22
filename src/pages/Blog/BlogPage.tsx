import React from 'react';
import { ExternalLink } from 'lucide-react';
import { TopBar } from '../../components/navigation/TopBar';
import { Card } from '../../components/common/Card';
import { catalogService } from '../../services/catalogService';

export const BlogPage: React.FC = () => {
  const posts = catalogService.getBlogPosts();
  return (
    <div className="flex flex-col pb-6">
      <TopBar title="Blog" showBack showCart />
      <div className="p-4 flex flex-col gap-3">
        {posts.map((post) => (
          <Card key={post.id} padded={false} className="overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4 flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase text-accent">
                {post.category}
              </span>
              <h2 className="text-base font-bold text-primary leading-snug">
                {post.title}
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed">
                {post.excerpt}
              </p>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-1 hover:underline"
              >
                Read article
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
