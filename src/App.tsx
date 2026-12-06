/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Page01Cover } from './components/slides/Page01Cover';
import { Page02About } from './components/slides/Page02About';
import { Page03WorkExperience } from './components/slides/Page03WorkExperience';
import { Page04CommunityExperience } from './components/slides/Page04CommunityExperience';
import { Page05Clients } from './components/slides/Page05Clients';
import { Page06ProjectMilku } from './components/slides/Page06ProjectMilku';
import { Page07ProjectMarketingTools } from './components/slides/Page07ProjectMarketingTools';
import { Page08ProjectSedaap } from './components/slides/Page08ProjectSedaap';
import { Page09ProjectAquviva } from './components/slides/Page09ProjectAquviva';
import { Page10ProjectIDMP } from './components/slides/Page10ProjectIDMP';
import { Page11ProjectAIS } from './components/slides/Page11ProjectAIS';
import { Page12ThankYou } from './components/slides/Page12ThankYou';

export default function App() {
  return (
    <main className="pdf-viewer-shell min-h-screen w-full flex flex-col items-center gap-0 p-0">
      <Page01Cover />
      <Page02About />
      <Page03WorkExperience />
      <Page04CommunityExperience />
      <Page05Clients />
      <Page06ProjectMilku />
      <Page07ProjectMarketingTools />
      <Page08ProjectSedaap />
      <Page09ProjectAquviva />
      <Page10ProjectIDMP />
      <Page11ProjectAIS />
      <Page12ThankYou />
    </main>
  );
}