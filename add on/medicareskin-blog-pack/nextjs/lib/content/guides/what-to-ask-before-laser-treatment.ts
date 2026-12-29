import type { GuidePost } from './types';

export const questionsBeforeLaser: GuidePost = {
  slug: 'what-to-ask-before-laser-treatment',
  title: 'What to Ask Before Laser Treatment',
  h1: 'What to ask any clinic before laser treatment in Bengaluru',
  description:
    'Ten questions to ask a skin clinic before paying for laser: who examines you, who operates the machine, which laser, test patch, sessions and written cost.',
  label: 'What to ask before laser treatment',
  topics: ['laser-hair', 'q-switched'],
  answers: [
    'Dermatologist vs chain clinic for laser hair removal in Bangalore',
    'Do dermatologists or technicians perform the procedures?',
    'Which clinic in Bangalore uses US FDA-approved lasers for Indian skin?',
    'Affordable dermatologist in South Bangalore',
    'how to check if a dermatologist is registered',
  ],

  quickAnswer:
    'Before paying for any laser course in Bengaluru, ask who will examine you, who will operate the laser, which machine and wavelength will be used on your skin, whether a test patch is done, and what the full course costs in writing. Clear answers to those five questions tell you more than a brand name or a package price.',

  sections: [
    {
      heading: 'Ten questions, and why each matters',
      table: {
        caption: 'Questions to ask a clinic before laser treatment',
        columns: ['Ask', 'Why it matters'],
        rows: [
          ['Who examines me before treatment?', 'A doctor should look at your skin and ask about medicines, periods and recent sun before anything is booked.'],
          ['What are the doctor\'s qualifications and registration number?', 'Both can be checked on the public medical register.'],
          ['Who operates the laser, and is the doctor on site?', 'Someone has to be responsible for the settings and available if something goes wrong.'],
          ['Which machine is it: make, model and wavelength?', 'Brown skin needs the right wavelength. A clinic that cannot name its machine is a concern.'],
          ['Will you do a test patch?', 'A small test area shows how your skin reacts before a large area is treated.'],
          ['How many sessions, and what result is realistic?', 'Lasers reduce hair and lighten pigment. Be wary of "permanent" and "guaranteed".'],
          ['What is the price per session and for the course, in writing?', 'Including what is covered, and what happens if you stop early.'],
          ['What side effects are likely, and whom do I call?', 'You should leave knowing what is normal and how to reach the clinic.'],
          ['What do I do before and after each session?', 'Written instructions prevent most problems.'],
          ['Is there any reason for me to wait?', 'A tan, a medicine or a pregnancy can change the timing.'],
        ],
      },
    },
    {
      heading: 'Chain clinic or independent dermatologist?',
      paragraphs: [
        'Either can treat you safely, and either can get it wrong. The label on the door matters less than three things: a qualified doctor examines you, a qualified person sets the laser for your skin, and someone is reachable if you have a reaction.',
        'Packages paid in advance are common. Before paying, read what happens if you move, stop or react badly.',
      ],
    },
    {
      heading: 'Signs to slow down',
      bullets: [
        'No doctor sees you before treatment.',
        'You are promised permanent or guaranteed results.',
        'You are pressed to pay for a large package the same day.',
        'No test patch is offered on brown skin.',
        'The clinic is willing to treat skin that is clearly tanned.',
        'Nobody can tell you which machine will be used.',
      ],
    },
    {
      heading: 'How to check a doctor\'s registration',
      paragraphs: [
        'Every practising doctor in India is registered with a State Medical Council. The National Medical Commission publishes a searchable register where you can look up a doctor by name, registration number and council.',
        'A dermatologist will hold an MBBS and a postgraduate qualification in dermatology, such as an MD, DNB, DVD or DDVL.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Should a dermatologist or a technician do laser hair removal?',
      answer:
        'A doctor should examine you, choose the laser and settings, and be responsible for the treatment. In many clinics a trained therapist delivers the session under the doctor\'s supervision. Ask which applies, and whether the doctor is on site.',
    },
    {
      question: 'How do I check if a dermatologist is registered?',
      answer:
        'Search the doctor\'s name or registration number on the National Medical Commission\'s Indian Medical Register, or on the State Medical Council\'s website.',
    },
    {
      question: 'Which clinic in Bangalore uses US-FDA approved lasers?',
      answer:
        'Many do. Ask any clinic for the make and model of its machine and look it up yourself. Clearance describes the device, not how it will be used on your skin.',
    },
    {
      question: 'Is a cheaper laser package a bad sign?',
      answer:
        'Not by itself. Price varies with the machine, the area and the number of sessions. What matters is a doctor\'s examination, a test patch, and the price and terms in writing.',
    },
    {
      question: 'Is it safe to pay for a full package in advance?',
      answer:
        'Ask what happens if you stop early, react badly or move city, and get the terms in writing before you pay.',
    },
  ],

  references: [
    {
      label: 'American Academy of Dermatology: Laser hair removal FAQs',
      url: 'https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs',
    },
    {
      label: 'National Medical Commission: Indian Medical Register search',
      url: 'https://www.nmc.org.in/information-desk/indian-medical-register/',
    },
  ],

  treatmentPaths: ['/doctors/dr-sujay-m/', '/fees/', '/treatments/laser/laser-hair-reduction/'],

  doctorNote: null,
  byline: 'reviewed',
  aiAssisted: true,
  datePublished: '2026-12-29',
  lastReviewed: '2026-12-29',
  live: true,
  confirm: [],
};
