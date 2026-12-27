// Clinic details used across the site. All of this is sample content from the template.
export const site = {
  name: 'VETZ',
  tagline: "We provide compassionate, high-end veterinary care tailored to your pet's unique needs.",
  // Address that receives the booking form as JSON (POST). Empty = nothing is sent.
  formEndpoint: '',
  address: '123 Oak Street Austin, TX 78701',
  mapUrl: 'https://maps.google.com',
  phone: '+1 (512) 555-0148',
  phoneLink: 'tel:+15125550148',
  email: 'hello@vetz.com',
  bookingHours: 'Mon–Fri 8:00 AM – 6:00 PM · Sat 9:00 AM – 3:00 PM',
  bookingAddress: '128 Willow Street, Brooklyn, NY 11201',
  videoId: '6JzNdgdPteY',
  copyright: '© 2026 Vetz. All rights reserved.',
  credit: 'Framer Template by Reovan',
}

export const navLinks = [
  { label: 'Services', to: '/#services' },
  { label: 'Our Team', to: '/#team' },
  { label: 'FAQ', to: '/#faq' },
]

export const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Youtube', href: 'https://youtube.com' },
]

export const values = [
  { icon: 'heart', title: 'Compassionate Care', text: 'Kind, personalized treatment for every pet.' },
  { icon: 'users', title: 'Experienced Team', text: 'Skilled veterinarians you can always trust.' },
  { icon: 'feather', title: 'Modern & Gentle', text: 'Advanced care in a calm, comfortable environment.' },
  { icon: 'shield', title: 'Trusted Guidance', text: 'Clear answers and care plans for every stage of life.' },
]

export const team = [
  { name: 'Dr. Ethan Brooks, DVM', role: 'Lead veterinarian', image: '/images/ethan-brooks.jpg' },
  { name: 'Dr. Emily Carter, DVM', role: 'Veterinarian', image: '/images/emily-carter.jpg' },
]

export const testimonials = [
  {
    quote: '“The care and attention here are truly outstanding. Our dog always feels safe and well cared for.”',
    name: 'Rachel P.',
    role: 'Pet parent',
    image: '/images/testimonial-rachel.jpg',
    alt: 'Pet owner cuddling her golden retriever',
  },
  {
    quote: '“The team explained everything clearly, never rushed us, and made the whole visit feel so much easier.”',
    name: 'Sarah M.',
    role: 'Pet parent',
    image: '/images/testimonial-sarah.jpg',
    alt: 'Pet owner holding her black-and-white terrier',
  },
  {
    quote: '“Kind, professional, and incredibly patient with our cat.”',
    name: 'James R.',
    role: 'Pet parent',
    image: '/images/testimonial-james.jpg',
    alt: 'Pet owner holding his tabby cat',
  },
]

export const faqs = [
  { q: 'Do I need an appointment for a visit?', a: 'Please book ahead so the team can set aside time for your pet.' },
  { q: 'What should I bring to my pet’s appointment?', a: 'Bring your pet’s medical and vaccination records, along with a list of any medications or supplements.' },
  { q: 'Are you able to handle urgent or emergency cases?', a: 'Call ahead to check availability for urgent concerns. For a life-threatening emergency, contact the nearest emergency veterinary hospital.' },
  { q: 'What payment methods do you accept?', a: 'Please contact the clinic to confirm available payment methods before your visit.' },
]
