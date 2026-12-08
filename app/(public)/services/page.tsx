import { SITE_URL, pageMetadata } from '@/lib/seo';

import Amc from '@/components/services/amc';
import Hero from '@/components/services/hero';
import Programming from '@/components/services/programming';
import TechnicalSupport from '@/components/services/technical-support';
import ServicesSolutionsGrid from '@/components/services/services-solutions-grid';
import ServiceSchema from '@/components/seo/ServiceSchema';

const SERVICES = [
  {
    name: 'ELV & AV Technical Support',
    serviceType: 'Technical Support',
    description:
      'On-site and remote technical support, maintenance and troubleshooting for CCTV, access control, networking and audio-visual systems across Abu Dhabi and the UAE, ensuring operational continuity for critical systems.',
    anchor: 'technical-support',
  },
  {
    name: 'System Programming & Commissioning',
    serviceType: 'Programming & Commissioning',
    description:
      'Bespoke programming, configuration and commissioning of control, automation and ELV systems that seamlessly unify your technological infrastructure across Abu Dhabi and the UAE.',
    anchor: 'programming',
  },
  {
    name: 'Annual Maintenance Contracts (AMC)',
    serviceType: 'Annual Maintenance Contract',
    description:
      'Preventive and corrective annual maintenance contracts (AMC) for CCTV, access control, AV and ELV systems, keeping critical infrastructure running reliably across Abu Dhabi and the UAE.',
    anchor: 'amc',
  },
];

export const metadata = pageMetadata({
  title: "ELV & AV Services in Abu Dhabi | AMC & Support – ETS Smart",
  description: "ETS Smart offers ELV, AV & IT services in Abu Dhabi — technical support, AMC, programming & commissioning for CCTV, access control & AV systems across UAE.",
  path: "/services",
});


export default function ServicesPage() {
  return (
    <div>
      {SERVICES.map((service) => (
        <ServiceSchema
          key={service.anchor}
          name={service.name}
          description={service.description}
          serviceType={service.serviceType}
          url={`${SITE_URL}/services#${service.anchor}`}
        />
      ))}
      <Hero />
      <TechnicalSupport />
      <Programming />
      <Amc />
      <ServicesSolutionsGrid />
    </div>
  );
}
