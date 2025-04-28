# Tic Tac Toe Game

A modern implementation of the classic Tic Tac Toe game built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38b2ac)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-gray)

[View Live Demo](https://tic-tac-hc5zfbecj-serverless-console.vercel.app)

## 🎮 Features

- Interactive 3x3 game board with smooth animations
- Turn-based gameplay between X and O players
- Smart win detection algorithm for all possible combinations
- Game state management (playing, won, draw)
- Visual indication of winning combinations
- Game reset/restart functionality
- Responsive design (mobile, tablet, and desktop friendly)
- Dark mode support
- Clean, minimal UI with shadcn/ui components
- Accessibility features for keyboard navigation

## 🛠️ Technologies Used

- **[Next.js](https://nextjs.org/)** - React framework for building the UI and application logic
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and improved developer experience
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework for styling
- **[shadcn/ui](https://ui.shadcn.com/)** - High-quality UI components built with Radix UI and Tailwind CSS

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/tic-tac-toe.git
   cd tic-tac-toe
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Building for Production

Build the application for production:

```bash
npm run build
# or
yarn build
```

Start the production server:

```bash
npm run start
# or
yarn start
```

## 🌐 Deployment

### Deploying to Vercel

The easiest way to deploy this Next.js app is to use [Vercel](https://vercel.com/), the platform from the creators of Next.js.

1. Create a Vercel account if you don't have one
2. Install the Vercel CLI:
   ```bash
   npm i -g vercel
   ```
3. Run the deployment command from your project directory:
   ```bash
   vercel
   ```
   
Alternatively, you can connect your GitHub repository to Vercel and enable automatic deployments.

## 🧩 Project Structure

```
tic-tac-toe/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/           # React components
│   │   ├── tic-tac-toe.tsx   # Main game component
│   │   └── ui/               # UI components
│   │       ├── button.tsx    # Button component
│   │       └── card.tsx      # Card component
│   └── lib/                  # Utility functions
│       └── utils.ts          # Helper functions
├── public/                   # Static assets
├── components.json           # shadcn/ui configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── next.config.js            # Next.js configuration
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Created with ❤️ by the Tic Tac Toe Team
