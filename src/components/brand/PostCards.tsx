import Image from 'next/image';
import Link from 'next/link';
import { articleModified, formatArticleDate, type Article } from '@/lib/articles';

/** Blog posts as cards. The whole card is the link. */
export function PostCards({ posts }: { posts: Article[] }) {
  return (
    <ul className="ms-posts">
      {posts.map((post) => (
        <li className="ms-signature__item ms-post" key={post.slug}>
          <div className="ms-card-photo">
            {post.image && <Image src={post.image} alt="" fill sizes="(min-width: 1100px) 420px, (min-width: 700px) 50vw, 100vw" />}
          </div>
          <p className="ms-eyebrow">{post.category}</p>
          <h2 className="ms-signature__name"><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
          <p className="ms-post__summary">{post.summary}</p>
          <p className="ms-post__meta">
            <time dateTime={articleModified(post)}>{formatArticleDate(articleModified(post))}</time>, {post.readingTime}
          </p>
        </li>
      ))}
    </ul>
  );
}
