/**
 * Sanity Studio mounted at /studio
 *
 * Pages under this route are rendered exclusively by the Studio,
 * so the Studio metadata and styles take over the route.
 */

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export const dynamic = 'force-static';
export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
