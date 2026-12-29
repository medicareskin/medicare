import { RoutePage, routeMeta } from '@/components/brand/RoutePage';
import { routeFor } from '@/lib/content/routes';

const route = routeFor('/locations/by-metro/');

export const metadata = routeMeta(route);

export default function Page() {
  return <RoutePage r={route} />;
}
