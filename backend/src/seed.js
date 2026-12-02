require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Skill = require('./models/Skill');
const Booking = require('./models/Booking');
const Issue = require('./models/Issue');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing
    await Promise.all([User.deleteMany({}), Skill.deleteMany({}), Booking.deleteMany({}), Issue.deleteMany({})]);
    console.log('Cleared existing data');

    // Create users
    const hashedPass = await bcrypt.hash('password123', 10);

    const admin = await User.create({
      name: 'Admin User', email: 'admin@skillconnect.com', password: 'password123',
      role: 'admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
    });

    const providers = await User.insertMany([
      { name: 'Rajesh Kumar', email: 'rajesh@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh', location: 'Koramangala, Bangalore', phone: '+91 98765 43210', description: 'Expert plumber with 10+ years experience', availability: 'Mon-Sat, 8AM-7PM' },
      { name: 'Priya Sharma', email: 'priya@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya', location: 'HSR Layout, Bangalore', phone: '+91 98765 43211', description: 'Passionate educator with 8 years tutoring experience', availability: 'Mon-Sun, 9AM-6PM' },
      { name: 'Meena Iyer', email: 'meena@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=meena', location: 'Indiranagar, Bangalore', phone: '+91 98765 43212', description: 'Professional baker and pastry chef', availability: 'Tue-Sun, 10AM-8PM' },
      { name: 'Venkat Rao', email: 'venkat@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=venkat', location: 'Whitefield, Bangalore', phone: '+91 98765 43213', description: 'Certified electrician for all residential needs', availability: 'Mon-Sat, 7AM-8PM' },
      { name: 'Suresh Nair', email: 'suresh@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=suresh', location: 'JP Nagar, Bangalore', phone: '+91 98765 43214', description: 'Skilled carpenter with attention to detail', availability: 'Mon-Fri, 8AM-6PM' },
      { name: 'Sunitha Devi', email: 'sunitha@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunitha', location: 'Marathahalli, Bangalore', phone: '+91 98765 43215', description: 'Professional home and office cleaning specialist', availability: 'Mon-Sun, 7AM-7PM' },
      { name: 'Manoj Singh', email: 'manoj@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manoj', location: 'BTM Layout, Bangalore', phone: '+91 98765 43216', description: 'Certified AC technician for all brands', availability: 'Mon-Sun, 8AM-9PM' },
      { name: 'Divya Menon', email: 'divya@email.com', password: hashedPass, role: 'provider', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=divya', location: 'Jayanagar, Bangalore', phone: '+91 98765 43217', description: 'Certified yoga instructor and personal trainer', availability: 'Mon-Sun, 6AM-8PM' },
    ]);

    const users = await User.insertMany([
      { name: 'Amit Verma', email: 'amit@email.com', password: hashedPass, role: 'user', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=amit' },
      { name: 'Neha Gupta', email: 'neha@email.com', password: hashedPass, role: 'user', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neha' },
      { name: 'Kiran Patel', email: 'kiran@email.com', password: hashedPass, role: 'user', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kiran' },
    ]);

    // Create skills
    const skillsData = [
      { skillName: 'Plumbing Services', category: 'plumber', price: 499, description: 'Expert plumbing services including pipe repairs, leak fixes, bathroom fittings, and drain cleaning. 10+ years of experience with same-day service available.', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=500&h=300&fit=crop', availability: 'Mon-Sat, 8AM-7PM', emergency: true, rating: 4.8, location: 'Koramangala, Bangalore', providerIdx: 0 },
      { skillName: 'Home Tutoring', category: 'tutor', price: 800, description: 'Experienced tutor for Math, Science, and English for grades 6-12. Specialized in board exam preparation with personalized study plans.', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500&h=300&fit=crop', availability: 'Mon-Sun, 9AM-6PM', emergency: false, rating: 4.9, location: 'HSR Layout, Bangalore', providerIdx: 1 },
      { skillName: 'Custom Cake Baking', category: 'baker', price: 1200, description: 'Artisan baker specializing in custom cakes, pastries, and bread. Wedding cakes, birthday cakes, and daily fresh bakes. All natural ingredients.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=300&fit=crop', availability: 'Tue-Sun, 10AM-8PM', emergency: false, rating: 4.7, location: 'Indiranagar, Bangalore', providerIdx: 2 },
      { skillName: 'Electrical Repairs', category: 'electrician', price: 599, description: 'Certified electrician for home and commercial electrical work. Wiring, panel upgrades, appliance installation, and emergency electrical repairs.', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&h=300&fit=crop', availability: 'Mon-Sat, 7AM-8PM', emergency: true, rating: 4.6, location: 'Whitefield, Bangalore', providerIdx: 3 },
      { skillName: 'Carpentry & Woodwork', category: 'carpenter', price: 750, description: 'Skilled carpenter for furniture making, repairs, door/window installation, and custom woodwork. Quality craftsmanship with attention to detail.', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500&h=300&fit=crop', availability: 'Mon-Fri, 8AM-6PM', emergency: false, rating: 4.5, location: 'JP Nagar, Bangalore', providerIdx: 4 },
      { skillName: 'Deep Cleaning Service', category: 'cleaner', price: 1500, description: 'Professional home and office deep cleaning. Bathroom sanitization, kitchen degreasing, floor polishing, sofa cleaning, and pest control add-ons.', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&h=300&fit=crop', availability: 'Mon-Sun, 7AM-7PM', emergency: false, rating: 4.8, location: 'Marathahalli, Bangalore', providerIdx: 5 },
      { skillName: 'AC Repair & Service', category: 'ac-technician', price: 699, description: 'Certified AC technician for all brands. Installation, servicing, gas refilling, and emergency repairs. Same-day service for urgent calls.', image: 'https://images.unsplash.com/photo-1631895592816-05da50f68ced?w=500&h=300&fit=crop', availability: 'Mon-Sun, 8AM-9PM', emergency: true, rating: 4.7, location: 'BTM Layout, Bangalore', providerIdx: 6 },
      { skillName: 'Yoga & Fitness Training', category: 'trainer', price: 1000, description: 'Certified yoga instructor and personal trainer. Home sessions for all levels. Specializes in weight loss, stress relief, and prenatal yoga.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=300&fit=crop', availability: 'Mon-Sun, 6AM-8PM', emergency: false, rating: 5.0, location: 'Jayanagar, Bangalore', providerIdx: 7 },
    ];

    const reviewsData = [
      [{ userName: 'Anita S.', rating: 5, comment: 'Fixed our leak within an hour. Very professional!' }, { userName: 'Mohan R.', rating: 4, comment: 'Good work, came on time.' }],
      [{ userName: 'Deepak P.', rating: 5, comment: "My son's grades improved dramatically!" }, { userName: 'Kavita M.', rating: 5, comment: 'Excellent teaching methods.' }],
      [{ userName: 'Sunita K.', rating: 5, comment: 'The wedding cake was absolutely stunning!' }, { userName: 'Arjun T.', rating: 4, comment: 'Delicious birthday cake, great design.' }],
      [{ userName: 'Ravi S.', rating: 5, comment: 'Fast and reliable. Fixed my wiring issue perfectly.' }, { userName: 'Pooja N.', rating: 4, comment: 'Professional and clean work.' }],
      [{ userName: 'Lakshmi R.', rating: 5, comment: 'Built beautiful custom shelves for our home.' }, { userName: 'Anil B.', rating: 4, comment: 'Good quality work, reasonable price.' }],
      [{ userName: 'Nisha P.', rating: 5, comment: 'My house looks brand new. Amazing job!' }, { userName: 'Ramesh G.', rating: 5, comment: 'Very thorough and professional team.' }],
      [{ userName: 'Sanjay M.', rating: 5, comment: 'Fixed my AC on the same day. Lifesaver in summer!' }, { userName: 'Usha K.', rating: 4, comment: 'Good service, fair pricing.' }],
      [{ userName: 'Sneha T.', rating: 5, comment: 'Life-changing sessions. Highly recommended!' }, { userName: 'Vikram L.', rating: 5, comment: 'Great instructor, very motivating.' }],
    ];

    const createdSkills = [];
    for (let i = 0; i < skillsData.length; i++) {
      const s = skillsData[i];
      const p = providers[s.providerIdx];
      const skill = await Skill.create({
        skillName: s.skillName, category: s.category, price: s.price, description: s.description,
        image: s.image, availability: s.availability, emergency: s.emergency, rating: s.rating,
        location: s.location, provider: p._id, providerName: p.name,
        reviewsList: reviewsData[i].map(r => ({ ...r, date: new Date() }))
      });
      createdSkills.push(skill);
    }

    // Create bookings
    await Booking.insertMany([
      { user: users[0]._id, userName: 'Amit Verma', userAvatar: users[0].avatar, skill: createdSkills[0]._id, skillName: 'Plumbing Services', provider: providers[0]._id, providerName: 'Rajesh Kumar', date: '2025-03-10', time: '10:00 AM', address: '12, 3rd Cross, Koramangala', payment: 'upi', status: 'pending', emergency: false, amount: 499 },
      { user: users[1]._id, userName: 'Neha Gupta', userAvatar: users[1].avatar, skill: createdSkills[0]._id, skillName: 'Plumbing Services', provider: providers[0]._id, providerName: 'Rajesh Kumar', date: '2025-03-11', time: '2:00 PM', address: '45, 7th Main, HSR Layout', payment: 'cash', status: 'pending', emergency: true, amount: 499 },
      { user: users[2]._id, userName: 'Kiran Patel', userAvatar: users[2].avatar, skill: createdSkills[1]._id, skillName: 'Home Tutoring', provider: providers[1]._id, providerName: 'Priya Sharma', date: '2025-03-12', time: '4:00 PM', address: '88, 1st Block, Jayanagar', payment: 'upi', status: 'accepted', emergency: false, amount: 800 },
      { user: users[0]._id, userName: 'Amit Verma', userAvatar: users[0].avatar, skill: createdSkills[3]._id, skillName: 'Electrical Repairs', provider: providers[3]._id, providerName: 'Venkat Rao', date: '2025-03-13', time: '11:00 AM', address: '22, 5th Phase, JP Nagar', payment: 'credit', status: 'completed', emergency: false, amount: 599 },
    ]);

    // Create issues
    await Issue.insertMany([
      { user: users[0]._id, userName: 'Amit Verma', type: 'Service Quality', description: 'Provider was late by 2 hours and did not inform.', status: 'open', priority: 'medium' },
      { user: users[1]._id, userName: 'Neha Gupta', type: 'Pricing Dispute', description: 'Charged more than the listed price without prior notice.', status: 'investigating', priority: 'high' },
      { user: users[2]._id, userName: 'Kiran Patel', type: 'Fake Profile', description: 'Suspect the provider credentials are not genuine.', status: 'resolved', priority: 'high' },
      { user: users[0]._id, userName: 'Amit Verma', type: 'No Show', description: 'Provider accepted booking but never showed up.', status: 'open', priority: 'high' },
    ]);

    console.log('✅ Database seeded successfully!');
    console.log('\n📋 Demo Credentials:');
    console.log('  Admin:    admin@skillconnect.com / password123');
    console.log('  Provider: rajesh@email.com / password123');
    console.log('  User:     amit@email.com / password123');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
};

seed();
