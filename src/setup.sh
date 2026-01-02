#!/bin/bash

echo "🔍 SecureBank AI - Setup Verification Script"
echo "==========================================="
echo ""

# Check Node.js version
echo "✓ Checking Node.js version..."
node --version

# Check npm version
echo "✓ Checking npm version..."
npm --version

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🎨 Verifying Tailwind CSS v4..."
if [ -f "postcss.config.js" ]; then
    echo "✓ postcss.config.js found"
else
    echo "❌ postcss.config.js missing - creating it..."
    cat > postcss.config.js << 'EOF'
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
EOF
    echo "✓ postcss.config.js created"
fi

echo ""
echo "🚀 Starting development server..."
echo "   Your app will open at http://localhost:3000"
echo ""
npm run dev
