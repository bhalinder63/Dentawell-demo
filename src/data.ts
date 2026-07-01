import { Service, Doctor, Testimonial } from './types';

export const services: Service[] = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description: 'Expert endodontic care using advanced rotary files for a precise, painless, and single-sitting experience.',
    iconName: 'Activity',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacement solutions using world-class implant systems.',
    iconName: 'Sparkles',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    description: 'Smile makeovers, veneers, and digital smile design to help you achieve your most confident look.',
    iconName: 'Smile',
  },
  {
    id: 'wisdom-tooth',
    title: 'Wisdom Tooth Extraction',
    description: 'Minimally invasive surgical removal of impacted teeth with careful focus on post-op comfort.',
    iconName: 'Zap',
  },
  {
    id: 'scaling-polishing',
    title: 'Scaling & Polishing',
    description: 'Professional deep cleaning using ultrasonic scalers for healthy gums and fresh breath.',
    iconName: 'Droplet',
  },
  {
    id: 'cavity-fillings',
    title: 'Cavity Fillings',
    description: 'Tooth-colored composite restorations that blend seamlessly with your natural tooth structure.',
    iconName: 'ShieldCheck',
  },
];

export const doctors: Doctor[] = [
  {
    id: 'dr-suyash',
    name: 'Dr. Suyash Thakur',
    role: 'Implantologist',
    qualifications: 'MDS, Dental Implants & Surgery',
    bio: 'A specialist in restorative surgery with a passion for helping patients regain their smiles through permanent implant solutions.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOD2bWAEleeAKisDWrTVXserE-RISLfuZ1n_7X94al8kUbLeRsKrmDXbG1WH_JVuOcOIY7mLpuIU_CWHkl40duQOGUwtZAx6ji8DETEF3NomjdD7grEKLHipvmC5Qwv8BLCDc5TH59RBnKgGsqGHLo5E8B06E_LA4fs7MDBC1ZqXFQ8GPUmupLShu4SbjAUNRvotRzSC12kAQVIrAtA-rOFyN-KtmmsFcj8pOtQc7GNjeKdv-fDArsXjk8CRYBKQMy1A8d_19YdyOe',
  },
  {
    id: 'dr-swati',
    name: 'Dr. Swati Thakur',
    role: 'Endodontist',
    qualifications: 'MDS, Root Canal Specialist',
    bio: 'Expert in microscopic endodontics, ensuring that even the most complex root canal treatments are performed with absolute precision.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHdX9F59Cth_xhnrjBfe5g97wU8JkwyEkHNt1y2n2Ocb6a9CnPTX7rY6AgLzcmc5CWf4lc0aTMRPPvcH-dqOEpEEqcl1PZsYf1-ruOQFoReljFXEnZvBtiY1Ykxf0rj1CBf_z2lPqDcExIUhb851Q6W6ErZr0x8dW7bg6X1wtZSfy7326RGmmnnqOkpP3USkqaGqk4y46a3I6dqlxJO2qXJThITziQSzeRnJ-G2Tx37z3y8A03SnvivD-fzAQmZ_QP5NekrhLs_wOg',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'I was terrified of root canals, but Dr. Swati made it so easy. I didn\'t feel a thing! The clinic is incredibly clean and the staff is so polite.',
    author: 'Rahul Verma',
    role: 'DLF Phase 2 Resident',
    initial: 'R',
  },
  {
    id: '2',
    quote: 'Dr. Suyash explained the implant procedure so clearly. He used high-tech scans to show me everything. Highly professional and ethical practice.',
    author: 'Priya Sharma',
    role: 'Local Business Owner',
    initial: 'P',
  },
  {
    id: '3',
    quote: 'The best dental experience in Gurgaon. From the initial call to the final check-up, everything was smooth. Truly painless as they claim!',
    author: 'Manish Gupta',
    role: 'Satisfied Patient',
    initial: 'M',
  },
];

export const contactInfo = {
  phone: '0124-4221313',
  phoneRaw: 'tel:01244221313',
  email: 'hello@dentawell.com',
  address: '30 Bougainvilla Marg, DLF Phase 2, Gurugram, Haryana 122002',
  mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5Gg_AH5C8ZBXldqSAeMo08j4ZV-XLY3tmfYxPyzTdtBz6uP4cWD6EduiTx_FLZr75EkONqXQsdYL1Z-lnCDwRMq2ujlnCpWSzbAOpEfgKWkj_C4gox5_7alMfMcpMBPIX1mhAmDNc-zavaQuwC_z2RFf5gyMAvI8jfmhpaqISL1WzZI2H0EnUdErBajNJ21iSukTuxFRVlYlerj35bibdrmnl4CgGoZPkBPybYArzWe-sFTkKVU24l7USAnDbnmc3X9af94crhvqE',
  hours: {
    weekdays: 'Mon - Sat: 10:30 AM - 8:30 PM',
    sunday: 'Sunday: 11:00 AM - 2:00 PM',
  },
};
