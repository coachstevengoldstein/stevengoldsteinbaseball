# Coach Steve Baseball

Elite baseball training website for Coach Steven Goldstein - D1 All-American and College World Series competitor.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Supabase** - Backend (contact form, image storage)
- **React Router** - Routing

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/coachstevenbaseball.git
cd coachstevenbaseball
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your Supabase credentials to `.env`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Start development server:
```bash
npm run dev
```

Visit `http://localhost:3000`

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Netlify

1. Push code to GitHub
2. Connect repo to [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables in Netlify dashboard

## Project Structure

```
src/
├── components/
│   ├── home/          # Homepage sections
│   ├── ui/            # Reusable UI components (shadcn)
│   ├── training/      # Training page components
│   └── testimonials/  # Testimonial components
├── pages/             # Route pages
├── lib/               # Utilities and Supabase client
├── data/              # Blog posts and static data
└── hooks/             # Custom React hooks
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## License

Private - All rights reserved.

## Contact

Coach Steve Baseball  
Email: coach@coachstevebaseball.com  
Phone: (516) 428-8081  
Location: Long Island, NY
