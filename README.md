# AI Floor Plan Generator

A modern, responsive web application that generates AI-powered floor plans based on user specifications. Built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Interactive Form Interface**: Easy-to-use form for specifying room dimensions, number of rooms, and style preferences
- **Real-time Generation**: AI-powered floor plan generation with visual feedback
- **History Management**: Keep track of previously generated floor plans
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Beautiful gradient backgrounds, smooth animations, and intuitive interface
- **Download Functionality**: Save generated floor plans to your device

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom gradients and animations
- **Icons**: Lucide React for beautiful, consistent icons
- **Build Tool**: Vite for fast development and optimized builds
- **Backend Integration**: Supabase ready for future database integration

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-floor-plan-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

## 🏗️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎯 Usage

1. **Specify Dimensions**: Enter the length and width of your desired floor plan
2. **Configure Rooms**: Set the number of bedrooms, bathrooms, kitchens, etc.
3. **Choose Style**: Select from modern, traditional, or contemporary styles
4. **Add Special Requirements**: Check any special features you need (garden view, parking, etc.)
5. **Generate**: Click the generate button to create your AI-powered floor plan
6. **Download**: Save your generated floor plan or regenerate for variations

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory for any environment-specific configurations:

```env
# Add your environment variables here
VITE_API_URL=your_api_url
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

### Customization

The application uses Tailwind CSS for styling. You can customize the design by:

1. Modifying `tailwind.config.js` for theme customization
2. Updating component styles in the respective `.tsx` files
3. Adding custom CSS in `src/index.css`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── HeroSection.tsx # Landing section
│   ├── InputForm.tsx   # Floor plan input form
│   ├── OutputSection.tsx # Generated plan display
│   ├── ChatHistory.tsx # History sidebar
│   └── Footer.tsx      # Footer component
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
├── index.css          # Global styles
└── vite-env.d.ts      # Vite type definitions
```

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful blue-purple-pink gradients
- **Glass Morphism**: Semi-transparent elements with backdrop blur
- **Smooth Animations**: Hover effects and transitions
- **Responsive Grid**: Adaptive layout for all screen sizes
- **Modern Typography**: Clean, readable fonts with proper hierarchy

## 🔮 Future Enhancements

- [ ] Real AI integration for floor plan generation
- [ ] User authentication and saved projects
- [ ] 3D floor plan visualization
- [ ] Export to various formats (PDF, SVG, etc.)
- [ ] Collaborative editing features
- [ ] Advanced customization options
- [ ] Integration with architectural standards

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide React for beautiful icons
- Vite for the lightning-fast build tool

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
