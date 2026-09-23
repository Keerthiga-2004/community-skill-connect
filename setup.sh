#!/bin/bash

echo "🔗 Community Skill Connect — Startup Script"
echo "============================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}📦 Installing backend dependencies...${NC}"
cd backend && npm install
if [ $? -ne 0 ]; then echo -e "${RED}❌ Backend install failed${NC}"; exit 1; fi

echo ""
echo -e "${BLUE}📦 Installing frontend dependencies...${NC}"
cd ../frontend && npm install
if [ $? -ne 0 ]; then echo -e "${RED}❌ Frontend install failed${NC}"; exit 1; fi

echo ""
echo -e "${YELLOW}🌱 Seeding database with demo data...${NC}"
cd ../backend && npm run seed
if [ $? -ne 0 ]; then echo -e "${YELLOW}⚠️  Seed failed — make sure MongoDB is running${NC}"; fi

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo -e "${BLUE}To start the app, open TWO terminals:${NC}"
echo ""
echo -e "  Terminal 1 (Backend):  ${GREEN}cd backend && npm run dev${NC}"
echo -e "  Terminal 2 (Frontend): ${GREEN}cd frontend && npm run dev${NC}"
echo ""
echo -e "${BLUE}Demo credentials (password: password123):${NC}"
echo -e "  Admin:    ${YELLOW}admin@skillconnect.com${NC}"
echo -e "  Provider: ${YELLOW}rajesh@email.com${NC}"
echo -e "  User:     ${YELLOW}amit@email.com${NC}"
echo ""
echo -e "  App: ${GREEN}http://localhost:5173${NC}"
echo -e "  API: ${GREEN}http://localhost:5000${NC}"
