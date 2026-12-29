/**
 * Lists the approved new guides. Put it on the blog index page so the new
 * guides are linked from /blog/ the day they go live:
 *
 *   // app/blog/page.tsx
 *   import { GuideList } from '../../components/GuideList';
 *   ...
 *   <GuideList />
 *
 * Renders nothing while no new guide is approved, so it is safe to add now.
 * Server component.
 */

import Link from 'next/link';
import { guidePath, liveGuidePosts } from '../lib/content/guides';
import content from './content.module.css';
import styles from './templates/templates.module.css';

export function GuideList({ heading = 'More patient guides' }: { heading?: string }) {
  const posts = liveGuidePosts();
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="more-guides">
      <h2 id="more-guides">{heading}</h2>
      <ul className={styles.guideList}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={guidePath(post)}>{post.label}</Link>
            <span className={content.sub}>{post.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
