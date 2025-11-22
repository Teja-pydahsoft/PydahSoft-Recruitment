const mongoose = require('mongoose');
const User = require('./models/User');
const RecruitmentForm = require('./models/RecruitmentForm');
require('dotenv').config();

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/faculty_recruitment');
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Seed users
const seedUsers = async () => {
  try {
    // Check if users already exist
    const existingUsers = await User.find({});
    if (existingUsers.length > 0) {
      console.log('Users already exist in database. Skipping seeding.');
      return;
    }

    const users = [
      {
        name: 'Super Admin',
        email: 'vacancies@pydahsoft.in',
        password: 'Pydah2456@',
        role: 'super_admin',
        profile: {
          phone: '+1-234-567-8900',
          department: 'Administration',
          experience: 10,
          skills: ['Management', 'Leadership', 'System Administration']
        }
      },
      {
        name: 'Panel Member',
        email: 'panel@example.com',
        password: 'panel123',
        role: 'panel_member',
        profile: {
          phone: '+1-234-567-8901',
          department: 'Computer Science',
          experience: 8,
          skills: ['Teaching', 'Research', 'Interviewing']
        }
      },
      {
        name: 'Demo Candidate',
        email: 'candidate@example.com',
        password: 'candidate123',
        role: 'candidate',
        profile: {
          phone: '+1-234-567-8902',
          department: 'Computer Science',
          experience: 5,
          skills: ['Programming', 'Data Structures', 'Algorithms']
        }
      }
    ];

    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`Created user: ${userData.email}`);
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Seeding error:', error);
  }
};

const seedCandidateRegistrationForm = async () => {
  // Ensure a super admin exists to own the form
  const superAdmin = await User.findOne({ role: 'super_admin' });
  if (!superAdmin) {
    console.log('No super admin found; skipping form seeding.');
    return;
  }

  // Seed Candidate Registration Form
  const existingForm = await RecruitmentForm.findOne({ title: 'Software Recruitment Form' });
  if (!existingForm) {
    const candidateFormFields = [
      // Basic Information
      { fieldName: 'fullName', fieldType: 'text', required: true, placeholder: 'Your full name' },
      { fieldName: 'gender', fieldType: 'radio', required: true, options: ['Male', 'Female', 'Other'] },
      { fieldName: 'dateOfBirth', fieldType: 'date', required: true },
      { fieldName: 'email', fieldType: 'email', required: true, placeholder: 'you@example.com' },
      { fieldName: 'mobileNumber', fieldType: 'text', required: true, placeholder: '10-digit mobile number' },
      { fieldName: 'address', fieldType: 'textarea', required: true, placeholder: 'Full postal address' },
      
      // Professional Details
      { fieldName: 'position', fieldType: 'text', required: true, placeholder: 'Position applying for' },
      { fieldName: 'totalExperienceYears', fieldType: 'select', required: true, options: ['0-1 years', '1-3 years', '3-5 years', '5-10 years', '10+ years'] },
      { fieldName: 'previousCompany', fieldType: 'text', required: true, placeholder: 'Previous Company' },
      { fieldName: 'currentDesignation', fieldType: 'text', required: true, placeholder: 'Current Designation' },
      
      // Academic Qualifications
      { fieldName: 'highestQualification', fieldType: 'select', required: true, options: ['Ph.D.', 'Masters', 'Bachelors', 'Diploma'] },
      { fieldName: 'specialization', fieldType: 'text', required: true, placeholder: 'Specialization / Field' },
      { fieldName: 'universityCollege', fieldType: 'text', required: true, placeholder: 'University / College' },
      { fieldName: 'yearOfPassing', fieldType: 'number', required: true, placeholder: 'Year of passing' },
      
      // Skills
      { fieldName: 'skills', fieldType: 'textarea', required: true, placeholder: 'List your technical skills' },
      
      // Documents Upload
      { fieldName: 'resume', fieldType: 'file', required: true },
      { fieldName: 'passportPhoto', fieldType: 'file', required: true },
      { fieldName: 'certificates', fieldType: 'file_multiple', required: false },
      
      // Declaration
      { fieldName: 'declarationAgreed', fieldType: 'checkbox', required: true, options: ['I hereby declare that all information provided is true.'] }
    ];

    const candidateForm = new RecruitmentForm({
      title: 'Software Recruitment Form',
      description: 'Registration form for software positions',
      formType: 'candidate_profile',
      position: 'Software Developer',
      closingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      vacancies: 10,
      formFields: candidateFormFields,
      createdBy: superAdmin._id
    });

    await candidateForm.save();
    try { await candidateForm.generateQRCode(); await candidateForm.save(); } catch {}
    console.log('✅ Seeded Software Recruitment Form with unique link:', candidateForm.uniqueLink);
  } else {
    console.log('Software Recruitment Form already exists. Skipping.');
  }
};

// Seed default feedback form
const seedDefaultFeedbackForm = async () => {
  // Ensure a super admin exists to own the form
  const superAdmin = await User.findOne({ role: 'super_admin' });
  if (!superAdmin) {
    console.log('No super admin found; skipping feedback form seeding.');
    return;
  }

  // Check if default feedback form already exists
  const existingFeedbackForm = await RecruitmentForm.findOne({ 
    formType: 'feedback_form',
    title: 'Default Interview Feedback Form'
  });

  if (!existingFeedbackForm) {
    const feedbackFormFields = [
      {
        fieldName: 'technicalSkills',
        fieldType: 'rating',
        required: true,
        placeholder: 'Rate technical skills (1-5)'
      },
      {
        fieldName: 'communication',
        fieldType: 'rating',
        required: true,
        placeholder: 'Rate communication skills (1-5)'
      },
      {
        fieldName: 'problemSolving',
        fieldType: 'rating',
        required: true,
        placeholder: 'Rate problem-solving abilities (1-5)'
      },
      {
        fieldName: 'overallRating',
        fieldType: 'rating',
        required: true,
        placeholder: 'Overall rating (1-5)'
      },
      {
        fieldName: 'comments',
        fieldType: 'textarea',
        required: false,
        placeholder: 'Additional comments or observations'
      },
      {
        fieldName: 'recommendation',
        fieldType: 'yes_no',
        required: true,
        options: ['Yes', 'No'],
        placeholder: 'Would you recommend this candidate?'
      }
    ];

    const defaultFeedbackForm = new RecruitmentForm({
      title: 'Default Interview Feedback Form',
      description: 'Default feedback form for interview evaluations',
      formType: 'feedback_form',
      formFields: feedbackFormFields,
      createdBy: superAdmin._id
    });

    await defaultFeedbackForm.save();
    try { 
      await defaultFeedbackForm.generateQRCode(); 
      await defaultFeedbackForm.save(); 
    } catch (err) {
      console.log('QR code generation skipped for feedback form');
    }
    console.log('✅ Seeded Default Interview Feedback Form with ID:', defaultFeedbackForm._id);
  } else {
    console.log('Default Interview Feedback Form already exists. Skipping.');
  }
};

// Run seeding
const runSeed = async () => {
  await connectDB();
  await seedUsers();
  await seedCandidateRegistrationForm();
  await seedDefaultFeedbackForm();
  await mongoose.connection.close();
  console.log('Seeding completed. Database connection closed.');
};

runSeed().catch(console.error);
