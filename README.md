# FAIR3D - A Hyper-Realistic Digital Reality

This project is a Next.js application that showcases a modern, vibrant, and immersive user interface with a focus on 3D aesthetics, hyper-realism, and complex visual effects without the use of images. It's built to demonstrate advanced styling techniques with Tailwind CSS and ShadCN UI components.

## Project Structure

The project follows a standard Next.js App Router structure:

```
/
├── public/               # Static assets
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main page component
│   ├── components/       # Reusable React components
│   │   ├── layout/       # Layout components (Header, Footer)
│   │   ├── sections/     # Different sections of the main page
│   │   └── ui/           # ShadCN UI components
│   ├── hooks/            # Custom React hooks
│   └── lib/              # Utility functions
├── next.config.ts        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Tools & Frameworks

- **Next.js**: A React framework for building server-side rendered and static web applications.
- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
- **ShadCN UI**: A collection of re-usable components built using Radix UI and Tailwind CSS.
- **Lucide React**: A library of beautiful and consistent icons.

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm (or yarn/pnpm) installed on your machine.

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**

    Open your terminal in the project root directory and run:

    ```bash
    npm install
    ```

    This will install all the necessary packages defined in `package.json`.

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the application in development mode with hot-reloading enabled. Open [http://localhost:9002](http://localhost:9002) (or the port shown in your terminal) to view it in your browser.

You can now start making changes to the application, and the browser will automatically update to reflect your changes.

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Lints the code using Next.js's built-in ESLint configuration.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
