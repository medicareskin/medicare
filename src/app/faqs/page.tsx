import type { Metadata } from 'next';
import { meta, jsonLd, breadcrumbs } from '@/lib/metadata';
import { BookingBand, Crumbs, FaqList } from '@/components/brand/Sections';
import { Icon } from '@/components/brand/Icon';
import { brandClinic, waHref } from '@/lib/brand-clinic';

export const metadata: Metadata = meta(
  'Patient FAQs & Clinical Care Guide | Medicare Skin Bengaluru',
  'Frequently asked questions about dermatology consultations, acne scars, melasma, laser hair reduction, PRP/GFC costs, and clinic location near Yelachenahalli Metro.',
  '/faqs/'
);

const faqCategories = [
  {
    category: 'Consultation & Clinical Assessment',
    questions: [
      {
        q: 'Who conducts the medical consultation at Medicare Skin?',
        a: 'Every diagnostic assessment and treatment consultation is performed directly by Dr. Sujay M (MBBS, DDVL), a Consultant Dermatologist with over 18 years of experience. We do not delegate clinical evaluations to non-medical technicians or sales coordinators.'
      },
      {
        q: 'What should I bring to my first appointment?',
        a: 'Please bring a list of your current skincare products, any recent topical prescriptions, blood test reports (such as thyroid or hormonal panels if evaluating hair fall or cystic acne), and any history of known drug allergies.'
      },
      {
        q: 'How long does a consultation typically take?',
        a: 'A thorough initial consultation lasts approximately 20 to 30 minutes, allowing adequate time for detailed clinical history, dermoscopic examination of skin or scalp, and unhurried discussion of treatment choices.'
      }
    ]
  },
  {
    category: 'Pigmentation, Melasma & Dark Spots',
    questions: [
      {
        q: 'Can melasma be permanently cured in a few sessions?',
        a: 'Melasma is a chronic, relapsing pigmentary condition influenced by hormones, heat, and ultraviolet radiation. Treatment aims to lighten and control the pigmentation safely; complete permanent eradication cannot be ethically guaranteed. Long-term maintenance with broad-spectrum tinted sun protection is essential.'
      },
      {
        q: 'Is Q-Switched laser safe for Indian skin phototypes?',
        a: 'Yes, when calibrated at conservative, low-fluence toning parameters by an experienced dermatologist. High energy levels on Indian skin (Fitzpatrick IV–VI) risk post-inflammatory rebound hyperpigmentation. Dr. Sujay M customizes pulse widths to shatter melanin clusters without thermal damage to the surrounding skin.'
      }
    ]
  },
  {
    category: 'Acne & Atrophic Scar Remodeling',
    questions: [
      {
        q: 'Can topical creams repair pitted, indented acne scars?',
        a: 'Topical creams and serums cannot lift indented atrophic scars (rolling, boxcar, or icepick morphology) because the damage resides deep in the reticular dermis with lost collagen or fibrotic tethering. Structural treatments like subcision, MNRF, and TCA CROSS are required to physically lift the depression.'
      },
      {
        q: 'How much downtime is expected after acne scar resurfacing?',
        a: 'Redness for 2 to 5 days is usual. Bruising after subcision can last up to 2 weeks. Dr. Sujay explains what to expect for your plan before you start.'
      }
    ]
  },
  {
    category: 'Hair Fall, PRP & Growth Factor Therapy (GFC)',
    questions: [
      {
        q: 'How many sessions of PRP or GFC are required for hair thinning?',
        a: 'Usually 3 to 4 sessions about 4 weeks apart, then occasional top-ups. PRP is used once the cause of hair fall has been checked.'
      },
      {
        q: 'Can biological therapies revive completely bald areas?',
        a: 'No. PRP and GFC act on existing miniaturizing hair follicles by increasing vascularization and extending the active growth phase. They cannot revive areas where follicles have been completely absent and fibrosed for years; surgical hair transplantation is indicated for completely bare areas.'
      }
    ]
  },
  {
    category: 'Clinic Location, Metro Access & Appointments',
    questions: [
      {
        q: 'Where is Medicare Skin Clinic located and is there parking?',
        a: 'The clinic is situated at 30/3, 2nd Main, 2nd Cross, Jyothi Layout, Kanakapura Main Road, about 2 minutes\' walk from Yelachenahalli Metro Station (Green Line) in South Bengaluru. Ample parking is available. The clinic is open Monday to Saturday, 10:00 am to 6:00 pm, and closed on Sunday.'
      },
      {
        q: 'How do I book or reschedule an appointment?',
        a: 'You can submit an online request through our Book Consultation page, message our desk directly on WhatsApp, or call +91 92428 55707. We confirm slots with each patient directly before scheduling.'
      }
    ]
  }
];

export default function FaqsPage() {
  const breadcrumbList = [
    { name: 'Home', path: '/' },
    { name: 'FAQs', path: '/faqs/' }
  ];

  const allQuestions = faqCategories.flatMap((cat) => cat.questions);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allQuestions.map((q) => ({
      '@type': 'Question',
      name: q.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.a
      }
    }))
  };

  return (
    <div className="ms">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs(breadcrumbList)) }} />
      <div className="ms-container">
        <Crumbs current="Questions" />
        <header className="ms-page-hero">
          <p className="ms-eyebrow">Questions</p>
          <h1>Frequently asked questions</h1>
          <p className="ms-lead">
            Answers about consultations, melasma, acne scars, laser hair reduction, hair treatments and visiting the clinic.
          </p>
          <div className="ms-hero__actions" data-hide-fab>
            <a className="ms-link-icon ms-link-quiet" href={brandClinic.phoneLink}><Icon name="phone" /> Call&nbsp;{brandClinic.phoneDisplay}</a>
            <a className="ms-link-icon ms-link-quiet" href={waHref()} rel="noopener"><Icon name="chat" /> Ask on WhatsApp</a>
          </div>
        </header>
        {faqCategories.map((group) => (
          <section className="ms-treatment-group" key={group.category} aria-label={group.category}>
            <header><h2>{group.category}</h2></header>
            <FaqList items={group.questions.map((f) => ({ q: f.q, a: f.a, text: f.a }))} />
          </section>
        ))}
      </div>
      <BookingBand />
    </div>
  );
}
