#!/bin/bash
# setup.sh - Development environment setup script

echo "🚀 Vezor MVP - Setup Script"
echo "=================================="

# Check Node.js version
echo "✓ Checking Node.js version..."
node --version
npm --version

# Install dependencies
echo "✓ Installing dependencies..."
npm install

# Generate JWT Secret
echo ""
echo "✓ Generating JWT Secret..."
JWT_SECRET=$(openssl rand -base64 32)
echo "Your JWT Secret: $JWT_SECRET"
echo ""

# Create .env.local
echo "✓ Creating .env.local file..."
cat > .env.local << EOF
# MongoDB connection string
# For local development:
# MONGODB_URI=mongodb://localhost:27017/vezor
# For MongoDB Atlas (recommended):
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vezor

# JWT secret for token signing
JWT_SECRET=$JWT_SECRET

# Node environment
NODE_ENV=development
EOF

echo ""
echo "✓ .env.local created successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Update MONGODB_URI in .env.local with your MongoDB connection string"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "✅ Setup complete!"
