export const blogPosts = [
  {
    id: 'calm-hotel-operations',
    category: 'Hotel operations',
    date: '12 Sep 2024',
    readTime: '5 min read',
    title: 'The quiet power of a calmer hotel operation',
    excerpt: 'When the right information is easier to find, teams get more time for the moments guests actually remember.',
    image: 'https://images.pexels.com/photos/38197473/pexels-photo-38197473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Elegant modern hotel lobby interior with artistic design elements',
  },
  {
    id: 'direct-booking-experience',
    category: 'Digital experience',
    date: '28 Aug 2024',
    readTime: '4 min read',
    title: 'What makes a hotel website feel worth booking?',
    excerpt: 'A direct booking experience is more than a booking button. It is a series of small signals that build confidence.',
    image: 'https://images.pexels.com/photos/7942132/pexels-photo-7942132.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Spacious modern hotel atrium with sophisticated design',
  },
  {
    id: 'technology-without-friction',
    category: 'Technology',
    date: '09 Aug 2024',
    readTime: '6 min read',
    title: 'Choosing technology that works with your team',
    excerpt: 'The best system is not always the one with the longest feature list. It is the one people can use with confidence.',
    image: 'https://images.pexels.com/photos/14036253/pexels-photo-14036253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Luxurious hotel lobby with sleek decor and central plant arrangement',
  },
  {
    id: 'guest-journey-details',
    category: 'Guest experience',
    date: '22 Jul 2024',
    readTime: '4 min read',
    title: 'Small details, stronger guest journeys',
    excerpt: 'Thoughtful digital touchpoints can make the journey from first click to check-out feel remarkably human.',
    image: 'https://images.pexels.com/photos/8312027/pexels-photo-8312027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Spacious modern hotel lobby in Dubai with elegant decor',
  },
]

export const blogCategories = ['All insights', ...new Set(blogPosts.map((post) => post.category))]
