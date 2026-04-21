export type Language = 'en' | 'ru' | 'es' | 'de' | 'fr';

export const translations = {
  en: {
    nav: {
      home: "Home",
      signUp: "Sign Up",
      platform: "Platform",
      solutions: "Solutions",
      pricing: "Pricing",
      resources: "Resources",
      login: "Log in",
      contact: "Contact",
      news: "News",
      getStarted: "Get Started"
    },
    ticket: {
      tag: "Support",
      title: "Log a",
      titleAccent: "Ticket",
      subtitle: "Need assistance? Our support team is here to help you with any technical or account-related issues.",
      steps: {
        category: "Category",
        details: "Details",
        priority: "Priority",
        review: "Review"
      },
      fields: {
        type: "Issue Type",
        subject: "Subject",
        description: "Description",
        urgency: "Urgency",
        impact: "Impact"
      },
      placeholders: {
        subject: "Briefly describe the issue",
        description: "Provide as much detail as possible..."
      },
      submit: "Submit Ticket",
      success: "Ticket Submitted Successfully",
      successDesc: "Our team will review your request and get back to you shortly."
    },
    hero: {
      title: "Find the Best",
      titleAccent: "IT Talent Globally",
      subtitle: "Connect with verified engineers from 94+ countries. Build your dream team in days, not months.",
      ctaPrimary: "Start Hiring",
      ctaSecondary: "Watch Demo"
    },
    trusted: "Trusted by industry leaders",
    stats: {
      tag: "By The Numbers",
      title: "Powering",
      titleAccent: "enterprise scale",
      subtitle: "Join the world's fastest-growing companies that trust Desknet to fulfill their IT talent needs",
      verified: "Verified Engineers",
      verifiedSub: "Pre-vetted Engineers Ready to Work",
      partners: "Partner Companies",
      partnersSub: "Trusted Partner Companies",
      matchTime: "avg. match time",
      matchTimeSub: "AI-Powered Instant Matching",
      satisfaction: "Customer satisfaction",
      satisfactionSub: "Client Happiness Score"
    },
    metrics: {
      matchTime: "Time to First Match",
      industryAvg: "vs. Industry avg",
      faster: "6x faster",
      tag: "Real Results",
      title: "Metrics",
      titleAccent: "That Matter",
      subtitle: "Our clients see measurable improvements in hiring speed, cost efficiency, and talent quality from day one.",
      reduction: "Reduction in hiring costs",
      productivity: "Faster time to productivity",
      renewal: "Average contract renewal rate"
    },
    capabilities: {
      tag: "Platform Capabilities",
      title: "Built",
      titleAccent: "for Enterprise Scale",
      subtitle: "A comprehensive platform built for the world's most demanding organizations.",
      ai: "AI-Powered Matching",
      aiDesc: "Our proprietary algorithm matches your requirements with pre-vetted talent in under 48 hours.",
      security: "Enterprise Security",
      securityDesc: "SOC 2 Type II certified. Bank-grade encryption. Full compliance with GDPR, HIPAA, and more.",
      network: "Global Talent Network",
      networkDesc: "Access verified engineers across 94+ countries, all time zones covered, 24/7 support.",
      modular: "Modular Platform",
      modularDesc: "Pick and choose the services you need. Scale up or down instantly based on demand."
    },
    cta: {
      title: "Ready to Transform",
      titleAccent: "Your IT Hiring?",
      subtitle: "Join 35+ companies using Desknet to build world-class engineering teams. Get started in minutes, not months.",
      primary: "Start Free Trial",
      secondary: "Talk to Sales"
    },
    footer: {
      desc: "Global platform connecting innovative companies with verified IT talent from 94+ countries.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      rights: "All Rights Reserved",
      links: {
        features: "Features",
        postJob: "Post Job",
        findEngineers: "Find Engineers",
        getStarted: "Get Started",
        security: "Security",
        aboutUs: "About Us",
        careers: "Careers",
        contact: "Contact"
      },
      tagline: "Building the world's best IT talent network"
    },
    contact: {
      tag: "Contact Us",
      title: "Let's build the",
      titleAccent: "future",
      titleSuffix: "together",
      subtitle: "Have questions about our platform or need a custom solution? Our team is ready to help you scale your engineering operations globally.",
      form: {
        name: "Full Name",
        email: "Email Address",
        subject: "Subject",
        message: "Message",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message Sent!",
        successDesc: "Thank you for reaching out. Our team will review your message and get back to you within 24 hours.",
        sendAnother: "Send another message"
      },
      info: {
        phone: { title: "Call Us", details: "+1 (888) DESKNET", sub: "Mon-Fri from 8am to 6pm" },
        email: { title: "Email Us", details: "hello@desknet.io", sub: "Online support 24/7" },
        address: { title: "Visit Us", details: "100 Tech Plaza, Suite 500", sub: "San Francisco, CA 94105" }
      }
    },
    about: {
      tag: "About Us",
      heroTitle: "Connecting professional technicians with big companies",
      heroDesc: "Desknet is the infrastructure layer for global technical talent. We bridge the gap between the best engineers and forward-thinking companies.",
      missionTag: "Our Mission",
      missionTitle: "Transform how companies find talent and how engineers find opportunities",
      missionDesc: "Desknet is the infrastructure layer for global technical talent. We bridge the gap between the best engineers and forward-thinking companies.",
      rigorousVetting: "Rigorous Vetting",
      valuesTag: "Core Values",
      valuesTitle: "What drives us forward",
      valuesSubtitle: "Our core principles guide every decision and every feature.",
      values: {
        transparency: {
          title: "Transparency",
          desc: "Honest communication and clear terms for all parties. No hidden fees, no surprises—just straightforward collaboration."
        },
        quality: {
          title: "Quality First",
          desc: "We work only with verified engineers and serious companies committed to excellence."
        },
        compensation: {
          title: "Fair Compensation",
          desc: "Engineers deserve competitive rates. We ensure every opportunity values technical expertise."
        },
        speed: {
          title: "Speed & Efficiency",
          desc: "Time matters in tech. Our process connects talent with opportunities in days, not months."
        },
        community: {
          title: "Community Driven",
          desc: "We're not just building a platform—we're creating a community of technologists and innovators."
        },
        innovation: {
          title: "Continuous Innovation",
          desc: "Technology evolves, and we evolve with it. We continuously improve the platform."
        }
      },
      howItWorksTitle: "How Desknet Works",
      howItWorksSubtitle: "A streamlined process that benefits both engineers and companies.",
      forEngineers: "For Engineers",
      forCompanies: "For Companies",
      steps: {
        engineers: [
          { title: "Create Your Profile", desc: "Showcase your skills, experience and expected rate in minutes." },
          { title: "Get Verified", desc: "Our team verifies your profile to ensure quality matches." },
          { title: "Connect With Companies", desc: "Get opportunities that match your skills and preferences." }
        ],
        companies: [
          { title: "Post Your Requirements", desc: "Define the skills, experience and project details you need." },
          { title: "Review Matched Engineers", desc: "Review verified engineers perfectly matched to your criteria." },
          { title: "Start Building", desc: "Connect directly and start working with your new team member." }
        ]
      },
      ctaTitle: "Ready to join the network?",
      ctaSubtitle: "Start your journey today and connect with the best tech professionals and companies.",
      getStarted: "Get Started",
      learnMore: "Learn More"
    },
    testimonials: {
      tag: "Testimonials",
      title: "Trusted by",
      titleAccent: "the best",
      subtitle: "Hear from the engineering leaders and developers who are building the future on Desknet.",
      items: [
        {
          quote: "Desknet has completely transformed our hiring process. We found a Senior Architect in 48 hours who has been a game-changer for our infrastructure.",
          author: "James Wilson",
          role: "CTO at TechFlow",
          avatar: "https://picsum.photos/seed/james/100/100"
        },
        {
          quote: "As an engineer, Desknet gives me the freedom to work on world-class projects with fair compensation and full transparency. It's the platform I've been waiting for.",
          author: "Elena Rodriguez",
          role: "Senior Full Stack Engineer",
          avatar: "https://picsum.photos/seed/elena/100/100"
        },
        {
          quote: "The quality of talent on Desknet is unparalleled. Their vetting process is rigorous, ensuring we only interview the top 1% of global talent.",
          author: "Marcus Chen",
          role: "VP of Engineering at CloudScale",
          avatar: "https://picsum.photos/seed/marcus/100/100"
        }
      ]
    },
    login: {
      title: "Welcome Back",
      subtitle: "Choose your account type to continue",
      engineer: "Engineer",
      engineerDesc: "Find your next big opportunity",
      client: "Client",
      clientDesc: "Hire world-class engineering talent",
      admin: "Administrator",
      adminDesc: "Manage the Desknet platform",
      email: "Email Address",
      password: "Password",
      signIn: "Sign In",
      signInAsAdmin: "Sign In as Admin",
      signInAsEngineer: "Sign In as Engineer",
      signInAsClient: "Sign In as Client",
      forgotPassword: "Forgot Password?",
      noAccount: "Don't have an account?",
      signUp: "Sign Up",
      back: "Back to selection"
    },
    signup: {
      title: "Join Desknet",
      subtitle: "Choose your account type to get started",
      engineer: "Engineer",
      engineerDesc: "Join our network of elite engineers",
      client: "Client",
      clientDesc: "Hire verified engineering talent",
      fullName: "Full Name",
      email: "Email Address",
      password: "Password",
      companyName: "Company Name",
      firstName: "First Name",
      lastName: "Last Name",
      companyEmail: "Company Email",
      companySize: "Number of People in Company",
      createAccount: "Create Account",
      hasAccount: "Already have an account?",
      signIn: "Sign In",
      back: "Back to selection",
      continue: "Continue",
      complete: "Complete Registration",
      steps: {
        account: "Account",
        personal: "Personal",
        professional: "Professional",
        rates: "Rates",
        assets: "Assets"
      },
      fields: {
        dob: "Date of Birth",
        day: "Day",
        month: "Month",
        year: "Year",
        country: "Country",
        city: "City",
        zipCode: "Zip Code (Optional)",
        specialization: "Main IT Specialization",
        experience: "Years of Experience",
        skills: "Skills (comma separated)",
        hourlyRate: "Hourly Rate",
        halfDayRate: "Half-day Rate",
        fullDayRate: "Full-day Rate",
        languages: "Languages",
        contactInfo: "Contact Information",
        phoneNumber: "Phone Number",
        whatsappNumber: "WhatsApp Number",
        linkedin: "LinkedIn Username (Optional)",
        facebook: "Facebook Username (Optional)",
        cvUpload: "Upload CV (PDF)",
        idUpload: "Upload ID (JPG/PNG/PDF)",
        profilePic: "Profile Picture"
      },
      onboarding: {
        step1: { title: "Date of Birth", desc: "Please provide your date of birth." },
        step2: { title: "Location", desc: "Where are you currently residing?" },
        step3: { title: "Specialization", desc: "What is your primary area of technical expertise?" },
        step4: { title: "Experience", desc: "How many years have you been working in this field?" },
        step5: { title: "Skills", desc: "List your core technical skills and tools." },
        step6: { title: "Rates", desc: "Set your expected rates for different engagement types." },
        step7: { title: "Languages", desc: "What languages do you speak and at what level?" },
        step8: { title: "Contact Info", desc: "How can companies reach out to you directly?" },
        step9: { title: "CV & ID Upload", desc: "Upload your latest CV and a copy of your ID." },
        step10: { title: "Profile Picture", desc: "Add a professional photo to your profile." },
        proficiencyLevels: {
          a1: "A1 - Beginner",
          a2: "A2 - Elementary",
          b1: "B1 - Intermediate",
          b2: "B2 - Upper Intermediate",
          c1: "C1 - Advanced",
          c2: "C2 - Proficient",
          native: "Native"
        },
        placeholders: {
          searchCountry: "Search country...",
          searchCity: "Search city...",
          zipCode: "Enter zip code",
          selectCountryFirst: "Select country first",
          selectSpecializations: "Select specializations...",
          searchSkills: "Search and add skills...",
          usdPerHour: "USD per hour",
          usdHalfDay: "USD for 4 hours",
          usdFullDay: "USD for 8 hours",
          selectLanguage: "Select Language",
          selectLevel: "Level",
          phoneNumber: "Phone number",
          whatsappNumber: "WhatsApp number",
          linkedin: "e.g. johndoe",
          facebook: "e.g. johndoe",
          uploadCV: "Upload your CV",
          uploadID: "Upload your ID",
          cvFormat: "PDF format preferred, max 5MB",
          idFormat: "JPG, PNG or PDF, max 5MB",
          confirmCV: "Confirm CV",
          confirmID: "Confirm ID",
          cvConfirmed: "CV Confirmed",
          idConfirmed: "ID Confirmed",
          yearsExperience: "Years of experience",
          countryCode: "Code",
          profilePicTitle: "Profile Picture",
          profilePicDesc: "Help companies recognize you. Square images work best.",
          choosePhoto: "Choose Photo",
          confirmPhoto: "Confirm Photo",
          photoConfirmed: "Photo Confirmed",
          change: "Change",
          cancel: "Cancel",
          back: "Back",
          completeReg: "Complete Registration",
          continue: "Continue"
        }
      }
    },
    legal: {
      terms: {
        title: "Terms of Service",
        lastUpdated: "Last updated: October 2023",
        content: `Welcome to Desknet. By using our platform, you agree to the following terms:

1. Acceptance of Terms: By accessing or using Desknet, you agree to be bound by these Terms of Service and all applicable laws and regulations.

2. User Accounts: You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.

3. Platform Usage: Desknet provides a marketplace for connecting IT talent with companies. We do not guarantee employment or project success.

4. Intellectual Property: All content on this platform is the property of Desknet or its content suppliers and is protected by international copyright laws.

5. Limitation of Liability: Desknet shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.

6. Modifications: We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of the new terms.`
      },
      privacy: {
        title: "Privacy Policy",
        lastUpdated: "Last updated: October 2023",
        content: `Your privacy is important to us. This policy explains how we collect, use, and protect your personal information:

1. Information Collection: We collect information you provide directly to us, such as when you create an account, update your profile, or communicate with us.

2. Use of Information: We use your information to provide, maintain, and improve our services, to process transactions, and to send you technical notices and support messages.

3. Data Sharing: We may share your information with potential employers or clients as part of the platform's core functionality. We do not sell your personal data to third parties.

4. Data Security: We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, or destruction.

5. Cookies: We use cookies to enhance your experience and gather information about visitors and visits to our platform.

6. Your Rights: You have the right to access, correct, or delete your personal information at any time through your account settings.`
      },
      cookies: {
        title: "Cookie Policy",
        lastUpdated: "Last updated: October 2023",
        content: `This Cookie Policy explains how Desknet uses cookies and similar technologies to recognize you when you visit our platform.

1. What are cookies? Cookies are small data files that are placed on your computer or mobile device when you visit a website. They are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.

2. Why do we use cookies? We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our platform to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our platform.

3. Types of cookies we use:
- Essential cookies: Strictly necessary to provide you with services available through our platform.
- Performance and functionality cookies: Used to enhance the performance and functionality of our platform but are non-essential to their use.
- Analytics and customization cookies: Collect information that is used either in aggregate form to help us understand how our platform is being used or how effective our marketing campaigns are.

4. How can I control cookies? You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.`
      },
      agreeText: "I agree to the",
      andText: "and",
      agreeSuffix: ""
    },
    why: {
      tag: "Why Desknet",
      heroTitle: "Why",
      heroTitleAccent: "Desknet?",
      heroSubtitle: "Everything you need to build exceptional engineering teams",
      stats: {
        engineers: "Verified Engineers",
        countries: "Countries",
        success: "Success Rate"
      },
      watchDemo: "Watch how it works",
      benefitsTag: "benefits",
      benefitsTitle: "Everything you need to",
      benefitsTitleAccent: "succeed",
      benefitsSubtitle: "Comprehensive features designed for both engineers and companies",
      benefits: [
        { title: "Vetted Talent Pool", desc: "Every engineer on our platform is carefully vetted and verified." },
        { title: "Fair Compensation", desc: "Engineers set their own rates with full transparency." },
        { title: "Secure Payments", desc: "Our escrow system protects both parties." },
        { title: "24/7 Support", desc: "Our dedicated support team is always available." },
        { title: "Fast Matching", desc: "Our intelligent algorithm quickly connects you." },
        { title: "Global Network", desc: "Access talent from around the world." }
      ],
      verificationTag: "Verification Process",
      verificationTitle: "Every engineer,",
      verificationTitleAccent: "Thoroughly verified",
      verificationSubtitle: "Our rigorous verification process ensures you work only with top-tier professionals. Background checks, skill assessments and real-time verification.",
      verificationList: [
        "Technical Skills Assessment",
        "Background Verification",
        "Portfolio Review"
      ],
      comparisonTag: "Comparison",
      comparisonTitle: "Desknet vs",
      comparisonTitleAccent: "the rest",
      comparisonSubtitle: "Learn why leading companies choose Desknet over traditional platforms",
      comparison: {
        header: ["Feature", "Desknet", "Others"],
        rows: [
          ["Talent Verification", "Check", "Limited"],
          ["Transparent Pricing", "Check", "Hidden fees"],
          ["Escrow Protection", "Check", "Varies"],
          ["AI-Powered Matching", "Check", "Manual"],
          ["Global Reach", "94+ Countries", "Regional"],
          ["Support Response", "< 2 hours", "24-48 hours"]
        ]
      },
      networkTitle: "Truly",
      networkTitleAccent: "Global Network",
      networkSubtitle: "Access top-tier IT talent from 94+ countries with experience across all major tech stacks.",
      networkStats: [
        { label: "Engineers", value: "3,500+" },
        { label: "Companies", value: "35+" },
        { label: "Countries", value: "94+" },
        { label: "Uptime", value: "99.9%" }
      ],
      networkLive: "Live Engineers",
      networkProjects: "Active Projects",
      ctaTitle: "Ready to make a difference?",
      ctaSubtitle: "Join thousands of successful engineers and companies on Desknet today.",
      ctaEarning: "Start Earning",
      ctaHiring: "Start Hiring",
      ctaBadges: ["SOC 2 Certified", "No Hidden Fees", "24/7 Support"],
      verificationCards: {
        technical: "Technical Skills",
        verified: "Verified",
        background: "Background Check",
        passed: "Passed",
        identity: "Identity Verification",
        confirmed: "Confirmed"
      }
    },
    portal: {
      menu: {
        dashboard: "Dashboard",
        profile: "My Profile",
        bankAccountDetails: "Bank Account Details",
        tickets: "My Tickets",
        findJobs: "Find Jobs",
        messages: "Messages",
        settings: "Settings",
        logout: "Logout"
      },
      adminMenu: {
        dashboard: "Dashboard",
        manageUsers: "Manage Users",
        tickets: "Tickets",
        completedJobs: "Completed Jobs",
        billingInvoices: "Billing & Invoices",
        quotations: "Quotations",
        opportunities: "Opportunities",
        postJob: "Post a Job",
        messages: "Messages",
        settings: "Settings"
      },
      ticketStatuses: {
        pending: "New Tickets",
        approved: "Approved",
        waitingApproval: "Waiting for Approval",
        rejected: "Rejected",
        assignEngineer: "Assign Engineer",
        inProgress: "In Progress",
        waitingConfirmation: "Waiting for Confirmation",
        completed: "Completed",
        resolved: "Resolved",
        onSite: "On Site",
        awaitingAction: "Awaiting Action"
      },
      adminDashboard: {
        title: "Executive Overview",
        subtitle: "Real-time operational intelligence for Desknet Global",
        activeTickets: "Active Tickets",
        totalRevenue: "Total Revenue",
        pendingInvoices: "Pending Invoices",
        activeOpportunities: "Active Opportunities",
        revenueOverview: "Revenue Analytics",
        revenueSubtitle: "Monthly performance tracking",
        ticketDistribution: "Ticket Status",
        recentActivity: "Recent Activity",
        recentTickets: "Recent Service Requests",
        recentTicketsSubtitle: "Latest tickets requiring attention",
        viewAll: "View All",
        quickActions: "Quick Actions",
        newPost: "New Post",
        last30Days: "Last 30 Days"
      },
      dashboard: {
        title: "Engineer Dashboard",
        welcomeBack: "Welcome back",
        assignedTickets: "Assigned Tickets",
        rating: "Rating",
        activeTasks: "Active Tasks",
        viewAll: "View All",
        liveActivity: "Live Activity",
        networkStatus: "Network Status",
        recentTickets: "Recent Assigned Tickets",
        noAssignedTickets: "No tickets assigned yet.",
        noActiveTasks: "No active tasks assigned",
        status: "Status",
        optimal: "Optimal"
      },
      profile: {
        verified: "Verified Pro",
        verifiedEngineer: "Verified Engineer",
        edit: "Edit Profile",
        stats: {
          rate: "Hourly Rate",
          halfDayRate: "Half-day Rate",
          fullDayRate: "Full-day Rate",
          experience: "Experience",
          success: "Success Rate"
        },
        skills: "Technical Skills",
        languages: "Languages",
        contactInfo: "Contact Information"
      },
      jobs: {
        searchPlaceholder: "Search for jobs, skills, or companies...",
        searchBtn: "Search Jobs",
        apply: "Apply Now",
        remote: "Remote",
        posted: "Posted"
      },
      messages: {
        recent: "Recent Chats",
        searchPlaceholder: "Search messages...",
        empty: "Select a conversation to start messaging"
      },
      settings: {
        account: "Account Settings",
        notifications: "Email Notifications",
        notificationsDesc: "Receive job alerts and messages via email",
        twoFactor: "Two-Factor Authentication",
        twoFactorDesc: "Add an extra layer of security to your account",
        privacy: "Privacy",
        visibility: "Profile Visibility",
        visibilityDesc: "Show your profile in search results",
        delete: "Delete Account",
        enable: "Enable"
      },
      logoutConfirm: {
        title: "Confirm Logout",
        message: "Are you sure you want to log out of your account?",
        confirm: "Logout",
        cancel: "Cancel"
      },
      cv: {
        view: "View CV",
        download: "Download CV"
      },
      paymentSetup: {
        title: "Payment Method Setup",
        subtitle: "Please provide your bank account details to receive payments for your completed tickets.",
        method: "Payment Method",
        bankName: "Bank Name",
        accountHolder: "Account Holder Name",
        accountNumber: "Account Number / IBAN",
        swiftCode: "SWIFT / BIC Code",
        routingNumber: "Routing Number (Optional)",
        bankAddress: "Bank Address",
        accountType: "Account Type",
        checking: "Checking",
        savings: "Savings",
        currency: "Currency",
        exit: "Exit",
        save: "Save Payment Details",
        saving: "Saving...",
        success: "Payment Details Saved",
        successDesc: "Your payment information has been updated successfully.",
        error: "Save Failed",
        errorDesc: "Failed to save payment details. Please try again."
      },
      reminders: {
        title: "Task Reminders",
        add: "Add Task",
        placeholder: "Enter task description...",
        noTasks: "No active task reminders",
        completed: "Completed",
        priority: "Priority",
        dueDate: "Due Date",
        priorities: {
          high: "High",
          medium: "Medium",
          low: "Low"
        },
        pending: "Pending"
      }
    },
    clientPortal: {
      welcome: "Client Portal",
      guest: "Guest",
      subtitle: "Select a section below to get started",
      nav: {
        home: "Home",
        logTicket: "Log a Ticket",
        myTickets: "My Tickets",
        services: "Services & Coverage",
        billing: "Billing",
        userManagement: "Manage Users",
        companyProfile: "Company Profile",
        help: "Help & Support",
        quotations: "Quotations",
        messages: "Messages",
        logout: "Log Out",
        opportunities: "Opportunities",
        settings: "Settings"
      },
      quotations: {
        title: "Service Quotations",
        subtitle: "Manage and track project cost estimates",
        searchPlaceholder: "Search projects...",
        requestButton: "Request Quote",
        loading: "Loading quotations...",
        estimatedAmount: "Estimated Amount",
        status: {
          draft: "Draft",
          sent: "Sent",
          approved: "Approved",
          rejected: "Rejected"
        },
        sendToClient: "Send to Client",
        approve: "Approve",
        reject: "Reject",
        approveQuote: "Approve Quote",
        noQuotations: "No quotations found",
        noQuotationsDesc: "Try adjusting your search or request a new quote",
        recent: "Recent",
        unknownClient: "Unknown Client",
        giveQuote: "Give Quote",
        quoteAmount: "Quote Amount",
        firstTwoHours: "First 2 Hours",
        additionalHours: "Add. Hours",
        travelCost: "Travel Cost",
        quoteDescription: "Quote Description",
        submitQuote: "Submit Quote",
        modal: {
          title: "Request Quotation",
          subtitle: "Tell us about your project and we'll provide a cost estimate.",
          projectName: "Project Name",
          projectNamePlaceholder: "e.g. Office Network Setup",
          description: "Description",
          descriptionPlaceholder: "Describe the scope of work...",
          estimatedBudget: "Estimated Budget (Optional)",
          estimatedBudgetPlaceholder: "e.g. 5,000",
          submit: "Submit Request"
        },
        notifications: {
          requestSentTitle: "Request Sent",
          requestSentMessage: "Your quotation request has been sent successfully!",
          requestFailedTitle: "Request Failed",
          requestFailedMessage: "Failed to send quotation request.",
          statusUpdatedTitle: "Status Updated",
          statusUpdatedMessage: "Quotation status updated to {status}.",
          updateFailedTitle: "Update Failed",
          updateFailedMessage: "Failed to update quotation status."
        }
      },
      stats: {
        activeTickets: "Active Tickets",
        activeTicketsDesc: "Currently open requests",
        teamMembers: "Team Members",
        teamMembersDesc: "Managed accounts"
      },
      viewAll: "View All",
      liveActivity: "Live Activity",
      noTickets: "No tickets found",
      cards: {
        quickActions: { name: "Quick Actions", desc: "Access frequently used features and shortcuts for common tasks" },
        logTicket: { name: "Log New Ticket", desc: "Create and submit a new support ticket or service request" },
        activeTickets: { name: "Active Tickets", desc: "View summary of your currently active and open tickets" },
        awaitingAction: { name: "Awaiting Action", desc: "Tickets requiring your attention or approval" },
        updates: { name: "Recent Updates & Notifications", desc: "Stay informed about all account activity and updates" },
        startOpportunity: { name: "Start New Opportunity", desc: "Initiate a new project or resource request" },
        coordinator: { name: "Assigned Desknet Coordinator", desc: "Contact information and details for your dedicated Desknet coordinator" },
        accountStatus: { name: "Account Status", desc: "Overview of your account status, billing, and service details" }
      },
      common: {
        back: "Back",
        return: "Return to",
        updating: "Updating Content",
        updatingDesc: "This section is currently being updated with the latest data and features for your account. Please check back soon or contact support if you need immediate assistance.",
        edit: "Edit",
        submit: "Submit",
        confirm: "Confirm",
        cancel: "Cancel",
        loading: "Loading...",
        noData: "No data found",
        viewAll: "View All",
        online: "Online",
        typeMessage: "Type your message...",
        noMessages: "No messages yet. Start a conversation with support!"
      },
      logTicket: {
        title: "Log a New Ticket",
        serviceType: "Service Type",
        estimatedDuration: "Estimated Duration",
        priority: "Priority",
        subject: "Subject",
        description: "Detailed Description",
        country: "Country",
        city: "City",
        location: "Full Location",
        contactEmail: "Contact Email",
        contactPhone: "Contact Phone Number",
        specialInstructions: "Special Instructions",
        ticketNumber: "Ticket Number",
        dateTime: "Preferred Date/Time",
        review: "Review Ticket",
        edit: "Edit Ticket",
        confirm: "Confirm & Submit",
        submitting: "Submitting...",
        steps: {
          service: "Service",
          location: "Location",
          contact: "Contact",
          details: "Details",
          review: "Review"
        },
        placeholders: {
          subject: "Brief description of the issue",
          description: "Provide as much detail as possible...",
          location: "Full site address",
          estimatedDuration: "e.g. 4 hours, 2 days",
          country: "Select country",
          city: "Enter city",
          contactEmail: "contact@example.com",
          contactPhone: "+1 234 567 890",
          specialInstructions: "Any specific access requirements or site-specific rules...",
          ticketNumber: "Internal reference number"
        },
        options: {
          serviceTypes: {
            onDemand: "On-Demand Dispatch",
            project: "Project-Based",
            maintenance: "Maintenance",
            hourly: "Hourly",
            halfDay: "Half Day",
            fullDay: "Full Day"
          },
          priorities: {
            low: "Low",
            medium: "Medium",
            high: "High",
            critical: "Critical (SLA)"
          }
        }
      },
      myTickets: {
        title: "My Tickets",
        table: {
          id: "ID",
          subject: "Subject",
          status: "Status",
          engineer: "Engineer",
          date: "Date",
          priority: "Priority",
          type: "Type",
          actions: "Actions",
          seeMore: "See More"
        },
        filters: {
          all: "All",
          status: "Status",
          priority: "Priority",
          search: "Search tickets..."
        },
        status: {
          completed: "Completed",
          resolved: "Resolved",
          inProgress: "In Progress",
          onSite: "Engineer On Site",
          assigned: "Engineer Assigned",
          quoteAccepted: "Quote Accepted",
          quoted: "Quoted",
          approved: "Approved",
          rejected: "Rejected",
          open: "Open",
          waitingForConfirmation: "Waiting for Confirmation",
          confirmCompletion: "Confirm Completion",
          rateEngineer: "How would you rate the engineer?",
          ratingSuccess: "Thank you for your feedback!"
        }
      },
      billing: {
        title: "Billing & Invoices",
        balance: "Current Balance",
        pending: "Pending Advice",
        nextBilling: "Next Billing Date",
        recentInvoices: "Recent Invoices"
      },
      subItems: {
        myTickets: {
          list: "Ticket List",
          filters: "Filters",
          timeline: "Ticket Status Timeline",
          quotation: "Quotation & Cost Visibility",
          engineer: "Engineer Assignment Details",
          comments: "Ticket Comments & Updates",
          completion: "Completion & Feedback Actions"
        },
        services: {
          catalog: "Services Catalog",
          models: "Engagement Models",
          coverage: "Country Coverage",
          rates: "Standard Rate Guidelines",
          notes: "Commercial Notes"
        },
        billing: {
          advice: "Monthly Billing Advice",
          approval: "Billing Advice Approval",
          invoices: "Invoices",
          history: "Billing History"
        },
        userManagement: {
          addRemove: "Add/Remove Users",
          access: "Access Control"
        },
        opportunities: {
          dispatch: "On-Demand Dispatch",
          project: "Project-Based",
          contract: "Contract-Based",
          fte: "Full-Time Equivalent",
          msp: "Managed Services",
          tracking: "Opportunity Tracking"
        },
        companyProfile: {
          details: "Company Details",
          contact: "Contact Details",
          location: "Location",
          billing: "Billing Information",
          operating: "Operating Countries",
          industry: "Industry"
        },
        help: {
          howItWorks: "How It Works",
          faqs: "FAQs",
          contact: "Support Contact Details",
          country: "Country Support",
          city: "City Support",
          guidelines: "Portal Guidelines",
          mapTimeZones: "Map & Time Zones",
          dispatcherTools: "Dispatcher Tools",
          trucks: "Trucks"
        }
      },
      services: {
        title: "Services & Coverage",
        itManagement: { title: "IT Management & Deployment", price: "Custom Quote", desc: "We manage your IT systems from start to finish — including setup, upgrades, and moving your infrastructure or software — to keep your business running without interruptions." },
        infrastructure: { title: "Infrastructure Build & Configuration", price: "Custom Quote", desc: "FIXORE IT Global designs, builds, and improves IT systems to match your goals, ensuring high performance, easy growth, and full compliance with all standards." },
        support: { title: "End-User & Network Support", price: "Custom Quote", desc: "Multi-level IT support is provided through onsite, remote, and network services, ensuring fast response and reliable operation for every business." },
        maintenance: { title: "Maintenance & IMAC Services", price: "Custom Quote", desc: "Break-fix and full IMAC (Install, Move, Add, Change) services that keep daily IT work running smoothly and reduce downtime as much as possible." },
        asset: { title: "Asset Lifecycle & Recycling", price: "Custom Quote", desc: "Safe and responsible IT asset management that covers removal, reuse, disposal, and resale — following strict data security and environmental standards." },
        coverage: {
          title: "Global Coverage",
          desc: "We provide services in 94+ countries with a network of 20,000+ certified engineers.",
          cta: "View Coverage Map"
        }
      },
      userManagement: {
        title: "Manage Users",
        addUser: "Add User",
        noUsers: "No sub-users found. Add your first team member!"
      },
      companyProfile: {
        title: "Company Profile",
        memberSince: "Member since",
        generalInfo: "General Information",
        industry: "Industry",
        employees: "Employees",
        website: "Website",
        contactDetails: "Contact Details",
        primaryAddress: "Primary Address",
        country: "Country",
        city: "City",
        location: "Full Location",
        description: "Company Description",
        taxId: "Tax ID / VAT Number",
        yearFounded: "Year Founded",
        linkedin: "LinkedIn Profile",
        primaryContact: "Primary Contact Person"
      },
      help: {
        title: "Help & Support",
        faqs: "Frequently Asked Questions",
        faqItems: [
          { q: 'What is the SLA for critical tickets?', a: 'Critical tickets have a 4-hour on-site response time guarantee.' },
          { q: 'How are engineers vetted?', a: 'All engineers undergo technical assessments and background checks.' },
          { q: 'Can I cancel a scheduled dispatch?', a: 'Yes, but cancellations within 24 hours may incur a fee.' }
        ],
        howItWorksItems: [
          { step: '01', title: 'Log Ticket', desc: 'Submit your request via the portal.' },
          { step: '02', title: 'Assignment', desc: 'We match a verified engineer.' },
          { step: '03', title: 'Execution', desc: 'Engineer performs the work on-site.' },
          { step: '04', title: 'Completion', desc: 'Review and approve the service.' }
        ],
        immediateHelp: "Need Immediate Help?",
        supportCenter: "Global Support Center",
        accountManager: "Account Manager",
        managerName: "Alex Thompson",
        managerRole: "Dedicated Success Manager",
        supportDesc: "Our support team is available 24/7 to assist you with any technical issues.",
        liveChat: "Live Chat",
        waitTime: "Average wait time: 2 mins",
        startChat: "Start Chat"
      },
      messages: {
        title: "Messages",
        conversations: "Conversations",
        activeChat: "Active Support Chat"
      },
      addUser: {
        title: "Add New User",
        username: "Username",
        usernamePlaceholder: "Enter username",
        email: "Email Address",
        emailPlaceholder: "user@company.com",
        role: "Role",
        roles: {
          admin: "Admin",
          manager: "Manager",
          viewer: "Viewer"
        },
        submit: "Create User"
      }
    },
    settings: {
      title: "Settings",
      profile: "Profile",
      security: "Security",
      notifications: "Notifications",
      preferences: "Preferences",
      profileInfo: "Profile Information",
      profileDesc: "Update your personal details and how others see you on the platform.",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      saveChanges: "Save Changes",
      securitySettings: "Security Settings",
      securityDesc: "Manage your password and account security preferences.",
      passwordReq: "Password Requirements",
      passwordReqDesc: "To keep your account secure, passwords must be at least 8 characters long and include a mix of letters, numbers, and symbols.",
      newPassword: "New Password",
      confirmPassword: "Confirm New Password",
      updatePassword: "Update Password",
      notifPrefs: "Notification Preferences",
      notifDesc: "Control how and when you receive updates from the Desknet platform.",
      emailNotif: "Email Notifications",
      emailNotifDesc: "Receive updates about tickets, jobs, and invoices via email.",
      pushNotif: "Push Notifications",
      pushNotifDesc: "Get real-time alerts in your browser or mobile device.",
      saveNotif: "Save Notification Settings",
      platformPrefs: "Platform Preferences",
      platformDesc: "Customize your interface and localization settings.",
      language: "Language",
      appearance: "Appearance",
      light: "Light",
      dark: "Dark",
      timezone: "Timezone",
      savePrefs: "Save Preferences",
      dangerZone: "Danger Zone",
      deleteAccount: "Delete Account",
      deleteDesc: "Permanently delete your account and all associated data. This action cannot be undone.",
      deleteConfirmTitle: "Are you absolutely sure?",
      deleteConfirmDesc: "This action is permanent and cannot be undone. All your data, tickets, and messages will be lost forever.",
      deleteConfirmButton: "Yes, Delete My Account",
      cancel: "Cancel",
      successProfile: "Profile updated successfully!",
      errorProfile: "Failed to update profile. Please try again.",
      successPassword: "Password updated successfully!",
      errorPassword: "Failed to update password.",
      successNotif: "Notification preferences saved!",
      errorNotif: "Failed to save notifications.",
      successPrefs: "Platform preferences updated!",
      errorPrefs: "Failed to update preferences.",
      errorDelete: "Failed to delete account."
    },
    messaging: {
      translate: "Translate message",
      translated: "Translated",
      showOriginal: "Show original"
    },
    aiChat: {
      title: "GEN-AI Assistant",
      placeholder: "Ask anything about our services...",
      welcome: "Welcome to the future of engineering. I am GEN-AI, your advanced intelligence assistant. How can I optimize your experience today?",
      error: "Sorry, I encountered an error. Please try again.",
      clear: "Clear chat",
      close: "Close sidebar"
    },
    news: {
      tag: "Latest Updates",
      title: "IT News &",
      titleAccent: "Insights",
      subtitle: "Stay updated with the latest trends, breakthroughs, and insights from the world of technology and global IT talent.",
      readMore: "Read More",
      backToNews: "Back to News",
      categories: {
        all: "All",
        ai: "AI & ML",
        remote: "Remote Work",
        security: "Security",
        cloud: "Cloud Computing"
      },
      items: [
        {
          id: 1,
          title: "AI Breakthrough: Autonomous Coding Agents",
          excerpt: "New AI models are now capable of handling complex software architecture tasks, reducing development time by 40%.",
          date: "April 5, 2026",
          category: "AI & ML",
          image: "https://picsum.photos/seed/ai-coding/800/600",
          content: "The landscape of software development is undergoing a seismic shift with the introduction of autonomous coding agents. These advanced AI models don't just suggest snippets of code; they can understand entire project architectures, refactor legacy systems, and even debug complex race conditions that human developers might miss. Industry experts predict that by 2027, over 60% of routine coding tasks will be handled by these AI assistants, allowing human engineers to focus on high-level design and strategic problem-solving."
        },
        {
          id: 2,
          title: "The Future of Global Remote Work in 2026",
          excerpt: "Remote work has evolved into a 'Global First' approach, where talent location is secondary to skill and cultural fit.",
          date: "April 2, 2026",
          category: "Remote Work",
          image: "https://picsum.photos/seed/remote-work/800/600",
          content: "As we move further into 2026, the concept of 'remote work' has matured into a sophisticated 'Global First' strategy. Companies are no longer just hiring remotely to save costs; they are doing it to access the absolute best talent regardless of borders. Desknet's latest data shows a 45% increase in cross-continental engineering teams. The key to success in this environment is asynchronous communication and robust digital infrastructure that bridges the gap between time zones."
        },
        {
          id: 3,
          title: "Quantum Computing Hits the Cloud",
          excerpt: "Major cloud providers are now offering quantum-as-a-service, opening new doors for cryptography and optimization.",
          date: "March 28, 2026",
          category: "Cloud Computing",
          image: "https://picsum.photos/seed/quantum/800/600",
          content: "Quantum computing is no longer confined to research labs. This month, major cloud providers announced the general availability of quantum-as-a-service (QaaS). This allows enterprises to run complex optimization algorithms and simulate molecular structures at speeds previously thought impossible. While we are still in the early stages of the 'Quantum Era', the implications for cryptography, financial modeling, and drug discovery are profound."
        },
        {
          id: 4,
          title: "Cybersecurity: The Zero-Trust Mandate",
          excerpt: "With the rise of sophisticated phishing attacks, Zero-Trust architecture has become a requirement for all enterprises.",
          date: "March 25, 2026",
          category: "Security",
          image: "https://picsum.photos/seed/security/800/600",
          content: "In an era where perimeter-based security is no longer sufficient, Zero-Trust architecture has emerged as the gold standard. The 'never trust, always verify' principle is now being applied at every layer of the enterprise stack. From biometric hardware keys to AI-driven anomaly detection, companies are investing heavily to protect their data in an increasingly hostile digital environment. Desknet ensures all its verified engineers are trained in the latest security protocols to maintain this standard."
        }
      ]
    }
  },
  ru: {
    nav: {
      home: "Главная",
      signUp: "Регистрация",
      platform: "Платформа",
      solutions: "Решения",
      pricing: "Цены",
      resources: "Ресурсы",
      login: "Войти",
      contact: "Контакты",
      news: "Новости",
      getStarted: "Начать"
    },
    ticket: {
      tag: "Поддержка",
      title: "Создать",
      titleAccent: "Тикет",
      subtitle: "Нужна помощь? Наша служба поддержки готова помочь вам с любыми техническими вопросами или вопросами по аккаунту.",
      steps: {
        category: "Категория",
        details: "Детали",
        priority: "Приоритет",
        review: "Проверка"
      },
      fields: {
        type: "Тип проблемы",
        subject: "Тема",
        description: "Описание",
        urgency: "Срочность",
        impact: "Влияние"
      },
      placeholders: {
        subject: "Кратко опишите проблему",
        description: "Предоставьте как можно больше деталей..."
      },
      submit: "Отправить тикет",
      success: "Тикет успешно отправлен",
      successDesc: "Наша команда рассмотрит ваш запрос и свяжется с вами в ближайшее время."
    },
    hero: {
      title: "Найдите лучших",
      titleAccent: "IT-талантов по всему миру",
      subtitle: "Свяжитесь с проверенными инженерами из 94+ стран. Создайте команду своей мечты за считанные дни, а не месяцы.",
      ctaPrimary: "Начать найм",
      ctaSecondary: "Смотреть демо"
    },
    trusted: "Нам доверяют лидеры индустрии",
    stats: {
      tag: "В цифрах",
      title: "Масштабирование",
      titleAccent: "корпоративного уровня",
      subtitle: "Присоединяйтесь к самым быстрорастущим компаниям мира, которые доверяют Desknet в поиске IT-талантов",
      verified: "Проверенные инженеры",
      verifiedSub: "Готовые к работе специалисты",
      partners: "Компании-партнеры",
      partnersSub: "Надежные партнеры",
      matchTime: "ср. время подбора",
      matchTimeSub: "Мгновенный подбор на базе ИИ",
      satisfaction: "Удовлетворенность клиентов",
      satisfactionSub: "Индекс счастья клиентов"
    },
    metrics: {
      matchTime: "Время до первого совпадения",
      industryAvg: "по сравнению со средним по отрасли",
      faster: "в 6 раз быстрее",
      tag: "Реальные результаты",
      title: "Метрики,",
      titleAccent: "которые имеют значение",
      subtitle: "Наши клиенты видят измеримые улучшения в скорости найма, эффективности затрат и качестве талантов с первого дня.",
      reduction: "Снижение затрат на найм",
      productivity: "Быстрый выход на продуктивность",
      renewal: "Средний уровень продления контрактов"
    },
    capabilities: {
      tag: "Возможности платформы",
      title: "Создано",
      titleAccent: "для корпоративного масштаба",
      subtitle: "Комплексная платформа, созданная для самых требовательных организаций мира.",
      ai: "Подбор на базе ИИ",
      aiDesc: "Наш запатентованный алгоритм подбирает специалистов под ваши требования менее чем за 48 часов.",
      security: "Корпоративная безопасность",
      securityDesc: "Сертификация SOC 2 Type II. Шифрование банковского уровня. Полное соответствие GDPR, HIPAA и др.",
      network: "Глобальная сеть талантов",
      networkDesc: "Доступ к проверенным инженерам в 94+ странах, охват всех часовых поясов, поддержка 24/7.",
      modular: "Модульная платформа",
      modularDesc: "Выбирайте только нужные услуги. Мгновенно масштабируйтесь в зависимости от спроса."
    },
    cta: {
      title: "Готовы трансформировать",
      titleAccent: "найм в IT?",
      subtitle: "Присоединяйтесь к 35+ компаниям, использующим Desknet для создания инженерных команд мирового уровня. Начните за минуты, а не месяцы.",
      primary: "Начать пробный период",
      secondary: "Связаться с отделом продаж"
    },
    footer: {
      desc: "Глобальная платформа для поиска и управления IT-талантами корпоративного уровня.",
      product: "Продукт",
      company: "Компания",
      legal: "Юридическая информация",
      rights: "Все права защищены.",
      links: {
        features: "Возможности",
        postJob: "Разместить вакансию",
        findEngineers: "Найти инженеров",
        getStarted: "Начать",
        security: "Безопасность",
        aboutUs: "О нас",
        careers: "Карьера",
        contact: "Контакты"
      },
      tagline: "Создаем лучшую в мире сеть IT-талантов"
    },
    contact: {
      tag: "Свяжитесь с нами",
      title: "Давайте строить",
      titleAccent: "будущее",
      titleSuffix: "вместе",
      subtitle: "Есть вопросы о нашей платформе или нужно индивидуальное решение? Наша команда готова помочь вам масштабировать ваши инженерные операции по всему миру.",
      form: {
        name: "Полное имя",
        email: "Электронная почта",
        subject: "Тема",
        message: "Сообщение",
        submit: "Отправить сообщение",
        sending: "Отправка...",
        success: "Сообщение отправлено!",
        successDesc: "Спасибо за обращение. Наша команда рассмотрит ваше сообщение и свяжется с вами в течение 24 часов.",
        sendAnother: "Отправить еще одно сообщение"
      },
      info: {
        phone: { title: "Позвоните нам", details: "+1 (888) DESKNET", sub: "Пн-Пт с 8:00 до 18:00" },
        email: { title: "Напишите нам", details: "hello@desknet.io", sub: "Онлайн поддержка 24/7" },
        address: { title: "Посетите нас", details: "100 Tech Plaza, Suite 500", sub: "Сан-Франциско, Калифорния 94105" }
      }
    },
    about: {
      tag: "О нас",
      heroTitle: "Объединяем профессиональных техников с крупными компаниями",
      heroDesc: "Desknet — это инфраструктурный слой для глобальных технических талантов. Мы сокращаем разрыв между лучшими инженерами и дальновидными компаниями.",
      missionTag: "Наша миссия",
      missionTitle: "Трансформировать то, как компании находят таланты, а инженеры — возможности",
      missionDesc: "Desknet — это инфраструктурный слой для глобальных технических талантов. Мы сокращаем разрыв между лучшими инженерами и дальновидными компаниями.",
      rigorousVetting: "Строгий отбор",
      valuesTag: "Основные ценности",
      valuesTitle: "Что движет нами вперед",
      valuesSubtitle: "Наши основные принципы определяют каждое решение и каждую функцию.",
      values: {
        transparency: {
          title: "Прозрачность",
          desc: "Честное общение и четкие условия для всех сторон. Никаких скрытых комиссий, никаких сюрпризов — только прямое сотрудничество."
        },
        quality: {
          title: "Качество прежде всего",
          desc: "Мы работаем только с проверенными инженерами и серьезными компаниями, стремящимися к совершенству."
        },
        compensation: {
          title: "Справедливое вознаграждение",
          desc: "Инженеры заслуживают конкурентоспособных ставок. Мы гарантируем, что каждая возможность ценит технический опыт."
        },
        speed: {
          title: "Скорость и эффективность",
          desc: "В технологиях время имеет значение. Наш процесс связывает таланты с возможностями за считанные дни, а не месяцы."
        },
        community: {
          title: "Ориентированность на сообщество",
          desc: "Мы не просто строим платформу — мы создаем сообщество технологов и инноваторов."
        },
        innovation: {
          title: "Постоянные инновации",
          desc: "Технологии развиваются, и мы развиваемся вместе с ними. Мы постоянно совершенствуем платформу."
        }
      },
      howItWorksTitle: "Как работает Desknet",
      howItWorksSubtitle: "Оптимизированный процесс, который приносит пользу как инженерам, так и компаниям.",
      forEngineers: "Для инженеров",
      forCompanies: "Для компаний",
      steps: {
        engineers: [
          { title: "Создайте свой профиль", desc: "Продемонстрируйте свои навыки, опыт и ожидаемую ставку за считанные минуты." },
          { title: "Пройдите верификацию", desc: "Наша команда проверяет ваш профиль, чтобы гарантировать качественные совпадения." },
          { title: "Связывайтесь с компаниями", desc: "Получайте возможности, соответствующие вашим навыкам и предпочтениям." }
        ],
        companies: [
          { title: "Разместите свои требования", desc: "Определите необходимые навыки, опыт и детали проекта." },
          { title: "Просмотрите подходящих инженеров", desc: "Изучите проверенных инженеров, идеально подходящих под ваши критерии." },
          { title: "Начните работу", desc: "Связывайтесь напрямую и начинайте работать с новым членом вашей команды." }
        ]
      },
      ctaTitle: "Готовы присоединиться к сети?",
      ctaSubtitle: "Начните свое путешествие сегодня и свяжитесь с лучшими техническими специалистами и компаниями.",
      getStarted: "Начать",
      learnMore: "Узнать больше"
    },
    testimonials: {
      tag: "Отзывы",
      title: "Нам доверяют",
      titleAccent: "лучшие",
      subtitle: "Узнайте мнение инженерных лидеров и разработчиков, которые строят будущее вместе с Desknet.",
      items: [
        {
          quote: "Desknet полностью изменил наш процесс найма. Мы нашли ведущего архитектора за 48 часов, и он стал ключевым игроком в развитии нашей инфраструктуры.",
          author: "Джеймс Уилсон",
          role: "CTO в TechFlow",
          avatar: "https://picsum.photos/seed/james/100/100"
        },
        {
          quote: "Как инженер, Desknet дает мне свободу работать над проектами мирового уровня со справедливым вознаграждением и полной прозрачностью. Это именно та платформа, которую я ждал.",
          author: "Елена Родригес",
          role: "Senior Full Stack Engineer",
          avatar: "https://picsum.photos/seed/elena/100/100"
        },
        {
          quote: "Качество талантов в Desknet не имеет равных. Их процесс отбора очень строгий, что гарантирует нам интервью только с лучшим 1% мировых талантов.",
          author: "Маркус Чен",
          role: "VP of Engineering в CloudScale",
          avatar: "https://picsum.photos/seed/marcus/100/100"
        }
      ]
    },
    login: {
      title: "С возвращением",
      subtitle: "Выберите тип аккаунта, чтобы продолжить",
      engineer: "Инженер",
      engineerDesc: "Найдите свою следующую большую возможность",
      client: "Клиент",
      clientDesc: "Наймите инженерные таланты мирового уровня",
      admin: "Администратор",
      adminDesc: "Управление платформой Desknet",
      email: "Электронная почта",
      password: "Пароль",
      signIn: "Войти",
      signInAsAdmin: "Войти как админ",
      signInAsEngineer: "Войти как инженер",
      signInAsClient: "Войти как клиент",
      forgotPassword: "Забыли пароль?",
      noAccount: "Нет аккаунта?",
      signUp: "Зарегистрироваться",
      back: "Назад к выбору"
    },
    signup: {
      title: "Присоединяйтесь к Desknet",
      subtitle: "Выберите тип аккаунта, чтобы начать",
      engineer: "Инженер",
      engineerDesc: "Присоединяйтесь к нашей сети элитных инженеров",
      client: "Клиент",
      clientDesc: "Наймите проверенных инженерных талантов",
      fullName: "Полное имя",
      email: "Электронная почта",
      password: "Пароль",
      companyName: "Название компании",
      firstName: "Имя",
      lastName: "Фамилия",
      companyEmail: "Рабочая почта",
      companySize: "Количество сотрудников",
      createAccount: "Создать аккаунт",
      hasAccount: "Уже есть аккаунт?",
      signIn: "Войти",
      back: "Назад к выбору",
      continue: "Продолжить",
      complete: "Завершить регистрацию",
      steps: {
        account: "Аккаунт",
        personal: "Личные данные",
        professional: "Опыт",
        rates: "Ставки",
        assets: "Файлы"
      },
      fields: {
        dob: "Дата рождения",
        day: "День",
        month: "Месяц",
        year: "Год",
        country: "Страна",
        city: "Город",
        zipCode: "Почтовый индекс (необязательно)",
        specialization: "Основная специализация",
        experience: "Лет опыта",
        skills: "Навыки (через запятую)",
        hourlyRate: "Почасовая ставка",
        halfDayRate: "Ставка за полдня",
        fullDayRate: "Ставка за полный день",
        languages: "Языки",
        contactInfo: "Контактная информация",
        phoneNumber: "Номер телефона",
        whatsappNumber: "Номер WhatsApp",
        linkedin: "Имя пользователя LinkedIn (необязательно)",
        facebook: "Имя пользователя Facebook (необязательно)",
        cvUpload: "Загрузить CV (PDF)",
        idUpload: "Загрузить ID (JPG/PNG/PDF)",
        profilePic: "Фото профиля"
      },
      onboarding: {
        step1: { title: "Дата рождения", desc: "Пожалуйста, укажите вашу дату рождения." },
        step2: { title: "Местоположение", desc: "Где вы сейчас проживаете?" },
        step3: { title: "Специализация", desc: "Какова ваша основная область технических знаний?" },
        step4: { title: "Опыт работы", desc: "Сколько лет вы работаете в этой области?" },
        step5: { title: "Навыки", desc: "Перечислите ваши основные технические навыки и инструменты." },
        step6: { title: "Ставки", desc: "Установите ожидаемые ставки для различных типов взаимодействия." },
        step7: { title: "Языки", desc: "На каких языках вы говорите и на каком уровне?" },
        step8: { title: "Контактная информация", desc: "Как компании могут связаться с вами напрямую?" },
        step9: { title: "Загрузка CV и ID", desc: "Загрузите ваше последнее резюме и копию вашего удостоверения личности." },
        step10: { title: "Фото профиля", desc: "Добавьте профессиональное фото в свой профиль." },
        proficiencyLevels: {
          a1: "A1 - Начальный",
          a2: "A2 - Элементарный",
          b1: "B1 - Средний",
          b2: "B2 - Выше среднего",
          c1: "C1 - Продвинутый",
          c2: "C2 - Свободное владение",
          native: "Родной"
        },
        placeholders: {
          searchCountry: "Поиск страны...",
          searchCity: "Поиск города...",
          zipCode: "Введите почтовый индекс",
          selectCountryFirst: "Сначала выберите страну",
          selectSpecializations: "Выберите специализации...",
          searchSkills: "Поиск и добавление навыков...",
          usdPerHour: "USD в час",
          usdHalfDay: "USD за 4 часа",
          usdFullDay: "USD за 8 часов",
          selectLanguage: "Выберите язык",
          selectLevel: "Уровень",
          phoneNumber: "Номер телефона",
          whatsappNumber: "Номер WhatsApp",
          linkedin: "например, johndoe",
          facebook: "например, johndoe",
          uploadCV: "Загрузите ваше CV",
          uploadID: "Загрузите ваше удостоверение личности",
          cvFormat: "Предпочтительно PDF, макс. 5МБ",
          idFormat: "JPG, PNG или PDF, макс. 5МБ",
          confirmCV: "Подтвердить CV",
          confirmID: "Подтвердить ID",
          cvConfirmed: "CV подтверждено",
          idConfirmed: "ID подтверждено",
          yearsExperience: "Лет опыта",
          countryCode: "Код",
          profilePicTitle: "Фото профиля",
          profilePicDesc: "Помогите компаниям узнать вас. Квадратные изображения работают лучше всего.",
          choosePhoto: "Выбрать фото",
          confirmPhoto: "Подтвердить фото",
          photoConfirmed: "Фото подтверждено",
          change: "Изменить",
          cancel: "Отмена",
          back: "Назад",
          completeReg: "Завершить регистрацию",
          continue: "Продолжить"
        }
      }
    },
    legal: {
      terms: {
        title: "Условия обслуживания",
        lastUpdated: "Последнее обновление: Октябрь 2023",
        content: `Добро пожаловать в Desknet. Используя нашу платформу, вы соглашаетесь со следующими условиями:

1. Принятие условий: Доступ к Desknet или его использование означает ваше согласие с данными Условиями обслуживания и всеми применимыми законами и правилами.

2. Учетные записи пользователей: Вы несете ответственность за сохранение конфиденциальности вашей учетной записи и пароля. Вы соглашаетесь принять на себя ответственность за все действия, которые происходят под вашей учетной записью.

3. Использование платформы: Desknet предоставляет торговую площадку для связи ИТ-специалистов с компаниями. Мы не гарантируем трудоустройство или успех проекта.

4. Интеллектуальная собственность: Весь контент на этой платформе является собственностью Desknet или ее поставщиков контента и защищен международными законами об авторском праве.

5. Ограничение ответственности: Desknet не несет ответственности за любые косвенные, случайные, специальные, вытекающие или штрафные убытки, возникшие в результате использования вами сервиса.

6. Изменения: Мы оставляем за собой право изменять эти условия в любое время. Продолжение использования платформы означает принятие новых условий.`
      },
      privacy: {
        title: "Политика конфиденциальности",
        lastUpdated: "Последнее обновление: Октябрь 2023",
        content: `Ваша конфиденциальность важна для нас. В этой политике объясняется, как мы собираем, используем и защищаем вашу личную информацию:

1. Сбор информации: Мы собираем информацию, которую вы предоставляете нам напрямую, например, когда вы создаете учетную запись, обновляете свой профиль или общаетесь с нами.

2. Использование информации: Мы используем вашу информацию для предоставления, поддержки и улучшения наших услуг, обработки транзакций и отправки вам технических уведомлений и сообщений службы поддержки.

3. Обмен данными: Мы можем делиться вашей информацией с потенциальными работодателями или клиентами в рамках основных функций платформы. Мы не продаем ваши личные данные третьим лицам.

4. Безопасность данных: Мы принимаем разумные меры безопасности для защиты вашей личной информации от несанкционированного доступа, раскрытия или уничтожения.

5. Файлы cookie: Мы используем файлы cookie, чтобы улучшить ваш опыт и собрать информацию о посетителях и посещениях нашей платформы.

6. Ваши права: Вы имеете право на доступ, исправление или удаление вашей личной информации в любое время через настройки вашей учетной записи.`
      },
      cookies: {
        title: "Политика использования файлов cookie",
        lastUpdated: "Последнее обновление: Октябрь 2023",
        content: `Эта Политика использования файлов cookie объясняет, как Desknet использует файлы cookie и аналогичные технологии для вашего распознавания при посещении нашей платформы.

1. Что такое файлы cookie? Файлы cookie — это небольшие файлы данных, которые размещаются на вашем компьютере или мобильном устройстве при посещении веб-сайта. Они широко используются владельцами веб-сайтов для обеспечения работы их сайтов или повышения эффективности их работы, а также для предоставления отчетной информации.

2. Почему мы используем файлы cookie? Мы используем собственные и сторонние файлы cookie по нескольким причинам. Некоторые файлы cookie необходимы по техническим причинам для работы нашей платформы, и мы называем их «основными» или «строго необходимыми». Другие файлы cookie также позволяют нам отслеживать и ориентироваться на интересы наших пользователей, чтобы улучшить опыт работы на нашей платформе.

3. Типы файлов cookie, которые мы используем:
- Основные файлы cookie: Строго необходимы для предоставления вам услуг, доступных через нашу платформу.
- Файлы cookie для повышения производительности и функциональности: Используются для улучшения производительности и функциональности нашей платформы, но не являются обязательными для их использования.
- Аналитические и настроечные файлы cookie: Собирают информацию, которая используется либо в совокупной форме, чтобы помочь нам понять, как используется наша платформа или насколько эффективны наши маркетинговые кампании.

4. Как я могу контролировать файлы cookie? У вас есть право решать, принимать или отклонять файлы cookie. Вы можете установить или изменить настройки своего веб-браузера, чтобы принимать или отклонять файлы cookie. Если вы решите отклонить файлы cookie, вы все равно сможете использовать наш веб-сайт, хотя ваш доступ к некоторым функциям и разделам нашего веб-сайта может быть ограничен.`
      },
      agreeText: "Я согласен с",
      andText: "и",
      agreeSuffix: ""
    },
    why: {
      tag: "Почему Desknet",
      heroTitle: "Почему",
      heroTitleAccent: "Desknet?",
      heroSubtitle: "Все, что вам нужно для создания исключительных инженерных команд",
      stats: {
        engineers: "Проверенные инженеры",
        countries: "Страны",
        success: "Успешность"
      },
      watchDemo: "Посмотрите, как это работает",
      benefitsTag: "преимущества",
      benefitsTitle: "Все, что вам нужно для",
      benefitsTitleAccent: "успеха",
      benefitsSubtitle: "Комплексные функции, разработанные как для инженеров, так и для компаний",
      benefits: [
        { title: "Проверенный пул талантов", desc: "Каждый инженер на нашей платформе проходит тщательную проверку и верификацию." },
        { title: "Справедливое вознаграждение", desc: "Инженеры сами устанавливают свои ставки при полной прозрачности." },
        { title: "Безопасные платежи", desc: "Наша система эскроу защищает обе стороны." },
        { title: "Поддержка 24/7", desc: "Наша специальная служба поддержки всегда доступна." },
        { title: "Быстрый подбор", desc: "Наш интеллектуальный алгоритм быстро связывает вас." },
        { title: "Глобальная сеть", desc: "Доступ к талантам со всего мира." }
      ],
      verificationTag: "Процесс верификации",
      verificationTitle: "Каждый инженер,",
      verificationTitleAccent: "Тщательно проверен",
      verificationSubtitle: "Наш строгий процесс верификации гарантирует, что вы работаете только с профессионалами высшего уровня. Проверка биографии, оценка навыков и верификация в реальном времени.",
      verificationList: [
        "Оценка технических навыков",
        "Проверка биографии",
        "Обзор портфолио"
      ],
      comparisonTag: "Сравнение",
      comparisonTitle: "Desknet против",
      comparisonTitleAccent: "остальных",
      comparisonSubtitle: "Узнайте, почему ведущие компании выбирают Desknet вместо традиционных платформ",
      comparison: {
        header: ["Функция", "Desknet", "Другие"],
        rows: [
          ["Верификация талантов", "Check", "Ограничено"],
          ["Прозрачное ценообразование", "Check", "Скрытые комиссии"],
          ["Защита эскроу", "Check", "Варьируется"],
          ["Подбор на базе ИИ", "Check", "Вручную"],
          ["Глобальный охват", "94+ Страны", "Региональный"],
          ["Ответ поддержки", "< 2 часов", "24-48 часов"]
        ]
      },
      networkTitle: "По-настоящему",
      networkTitleAccent: "Глобальная сеть",
      networkSubtitle: "Доступ к высококлассным IT-талантам из 94+ стран с опытом работы во всех основных технологических стеках.",
      networkStats: [
        { label: "Инженеры", value: "3,500+" },
        { label: "Компании", value: "35+" },
        { label: "Страны", value: "94+" },
        { label: "Uptime", value: "99.9%" }
      ],
      networkLive: "Инженеры онлайн",
      networkProjects: "Активные проекты",
      ctaTitle: "Готовы внести свой вклад?",
      ctaSubtitle: "Присоединяйтесь к тысячам успешных инженеров и компаний на Desknet уже сегодня.",
      ctaEarning: "Начать зарабатывать",
      ctaHiring: "Начать найм",
      ctaBadges: ["Сертификация SOC 2", "Без скрытых комиссий", "Поддержка 24/7"],
      verificationCards: {
        technical: "Технические навыки",
        verified: "Проверено",
        background: "Проверка биографии",
        passed: "Пройдено",
        identity: "Верификация личности",
        confirmed: "Подтверждено"
      }
    },
    portal: {
      menu: {
        dashboard: "Панель управления",
        profile: "Мой профиль",
        bankAccountDetails: "Банковские реквизиты",
        tickets: "Мои тикеты",
        findJobs: "Поиск работы",
        messages: "Сообщения",
        settings: "Настройки",
        logout: "Выйти"
      },
      adminMenu: {
        dashboard: "Панель управления",
        manageUsers: "Управление пользователями",
        tickets: "Тикеты",
        completedJobs: "Завершенные работы",
        billingInvoices: "Счета и инвойсы",
        quotations: "Котировки",
        opportunities: "Возможности",
        postJob: "Опубликовать вакансию",
        messages: "Сообщения",
        settings: "Настройки"
      },
      adminDashboard: {
        title: "Исполнительный обзор",
        subtitle: "Оперативная информация в реальном времени для Desknet Global",
        activeTickets: "Активные тикеты",
        totalRevenue: "Общая выручка",
        pendingInvoices: "Ожидающие счета",
        activeOpportunities: "Активные возможности",
        revenueOverview: "Аналитика выручки",
        revenueSubtitle: "Ежемесячное отслеживание производительности",
        ticketDistribution: "Статус тикетов",
        recentActivity: "Последние действия",
        recentTickets: "Последние запросы на обслуживание",
        recentTicketsSubtitle: "Последние тикеты, требующие внимания",
        viewAll: "Посмотреть все",
        quickActions: "Быстрые действия",
        newPost: "Новый пост",
        last30Days: "Последние 30 дней"
      },
      ticketStatuses: {
        pending: "Новые тикеты",
        approved: "Одобрено",
        waitingApproval: "Ожидание одобрения",
        rejected: "Отклонено",
        assignEngineer: "Назначить инженера",
        inProgress: "В процессе",
        waitingConfirmation: "Ожидание подтверждения",
        completed: "Завершено",
        resolved: "Решено",
        onSite: "На объекте",
        awaitingAction: "Ожидает действий"
      },
      dashboard: {
        title: "Панель инженера",
        welcomeBack: "С возвращением",
        assignedTickets: "Назначенные тикеты",
        rating: "Рейтинг",
        activeTasks: "Активные задачи",
        viewAll: "Посмотреть все",
        liveActivity: "Активность в реальном времени",
        networkStatus: "Статус сети",
        recentTickets: "Недавно назначенные тикеты",
        noAssignedTickets: "Тикеты еще не назначены.",
        noActiveTasks: "Активных задач не назначено",
        status: "Статус",
        optimal: "Оптимально"
      },
      profile: {
        verified: "Проверенный профи",
        verifiedEngineer: "Проверенный инженер",
        edit: "Редактировать профиль",
        stats: {
          rate: "Почасовая ставка",
          halfDayRate: "Ставка за полдня",
          fullDayRate: "Ставка за полный день",
          experience: "Опыт",
          success: "Успешность"
        },
        skills: "Технические навыки",
        languages: "Языки",
        contactInfo: "Контактная информация"
      },
      jobs: {
        searchPlaceholder: "Поиск работы, навыков или компаний...",
        searchBtn: "Найти работу",
        apply: "Подать заявку",
        remote: "Удаленно",
        posted: "Опубликовано"
      },
      messages: {
        recent: "Недавние чаты",
        searchPlaceholder: "Поиск сообщений...",
        empty: "Выберите чат, чтобы начать общение"
      },
      settings: {
        account: "Настройки аккаунта",
        notifications: "Email уведомления",
        notificationsDesc: "Получать оповещения о работе и сообщения по почте",
        twoFactor: "Двухфакторная аутентификация",
        twoFactorDesc: "Добавьте дополнительный уровень безопасности",
        privacy: "Конфиденциальность",
        visibility: "Видимость профиля",
        visibilityDesc: "Показывать ваш профиль в результатах поиска",
        delete: "Удалить аккаунт",
        enable: "Включить"
      },
      logoutConfirm: {
        title: "Подтверждение выхода",
        message: "Вы уверены, что хотите выйти из своего аккаунта?",
        confirm: "Выйти",
        cancel: "Отмена"
      },
      cv: {
        view: "Посмотреть CV",
        download: "Скачать CV"
      },
      paymentSetup: {
        title: "Настройка способа оплаты",
        subtitle: "Пожалуйста, укажите данные вашего банковского счета для получения оплаты за выполненные заявки.",
        method: "Способ оплаты",
        bankName: "Название банка",
        accountHolder: "Имя владельца счета",
        accountNumber: "Номер счета / IBAN",
        swiftCode: "SWIFT / BIC код",
        routingNumber: "Маршрутный номер (необязательно)",
        bankAddress: "Адрес банка",
        accountType: "Тип счета",
        checking: "Текущий",
        savings: "Сберегательный",
        currency: "Валюта",
        exit: "Выход",
        save: "Сохранить платежные реквизиты",
        saving: "Сохранение...",
        success: "Платежные реквизиты сохранены",
        successDesc: "Ваша платежная информация была успешно обновлена.",
        error: "Ошибка сохранения",
        errorDesc: "Не удалось сохранить платежные реквизиты. Пожалуйста, попробуйте еще раз."
      },
      reminders: {
        title: "Напоминания о задачах",
        add: "Добавить задачу",
        placeholder: "Введите описание задачи...",
        noTasks: "Нет активных напоминаний о задачах",
        completed: "Завершено",
        priority: "Приоритет",
        dueDate: "Срок выполнения",
        priorities: {
          high: "Высокий",
          medium: "Средний",
          low: "Низкий"
        },
        pending: "В ожидании"
      }
    },
    clientPortal: {
      welcome: "Клиентский портал",
      guest: "Гость",
      subtitle: "Выберите раздел ниже, чтобы начать",
      nav: {
        home: "Главная",
        logTicket: "Создать тикет",
        myTickets: "Мои тикеты",
        services: "Услуги и охват",
        billing: "Биллинг",
        userManagement: "Управление пользователями",
        companyProfile: "Профиль компании",
        help: "Помощь и поддержка",
        quotations: "Коммерческие предложения",
        messages: "Сообщения",
        logout: "Выйти",
        opportunities: "Возможности",
        settings: "Настройки"
      },
      quotations: {
        title: "Коммерческие предложения",
        subtitle: "Управляйте и отслеживайте сметы проектов",
        searchPlaceholder: "Поиск проектов...",
        requestButton: "Запросить КП",
        loading: "Загрузка предложений...",
        estimatedAmount: "Оценочная сумма",
        status: {
          draft: "Черновик",
          sent: "Отправлено",
          approved: "Одобрено",
          rejected: "Отклонено"
        },
        sendToClient: "Отправить клиенту",
        approve: "Одобрить",
        reject: "Отклонить",
        approveQuote: "Одобрить предложение",
        noQuotations: "Предложения не найдены",
        noQuotationsDesc: "Попробуйте изменить параметры поиска или запросите новое предложение",
        recent: "Недавно",
        unknownClient: "Неизвестный клиент",
        giveQuote: "Дать квоту",
        quoteAmount: "Сумма квоты",
        firstTwoHours: "Первые 2 часа",
        additionalHours: "Доп. часы",
        travelCost: "Транспортные расходы",
        quoteDescription: "Описание квоты",
        submitQuote: "Отправить квоту",
        modal: {
          title: "Запрос коммерческого предложения",
          subtitle: "Расскажите нам о своем проекте, и мы предоставим смету.",
          projectName: "Название проекта",
          projectNamePlaceholder: "например, Настройка офисной сети",
          description: "Описание",
          descriptionPlaceholder: "Опишите объем работ...",
          estimatedBudget: "Оценочный бюджет (необязательно)",
          estimatedBudgetPlaceholder: "например, 5,000",
          submit: "Отправить запрос"
        },
        notifications: {
          requestSentTitle: "Запрос отправлен",
          requestSentMessage: "Ваш запрос на коммерческое предложение успешно отправлен!",
          requestFailedTitle: "Ошибка запроса",
          requestFailedMessage: "Не удалось отправить запрос на коммерческое предложение.",
          statusUpdatedTitle: "Статус обновлен",
          statusUpdatedMessage: "Статус коммерческого предложения обновлен на {status}.",
          updateFailedTitle: "Ошибка обновления",
          updateFailedMessage: "Не удалось обновить статус коммерческого предложения."
        }
      },
      stats: {
        activeTickets: "Активные тикеты",
        activeTicketsDesc: "Текущие открытые запросы",
        teamMembers: "Члены команды",
        teamMembersDesc: "Управляемые аккаунты"
      },
      viewAll: "Посмотреть все",
      liveActivity: "Живая активность",
      noTickets: "Тикеты не найдены",
      cards: {
        quickActions: { name: "Быстрые действия", desc: "Доступ к часто используемым функциям и ярлыкам для общих задач" },
        logTicket: { name: "Создать новый тикет", desc: "Создайте и отправьте новый тикет в службу поддержки или запрос на обслуживание" },
        activeTickets: { name: "Активные тикеты", desc: "Просмотр сводки ваших текущих активных и открытых тикетов" },
        awaitingAction: { name: "Ожидание действия", desc: "Тикеты, требующие вашего внимания или одобрения" },
        updates: { name: "Последние обновления и уведомления", desc: "Будьте в курсе всей активности аккаунта и обновлений" },
        startOpportunity: { name: "Начать новую возможность", desc: "Инициировать новый проект или запрос ресурсов" },
        coordinator: { name: "Назначенный координатор Desknet", desc: "Контактная информация и детали вашего выделенного координатора Desknet" },
        accountStatus: { name: "Статус аккаунта", desc: "Обзор статуса вашего аккаунта, биллинга и деталей обслуживания" }
      },
      common: {
        back: "Назад",
        return: "Вернуться к",
        updating: "Обновление контента",
        updatingDesc: "Этот раздел в настоящее время обновляется с использованием последних данных и функций для вашего аккаунта. Пожалуйста, зайдите позже или свяжитесь с поддержкой, если вам нужна немедленная помощь.",
        edit: "Редактировать",
        submit: "Отправить",
        confirm: "Подтвердить",
        cancel: "Отмена",
        loading: "Загрузка...",
        noData: "Данные не найдены",
        viewAll: "Посмотреть все",
        online: "В сети",
        typeMessage: "Введите сообщение...",
        noMessages: "Сообщений пока нет. Начните разговор с поддержкой!"
      },
      logTicket: {
        title: "Создать новый тикет",
        serviceType: "Тип услуги",
        estimatedDuration: "Оценочная продолжительность",
        priority: "Приоритет",
        subject: "Тема",
        description: "Подробное описание",
        country: "Страна",
        city: "Город",
        location: "Полный адрес",
        contactEmail: "Контактный email",
        contactPhone: "Контактный номер телефона",
        specialInstructions: "Специальные инструкции",
        ticketNumber: "Номер тикета",
        dateTime: "Предпочтительная дата/время",
        review: "Проверить тикет",
        edit: "Редактировать тикет",
        confirm: "Подтвердить и отправить",
        submitting: "Отправка...",
        steps: {
          service: "Услуга",
          location: "Местоположение",
          contact: "Контакт",
          details: "Детали",
          review: "Проверка"
        }
      },
      myTickets: {
        title: "Мои тикеты",
        table: {
          id: "ID",
          subject: "Тема",
          status: "Статус",
          engineer: "Инженер",
          date: "Дата",
          priority: "Приоритет",
          type: "Тип",
          actions: "Действия",
          seeMore: "Подробнее"
        },
        filters: {
          all: "Все",
          status: "Статус",
          priority: "Приоритет",
          search: "Поиск тикетов..."
        },
        status: {
          completed: "Завершено",
          resolved: "Решено",
          inProgress: "В процессе",
          onSite: "Инженер на объекте",
          assigned: "Инженер назначен",
          quoteAccepted: "Смета одобрена",
          quoted: "Смета выставлена",
          approved: "Одобрено",
          rejected: "Отклонено",
          open: "Открыто",
          waitingForConfirmation: "Ожидание подтверждения",
          confirmCompletion: "Подтвердить завершение",
          rateEngineer: "Как вы оцениваете инженера?",
          ratingSuccess: "Спасибо за ваш отзыв!"
        }
      },
      billing: {
        title: "Биллинг и счета",
        balance: "Текущий баланс",
        pending: "Ожидающие выплаты",
        nextBilling: "Дата следующего биллинга",
        recentInvoices: "Последние счета"
      },
      userManagement: {
        title: "Управление пользователями",
        addUser: "Добавить пользователя",
        noUsers: "Пользователи не найдены",
        roles: {
          admin: "Админ",
          manager: "Менеджер",
          viewer: "Зритель"
        }
      },
      companyProfile: {
        title: "Профиль компании",
        generalInfo: "Общая информация",
        industry: "Отрасль",
        employees: "Сотрудники",
        website: "Веб-сайт",
        contactDetails: "Контактные данные",
        primaryAddress: "Основной адрес",
        country: "Страна",
        city: "Город",
        location: "Адрес",
        memberSince: "Член с"
      },
      help: {
        title: "Помощь и поддержка",
        supportDesc: "Мы здесь, чтобы помочь вам с любыми вопросами",
        howItWorks: "Как это работает",
        faqs: "Часто задаваемые вопросы",
        supportCenter: "Центр поддержки",
        startChat: "Начать чат",
        accountManager: "Ваш менеджер",
        managerName: "Никита",
        managerRole: "Аккаунт-менеджер",
        guidelines: "Руководства"
      },
      subItems: {
        companyProfile: {
           location: "Местоположение"
        },
        help: {
           howItWorks: "Как это работает",
           contact: "Контакт",
           guidelines: "Руководства"
        }
      },
      addUser: {
        title: "Добавить нового пользователя",
        username: "Имя пользователя",
        usernamePlaceholder: "Введите имя пользователя",
        email: "Электронная почта",
        emailPlaceholder: "user@company.com",
        role: "Роль",
        roles: {
          admin: "Админ",
          manager: "Менеджер",
          viewer: "Зритель"
        },
        submit: "Создать пользователя"
      }
    },
    settings: {
      title: "Настройки",
      profile: "Профиль",
      security: "Безопасность",
      notifications: "Уведомления",
      preferences: "Предпочтения",
      profileInfo: "Информация о профиле",
      profileDesc: "Обновите свои личные данные и то, как вас видят другие на платформе.",
      fullName: "Полное имя",
      email: "Адрес электронной почты",
      phone: "Номер телефона",
      saveChanges: "Сохранить изменения",
      securitySettings: "Настройки безопасности",
      securityDesc: "Управляйте своим паролем и настройками безопасности аккаунта.",
      passwordReq: "Требования к паролю",
      passwordReqDesc: "Для обеспечения безопасности вашего аккаунта пароли должны содержать не менее 8 символов и включать сочетание букв, цифр и символов.",
      newPassword: "Новый пароль",
      confirmPassword: "Подтвердите новый пароль",
      updatePassword: "Обновить пароль",
      notifPrefs: "Настройки уведомлений",
      notifDesc: "Управляйте тем, как и когда вы получаете обновления от платформы Desknet.",
      emailNotif: "Уведомления по электронной почте",
      emailNotifDesc: "Получайте обновления о тикетах, работах и счетах по электронной почте.",
      pushNotif: "Push-уведомления",
      pushNotifDesc: "Получайте оповещения в режиме реального времени в браузере или на мобильном устройстве.",
      saveNotif: "Сохранить настройки уведомлений",
      platformPrefs: "Предпочтения платформы",
      platformDesc: "Настройте интерфейс и параметры локализации.",
      language: "Язык",
      appearance: "Внешний вид",
      light: "Светлая",
      dark: "Темная",
      timezone: "Часовой пояс",
      savePrefs: "Сохранить предпочтения",
      dangerZone: "Опасная зона",
      deleteAccount: "Удалить аккаунт",
      deleteDesc: "Навсегда удалите свой аккаунт и все связанные с ним данные. Это действие нельзя отменить.",
      deleteConfirmTitle: "Вы абсолютно уверены?",
      deleteConfirmDesc: "Это действие является постоянным и не может быть отменено. Все ваши данные, тикеты и сообщения будут потеряны навсегда.",
      deleteConfirmButton: "Да, удалить мой аккаунт",
      cancel: "Отмена",
      successProfile: "Профиль успешно обновлен!",
      errorProfile: "Не удалось обновить профиль. Пожалуйста, попробуйте еще раз.",
      successPassword: "Пароль успешно обновлен!",
      errorPassword: "Не удалось обновить пароль.",
      successNotif: "Настройки уведомлений сохранены!",
      errorNotif: "Не удалось сохранить уведомления.",
      successPrefs: "Предпочтения платформы обновлены!",
      errorPrefs: "Не удалось обновить предпочтения.",
      errorDelete: "Не удалось удалить аккаунт."
    },
    messaging: {
      translate: "Перевести сообщение",
      translated: "Переведено",
      showOriginal: "Показать оригинал"
    },
    aiChat: {
      title: "GEN-AI Помощник",
      placeholder: "Спросите что угодно о наших услугах...",
      welcome: "Добро пожаловать в будущее инженерии. Я GEN-AI, ваш помощник с продвинутым интеллектом. Как я могу оптимизировать вашу работу сегодня?",
      error: "Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.",
      clear: "Очистить чат",
      close: "Закрыть панель"
    },
    news: {
      tag: "Последние обновления",
      title: "Новости IT и",
      titleAccent: "Инсайты",
      subtitle: "Будьте в курсе последних тенденций, прорывов и идей из мира технологий и глобальных IT-талантов.",
      readMore: "Читать далее",
      backToNews: "Назад к новостям",
      categories: {
        all: "Все",
        ai: "ИИ и МО",
        remote: "Удаленная работа",
        security: "Безопасность",
        cloud: "Облачные вычисления"
      },
      items: [
        {
          id: 1,
          title: "Прорыв в ИИ: Автономные агенты кодирования",
          excerpt: "Новые модели ИИ теперь способны решать сложные задачи архитектуры ПО, сокращая время разработки на 40%.",
          date: "5 апреля 2026 г.",
          category: "ИИ и МО",
          image: "https://picsum.photos/seed/ai-coding/800/600",
          content: "Ландшафт разработки программного обеспечения претерпевает сейсмический сдвиг с внедрением автономных агентов кодирования. Эти передовые модели ИИ не просто предлагают фрагменты кода; они могут понимать архитектуру всего проекта, проводить рефакторинг устаревших систем и даже отлаживать сложные условия гонки, которые могут пропустить разработчики-люди. Эксперты отрасли предсказывают, что к 2027 году более 60% рутинных задач по кодированию будут выполняться этими ИИ-помощниками, что позволит инженерам сосредоточиться на высокоуровневом проектировании и стратегическом решении проблем."
        },
        {
          id: 2,
          title: "Будущее глобальной удаленной работы в 2026 году",
          excerpt: "Удаленная работа превратилась в подход 'Global First', где местоположение таланта вторично по отношению к навыкам.",
          date: "2 апреля 2026 г.",
          category: "Удаленная работа",
          image: "https://picsum.photos/seed/remote-work/800/600",
          content: "По мере того как мы продвигаемся в 2026 год, концепция 'удаленной работы' превратилась в сложную стратегию 'Global First'. Компании больше не просто нанимают удаленно для экономии средств; они делают это, чтобы получить доступ к абсолютно лучшим талантам независимо от границ. Последние данные Desknet показывают 45-процентный рост межконтинентальных инженерных команд. Ключом к успеху в этой среде является асинхронная коммуникация и надежная цифровая инфраструктура, которая устраняет разрыв между часовыми поясами."
        },
        {
          id: 3,
          title: "Квантовые вычисления приходят в облако",
          excerpt: "Крупные облачные провайдеры теперь предлагают квантовые вычисления как сервис, открывая новые двери для криптографии.",
          date: "28 марта 2026 г.",
          category: "Облачные вычисления",
          image: "https://picsum.photos/seed/quantum/800/600",
          content: "Квантовые вычисления больше не ограничиваются исследовательскими лабораториями. В этом месяце крупные облачные провайдеры объявили об общей доступности квантовых вычислений как сервиса (QaaS). Это позволяет предприятиям запускать сложные алгоритмы оптимизации и моделировать молекулярные структуры со скоростью, которая ранее считалась невозможной. Хотя мы все еще находимся на ранних стадиях 'квантовой эры', последствия для криптографии, финансового моделирования и открытия лекарств глубоки."
        },
        {
          id: 4,
          title: "Кибербезопасность: Мандат Zero-Trust",
          excerpt: "С ростом изощренных фишинговых атак архитектура Zero-Trust стала требованием для всех предприятий.",
          date: "25 марта 2026 г.",
          category: "Безопасность",
          image: "https://picsum.photos/seed/security/800/600",
          content: "В эпоху, когда безопасности на основе периметра уже недостаточно, архитектура Zero-Trust стала золотым стандартом. Принцип 'никогда не доверяй, всегда проверяй' теперь применяется на каждом уровне корпоративного стека. От биометрических аппаратных ключей до обнаружения аномалий на основе ИИ — компании вкладывают значительные средства в защиту своих данных в условиях все более враждебной цифровой среды. Desknet гарантирует, что все его проверенные инженеры обучены последним протоколам безопасности для поддержания этого стандарта."
        }
      ]
    }
  },
  es: {
    nav: {
      home: "Inicio",
      signUp: "Registrarse",
      platform: "Plataforma",
      solutions: "Soluciones",
      pricing: "Precios",
      resources: "Recursos",
      login: "Iniciar sesión",
      contact: "Contacto",
      news: "Noticias",
      getStarted: "Comenzar"
    },
    ticket: {
      tag: "Soporte",
      title: "Registrar un",
      titleAccent: "Ticket",
      subtitle: "¿Necesita ayuda? Nuestro equipo de soporte está aquí para ayudarle con cualquier problema técnico o relacionado con su cuenta.",
      steps: {
        category: "Categoría",
        details: "Detalles",
        priority: "Prioridad",
        review: "Revisión"
      },
      fields: {
        type: "Tipo de Problema",
        subject: "Asunto",
        description: "Descripción",
        urgency: "Urgencia",
        impact: "Impacto"
      },
      placeholders: {
        subject: "Describa brevemente el problema",
        description: "Proporcione tantos detalles como sea posible..."
      },
      submit: "Enviar Ticket",
      success: "Ticket Enviado con Éxito",
      successDesc: "Nuestro equipo revisará su solicitud y se pondrá en contacto con usted en breve."
    },
    hero: {
      title: "Encuentre el Mejor",
      titleAccent: "Talento IT Global",
      subtitle: "Conéctese con ingenieros verificados de más de 94 países. Construya su equipo ideal en días, no en meses.",
      ctaPrimary: "Empezar a Contratar",
      ctaSecondary: "Ver Demo"
    },
    trusted: "Confiado por líderes de la industria",
    stats: {
      tag: "En Cifras",
      title: "Potenciando la",
      titleAccent: "escala empresarial",
      subtitle: "Únase a las empresas de más rápido crecimiento del mundo que confían en Desknet para cubrir sus necesidades de talento IT",
      verified: "Ingenieros Verificados",
      verifiedSub: "Ingenieros Pre-evaluados Listos para Trabajar",
      partners: "Empresas Asociadas",
      partnersSub: "Empresas Asociadas de Confianza",
      matchTime: "tiempo promedio de emparejamiento",
      matchTimeSub: "Emparejamiento Instantáneo Impulsado por IA",
      satisfaction: "Satisfacción del cliente",
      satisfactionSub: "Puntuación de Felicidad del Cliente"
    },
    metrics: {
      matchTime: "Tiempo hasta el primer emparejamiento",
      industryAvg: "vs. promedio de la industria",
      faster: "6 veces más rápido",
      tag: "Resultados Reales",
      title: "Métricas",
      titleAccent: "Que Importan",
      subtitle: "Nuestros clientes ven mejoras medibles en la velocidad de contratación, la eficiencia de costos y la calidad del talento desde el primer día.",
      reduction: "Reducción en costos de contratación",
      productivity: "Tiempo más rápido de productividad",
      renewal: "Tasa promedio de renovación de contratos"
    },
    capabilities: {
      tag: "Capacidades de la Plataforma",
      title: "Construida",
      titleAccent: "para Escala Empresarial",
      subtitle: "Una plataforma integral construida para las organizaciones más exigentes del mundo.",
      ai: "Emparejamiento Impulsado por IA",
      aiDesc: "Nuestro algoritmo patentado empareja sus requisitos con talento pre-evaluado en menos de 48 horas.",
      security: "Seguridad Empresarial",
      securityDesc: "Certificación SOC 2 Tipo II. Cifrado de grado bancario. Cumplimiento total con GDPR, HIPAA y más.",
      network: "Red Global de Talento",
      networkDesc: "Acceda a ingenieros verificados en más de 94 países, con cobertura de todos los husos horarios y soporte 24/7.",
      modular: "Plataforma Modular",
      modularDesc: "Elija los servicios que necesita. Aumente o reduzca su escala instantáneamente según la demanda."
    },
    cta: {
      title: "¿Listo para Transformar",
      titleAccent: "su Contratación de IT?",
      subtitle: "Únase a más de 35 empresas que utilizan Desknet para construir equipos de ingeniería de clase mundial. Comience en minutos, no en meses.",
      primary: "Iniciar Prueba Gratuita",
      secondary: "Hablar con Ventas"
    },
    footer: {
      desc: "Plataforma global que conecta empresas innovadoras con talento IT verificado de más de 94 países.",
      product: "Producto",
      company: "Empresa",
      legal: "Legal",
      rights: "Todos los derechos reservados",
      links: {
        features: "Características",
        postJob: "Publicar Trabajo",
        findEngineers: "Buscar Ingenieros",
        getStarted: "Comenzar",
        security: "Seguridad",
        aboutUs: "Sobre Nosotros",
        careers: "Carreras",
        contact: "Contacto"
      },
      tagline: "Construyendo la mejor red de talento IT del mundo"
    },
    contact: {
      tag: "Contáctenos",
      title: "Construyamos el",
      titleAccent: "futuro",
      titleSuffix: "juntos",
      subtitle: "¿Tiene preguntas sobre nuestra plataforma o necesita una solución personalizada? Nuestro equipo está listo para ayudarle a escalar sus operaciones de ingeniería globalmente.",
      form: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        subject: "Asunto",
        message: "Mensaje",
        submit: "Enviar Mensaje",
        sending: "Enviando...",
        success: "¡Mensaje Enviado!",
        successDesc: "Gracias por contactarnos. Nuestro equipo revisará su mensaje y se pondrá en contacto con usted en un plazo de 24 horas.",
        sendAnother: "Enviar otro mensaje"
      },
      info: {
        phone: { title: "Llámenos", details: "+1 (888) DESKNET", sub: "Lun-Vie de 8am a 6pm" },
        email: { title: "Envíenos un Correo", details: "hello@desknet.io", sub: "Soporte en línea 24/7" },
        address: { title: "Visítenos", details: "100 Tech Plaza, Suite 500", sub: "San Francisco, CA 94105" }
      }
    },
    about: {
      tag: "Sobre Nosotros",
      heroTitle: "Conectando técnicos profesionales con grandes empresas",
      heroDesc: "Desknet es la capa de infraestructura para el talento técnico global. Cerramos la brecha entre los mejores ingenieros y las empresas con visión de futuro.",
      missionTag: "Nuestra Misión",
      missionTitle: "Transformar cómo las empresas encuentran talento y cómo los ingenieros encuentran oportunidades",
      missionDesc: "Desknet es la capa de infraestructura para el talento técnico global. Cerramos la brecha entre los mejores ingenieros y las empresas con visión de futuro.",
      rigorousVetting: "Evaluación Rigurosa",
      valuesTag: "Valores Fundamentales",
      valuesTitle: "Lo que nos impulsa",
      valuesSubtitle: "Nuestros principios fundamentales guían cada decisión y cada característica.",
      values: {
        transparency: {
          title: "Transparencia",
          desc: "Comunicación honesta y términos claros para todas las partes. Sin tarifas ocultas, sin sorpresas, solo colaboración directa."
        },
        quality: {
          title: "Calidad Primero",
          desc: "Trabajamos solo con ingenieros verificados y empresas serias comprometidas con la excelencia."
        },
        compensation: {
          title: "Compensación Justa",
          desc: "Los ingenieros merecen tarifas competitivas. Aseguramos que cada oportunidad valore la experiencia técnica."
        },
        speed: {
          title: "Velocidad y Eficiencia",
          desc: "El tiempo importa en la tecnología. Nuestro proceso conecta el talento con oportunidades en días, no en meses."
        },
        community: {
          title: "Impulsado por la Comunidad",
          desc: "No solo estamos construyendo una plataforma, estamos creando una comunidad de tecnólogos e innovadores."
        },
        innovation: {
          title: "Innovación Continua",
          desc: "La tecnología evoluciona, y nosotros evolucionamos con ella. Mejoramos continuamente la plataforma."
        }
      },
      howItWorksTitle: "Cómo Funciona Desknet",
      howItWorksSubtitle: "Un proceso optimizado que beneficia tanto a ingenieros como a empresas.",
      forEngineers: "Para Ingenieros",
      forCompanies: "Para Empresas",
      steps: {
        engineers: [
          { title: "Cree su Perfil", desc: "Muestre sus habilidades, experiencia y tarifa esperada en minutos." },
          { title: "Verifíquese", desc: "Nuestro equipo verifica su perfil para asegurar emparejamientos de calidad." },
          { title: "Conéctese con Empresas", desc: "Obtenga oportunidades que coincidan con sus habilidades y preferencias." }
        ],
        companies: [
          { title: "Publique sus Requisitos", desc: "Defina las habilidades, experiencia y detalles del proyecto que necesita." },
          { title: "Revise Ingenieros Emparejados", desc: "Revise ingenieros verificados perfectamente adaptados a sus criterios." },
          { title: "Comience a Construir", desc: "Conéctese directamente y empiece a trabajar con su nuevo miembro del equipo." }
        ]
      },
      ctaTitle: "¿Listo para unirse a la red?",
      ctaSubtitle: "Comience su viaje hoy y conéctese con los mejores profesionales y empresas tecnológicas.",
      getStarted: "Comenzar",
      learnMore: "Saber Más"
    },
    testimonials: {
      tag: "Testimonios",
      title: "Confiado por",
      titleAccent: "los mejores",
      subtitle: "Escuche a los líderes de ingeniería y desarrolladores que están construyendo el futuro en Desknet.",
      items: [
        {
          quote: "Desknet ha transformado completamente nuestro proceso de contratación. Encontramos un Arquitecto Senior en 48 horas que ha cambiado las reglas del juego para nuestra infraestructura.",
          author: "James Wilson",
          role: "CTO en TechFlow",
          avatar: "https://picsum.photos/seed/james/100/100"
        },
        {
          quote: "Como ingeniero, Desknet me da la libertad de trabajar en proyectos de clase mundial con una compensación justa y total transparencia. Es la plataforma que estaba esperando.",
          author: "Elena Rodriguez",
          role: "Ingeniera Full Stack Senior",
          avatar: "https://picsum.photos/seed/elena/100/100"
        },
        {
          quote: "La calidad del talento en Desknet no tiene parangón. Su proceso de evaluación es riguroso, asegurando que solo entrevistemos al top 1% del talento global.",
          author: "Marcus Chen",
          role: "VP de Ingeniería en CloudScale",
          avatar: "https://picsum.photos/seed/marcus/100/100"
        }
      ]
    },
    login: {
      title: "Bienvenido de Nuevo",
      subtitle: "Elija su tipo de cuenta para continuar",
      engineer: "Ingeniero",
      engineerDesc: "Encuentre su próxima gran oportunidad",
      client: "Cliente",
      clientDesc: "Contrate talento de ingeniería de clase mundial",
      admin: "Administrador",
      adminDesc: "Gestionar la plataforma Desknet",
      email: "Correo Electrónico",
      password: "Contraseña",
      signIn: "Iniciar Sesión",
      signInAsAdmin: "Iniciar Sesión como Admin",
      signInAsEngineer: "Iniciar Sesión como Ingeniero",
      signInAsClient: "Iniciar Sesión como Cliente",
      forgotPassword: "¿Olvidó su contraseña?",
      noAccount: "¿No tiene una cuenta?",
      signUp: "Registrarse",
      back: "Volver a la selección"
    },
    signup: {
      title: "Únase a Desknet",
      subtitle: "Elija su tipo de cuenta para comenzar",
      engineer: "Ingeniero",
      engineerDesc: "Únase a nuestra red de ingenieros de élite",
      client: "Cliente",
      clientDesc: "Contrate talento de ingeniería verificado",
      fullName: "Nombre Completo",
      email: "Correo Electrónico",
      password: "Contraseña",
      companyName: "Nombre de la Empresa",
      firstName: "Nombre",
      lastName: "Apellido",
      companyEmail: "Correo de la Empresa",
      companySize: "Número de personas en la empresa",
      createAccount: "Crear Cuenta",
      hasAccount: "¿Ya tiene una cuenta?",
      signIn: "Iniciar Sesión",
      back: "Volver a la selección",
      continue: "Continuar",
      complete: "Completar Registro",
      steps: {
        account: "Cuenta",
        personal: "Personal",
        professional: "Profesional",
        rates: "Tarifas",
        assets: "Archivos"
      },
      fields: {
        dob: "Fecha de Nacimiento",
        day: "Día",
        month: "Mes",
        year: "Año",
        country: "País",
        city: "Ciudad",
        zipCode: "Código Postal (Opcional)",
        specialization: "Especialización IT Principal",
        experience: "Años de Experiencia",
        skills: "Habilidades (separadas por comas)",
        hourlyRate: "Tarifa por hora",
        halfDayRate: "Tarifa media jornada",
        fullDayRate: "Tarifa jornada completa",
        languages: "Idiomas",
        contactInfo: "Información de Contacto",
        phoneNumber: "Número de Teléfono",
        whatsappNumber: "Número de WhatsApp",
        linkedin: "Usuario de LinkedIn (Opcional)",
        facebook: "Usuario de Facebook (Opcional)",
        cvUpload: "Subir CV (PDF)",
        idUpload: "Subir Identificación (JPG/PNG/PDF)",
        profilePic: "Foto de Perfil"
      },
      onboarding: {
        step1: { title: "Fecha de Nacimiento", desc: "Por favor, proporcione su fecha de nacimiento." },
        step2: { title: "Ubicación", desc: "¿Dónde reside actualmente?" },
        step3: { title: "Especialización", desc: "¿Cuál es su área principal de experiencia técnica?" },
        step4: { title: "Experiencia", desc: "¿Cuántos años lleva trabajando en este campo?" },
        step5: { title: "Habilidades", desc: "Enumere sus habilidades técnicas y herramientas principales." },
        step6: { title: "Tarifas", desc: "Establezca sus tarifas esperadas para diferentes tipos de contratos." },
        step7: { title: "Idiomas", desc: "¿Qué idiomas habla y en qué nivel?" },
        step8: { title: "Información de Contacto", desc: "¿Cómo pueden las empresas ponerse en contacto con usted directamente?" },
        step9: { title: "Subida de CV e ID", desc: "Suba su CV más reciente y una copia de su identificación." },
        step10: { title: "Foto de Perfil", desc: "Añada una foto profesional a su perfil." },
        proficiencyLevels: {
          a1: "A1 - Principiante",
          a2: "A2 - Elemental",
          b1: "B1 - Intermedio",
          b2: "B2 - Intermedio Alto",
          c1: "C1 - Avanzado",
          c2: "C2 - Competente",
          native: "Nativo"
        },
        placeholders: {
          searchCountry: "Buscar país...",
          searchCity: "Buscar ciudad...",
          zipCode: "Introducir código postal",
          selectCountryFirst: "Seleccione primero un país",
          selectSpecializations: "Seleccionar especializaciones...",
          searchSkills: "Buscar y añadir habilidades...",
          usdPerHour: "USD por hora",
          usdHalfDay: "USD por 4 horas",
          usdFullDay: "USD por 8 horas",
          selectLanguage: "Seleccionar Idioma",
          selectLevel: "Nivel",
          phoneNumber: "Número de teléfono",
          whatsappNumber: "Número de WhatsApp",
          linkedin: "p. ej. juandiaz",
          facebook: "p. ej. juandiaz",
          uploadCV: "Suba su CV",
          uploadID: "Suba su Identificación",
          cvFormat: "Se prefiere formato PDF, máx. 5MB",
          idFormat: "JPG, PNG o PDF, máx. 5MB",
          confirmCV: "Confirmar CV",
          confirmID: "Confirmar ID",
          cvConfirmed: "CV Confirmado",
          idConfirmed: "ID Confirmado",
          yearsExperience: "Años de experiencia",
          countryCode: "Cód.",
          profilePicTitle: "Foto de Perfil",
          profilePicDesc: "Ayude a las empresas a reconocerle. Las imágenes cuadradas funcionan mejor.",
          choosePhoto: "Elegir Foto",
          confirmPhoto: "Confirmar Foto",
          photoConfirmed: "Foto Confirmada",
          change: "Cambiar",
          cancel: "Cancelar",
          back: "Atrás",
          completeReg: "Completar Registro",
          continue: "Continuar"
        }
      }
    },
    legal: {
      terms: {
        title: "Términos de Servicio",
        lastUpdated: "Última actualización: Octubre 2023",
        content: `Bienvenido a Desknet. Al utilizar nuestra plataforma, usted acepta los siguientes términos:

1. Aceptación de los Términos: El acceso o uso de Desknet constituye su aceptación de estos Términos de Servicio y de todas las leyes y regulaciones aplicables.

2. Cuentas de Usuario: Usted es responsable de mantener la confidencialidad de su cuenta y contraseña. Acepta la responsabilidad de todas las actividades que ocurran bajo su cuenta.

3. Uso de la Plataforma: Desknet proporciona un mercado para conectar profesionales de IT con empresas. No garantizamos el empleo ni el éxito de los proyectos.

4. Propiedad Intelectual: Todo el contenido de esta plataforma es propiedad de Desknet o de sus proveedores de contenido y está protegido por las leyes internacionales de derechos de autor.

5. Limitación de Responsabilidad: Desknet no será responsable de ningún daño indirecto, incidental, especial, consecuente o punitivo que resulte de su uso del servicio.

6. Cambios: Nos reservamos el derecho de modificar estos términos en cualquier momento. El uso continuado de la plataforma constituye la aceptación de los nuevos términos.`
      },
      privacy: {
        title: "Política de Privacidad",
        lastUpdated: "Última actualización: Octubre 2023",
        content: `Su privacidad es importante para nosotros. Esta política explica cómo recopilamos, utilizamos y protegemos su información personal:

1. Recopilación de Información: Recopilamos la información que usted nos proporciona directamente, como cuando crea una cuenta, actualiza su perfil o se comunica con nosotros.

2. Uso de la Información: Utilizamos su información para proporcionar, mantener y mejorar nuestros servicios, procesar transacciones y enviarle avisos técnicos y mensajes de soporte.

3. Intercambio de Datos: Podemos compartir su información con empleadores o clientes potenciales como parte de las funciones principales de la plataforma. No vendemos sus datos personales a terceros.

4. Seguridad de los Datos: Implementamos medidas de seguridad razonables para proteger su información personal contra el acceso, la divulgación o la destrucción no autorizados.

5. Cookies: Utilizamos cookies para mejorar su experiencia y recopilar información sobre los visitantes y las visitas a nuestra plataforma.

6. Sus Derechos: Usted tiene derecho a acceder, corregir o eliminar su información personal en cualquier momento a través de la configuración de su cuenta.`
      },
      cookies: {
        title: "Política de Cookies",
        lastUpdated: "Última actualización: Octubre 2023",
        content: `Esta Política de Cookies explica cómo Desknet utiliza cookies y tecnologías similares para reconocerle cuando visita nuestra plataforma.

1. ¿Qué son las cookies? Las cookies son pequeños archivos de datos que se colocan en su ordenador o dispositivo móvil cuando visita un sitio web. Son ampliamente utilizadas por los propietarios de sitios web para que sus sitios funcionen, o para que funcionen más eficientemente, así como para proporcionar información de informes.

2. ¿Por qué utilizamos cookies? Utilizamos cookies de origen y de terceros por varias razones. Algunas cookies son necesarias por razones técnicas para que nuestra plataforma funcione, y nos referimos a ellas como cookies "esenciales" o "estrictamente necesarias". Otras cookies también nos permiten rastrear y dirigirnos a los intereses de nuestros usuarios para mejorar la experiencia en nuestra plataforma.

3. Tipos de cookies que utilizamos:
- Cookies esenciales: Estrictamente necesarias para proporcionarle los servicios disponibles a través de nuestra plataforma.
- Cookies de rendimiento y funcionalidad: Se utilizan para mejorar el rendimiento y la funcionalidad de nuestra plataforma, pero no son esenciales para su uso.
- Cookies de análisis y personalización: Recopilan información que se utiliza ya sea de forma agregada para ayudarnos a entender cómo se está utilizando nuestra plataforma o qué tan efectivas son nuestras campañas de marketing.

4. ¿Cómo puedo controlar las cookies? Usted tiene derecho a decidir si acepta o rechaza las cookies. Puede establecer o modificar los controles de su navegador web para aceptar o rechazar cookies. Si decide rechazar las cookies, podrá seguir utilizando nuestro sitio web, aunque su acceso a algunas funciones y áreas de nuestro sitio web puede estar restringido.`
      },
      agreeText: "Acepto los",
      andText: "y la",
      agreeSuffix: ""
    },
    why: {
      tag: "¿Por qué Desknet?",
      heroTitle: "¿Por qué",
      heroTitleAccent: "Desknet?",
      heroSubtitle: "Todo lo que necesita para construir equipos de ingeniería excepcionales",
      stats: {
        engineers: "Ingenieros Verificados",
        countries: "Países",
        success: "Tasa de Éxito"
      },
      watchDemo: "Vea cómo funciona",
      benefitsTag: "Beneficios",
      benefitsTitle: "Todo lo que necesita para el",
      benefitsTitleAccent: "éxito",
      benefitsSubtitle: "Funciones integrales diseñadas tanto para ingenieros como para empresas",
      benefits: [
        { title: "Grupo de Talento Verificado", desc: "Cada ingeniero en nuestra plataforma pasa por un riguroso proceso de pre-evaluación y verificación." },
        { title: "Compensación Justa", desc: "Los ingenieros establecen sus propias tarifas con total transparencia." },
        { title: "Pagos Seguros", desc: "Nuestro sistema de depósito en garantía protege a ambas partes." },
        { title: "Soporte 24/7", desc: "Nuestro equipo de soporte dedicado está siempre disponible para ayudarle." },
        { title: "Emparejamiento Rápido", desc: "Nuestro algoritmo inteligente le conecta con el talento adecuado rápidamente." },
        { title: "Red Global", desc: "Acceda a talentos de todo el mundo sin las fronteras tradicionales." }
      ],
      verificationTag: "Proceso de Verificación",
      verificationTitle: "Cada Ingeniero,",
      verificationTitleAccent: "Rigurosamente Evaluado",
      verificationSubtitle: "Nuestro estricto proceso de verificación asegura que usted trabaje solo con profesionales de primer nivel. Verificación de antecedentes, evaluación de habilidades y validación en tiempo real.",
      verificationList: [
        "Evaluación de habilidades técnicas",
        "Verificación de antecedentes",
        "Revisión de portafolio"
      ],
      comparisonTag: "Comparación",
      comparisonTitle: "Desknet vs.",
      comparisonTitleAccent: "el Resto",
      comparisonSubtitle: "Descubra por qué las empresas líderes eligen Desknet sobre las plataformas tradicionales",
      comparison: {
        header: ["Característica", "Desknet", "Otros"],
        rows: [
          ["Verificación de Talento", "Check", "Limitada"],
          ["Precios Transparentes", "Check", "Tarifas Ocultas"],
          ["Protección de Escrow", "Check", "Varía"],
          ["Emparejamiento por IA", "Check", "Manual"],
          ["Alcance Global", "94+ Países", "Regional"],
          ["Respuesta de Soporte", "< 2 horas", "24-48 horas"]
        ]
      },
      networkTitle: "Una Red",
      networkTitleAccent: "Verdaderamente Global",
      networkSubtitle: "Acceda a talento IT calificado de más de 94 países, con experiencia en todos los principales stacks tecnológicos.",
      networkStats: [
        { label: "Ingenieros", value: "3,500+" },
        { label: "Empresas", value: "35+" },
        { label: "Países", value: "94+" },
        { label: "Disponibilidad", value: "99.9%" }
      ],
      networkLive: "Ingenieros en línea",
      networkProjects: "Proyectos activos",
      ctaTitle: "¿Listo para marcar la diferencia?",
      ctaSubtitle: "Únase hoy a miles de ingenieros y empresas exitosas en Desknet.",
      ctaEarning: "Empezar a Ganar",
      ctaHiring: "Empezar a Contratar",
      ctaBadges: ["Sertificación SOC 2", "Sin Tarifas Ocultas", "Soporte 24/7"],
      verificationCards: {
        technical: "Habilidades Técnicas",
        verified: "Verificado",
        background: "Verificación de Antecedentes",
        passed: "Aprobado",
        identity: "Verificación de Identidad",
        confirmed: "Confirmado"
      }
    },
    portal: {
      menu: {
        dashboard: "Panel de Control",
        profile: "Mi Perfil",
        bankAccountDetails: "Detalles de Cuenta Bancaria",
        tickets: "Mis Tickets",
        findJobs: "Buscar Trabajos",
        messages: "Mensajes",
        settings: "Configuración",
        logout: "Cerrar Sesión"
      },
      adminMenu: {
        dashboard: "Panel de Control",
        manageUsers: "Gestionar Usuarios",
        tickets: "Tickets",
        completedJobs: "Trabajos Completados",
        billingInvoices: "Facturación y Facturas",
        quotations: "Presupuestos",
        opportunities: "Oportunidades",
        postJob: "Publicar un Trabajo",
        messages: "Mensajes",
        settings: "Configuración"
      },
      ticketStatuses: {
        completed: "Completado",
        resolved: "Resuelto",
        inProgress: "En Progreso",
        onSite: "Ingeniero en Sitio",
        assigned: "Ingeniero Asignado",
        quoteAccepted: "Presupuesto Aceptado",
        quoted: "Presupuestado",
        approved: "Aprobado",
        rejected: "Rechazado",
        open: "Abierto",
        waitingForConfirmation: "Esperando Confirmación",
        confirmCompletion: "Confirmar Finalización",
        rateEngineer: "¿Cómo calificaría al ingeniero?",
        ratingSuccess: "¡Gracias por sus comentarios!"
      },
      adminDashboard: {
        title: "Resumen Ejecutivo",
        subtitle: "Inteligencia operativa en tiempo real para Desknet Global",
        activeTickets: "Tickets Activos",
        totalRevenue: "Ingresos Totales",
        pendingInvoices: "Facturas Pendientes",
        activeOpportunities: "Oportunidades Activas",
        revenueOverview: "Análisis de Ingresos",
        revenueSubtitle: "Seguimiento de rendimiento mensual",
        ticketDistribution: "Estado de Tickets",
        recentActivity: "Actividad Reciente",
        recentTickets: "Solicitudes de Servicio Recientes",
        recentTicketsSubtitle: "Últimos tickets que requieren atención",
        viewAll: "Ver Todo",
        quickActions: "Acciones Rápidas",
        newPost: "Nueva Publicación",
        last30Days: "Últimos 30 Días"
      },
      dashboard: {
        title: "Panel del Ingeniero",
        welcomeBack: "Bienvenido de nuevo",
        assignedTickets: "Tickets Asignados",
        rating: "Calificación",
        activeTasks: "Tareas Activas",
        totalEarnings: "Ganancias Totales",
        recentTickets: "Tickets Recientes",
        noAssignedTickets: "No tiene tickets asignados en este momento.",
        noActiveTasks: "No hay tareas activas.",
        status: "Estado",
        optimal: "Óptimo",
        viewAll: "Ver Todo"
      },
      reminders: {
        title: "Recordatorios de Tareas",
        add: "Agregar Tarea",
        placeholder: "Ingrese la descripción de la tarea...",
        noTasks: "No hay recordatorios de tareas activos",
        completed: "Completado",
        priority: "Prioridad",
        dueDate: "Fecha de Vencimiento",
        priorities: {
          high: "Alta",
          medium: "Media",
          low: "Baja"
        },
        pending: "Pendiente"
      },
      clientPortal: {
        welcome: "Portal del Cliente",
        guest: "Invitado",
        subtitle: "Seleccione una sección a continuación para comenzar",
        nav: {
          home: "Inicio",
          logTicket: "Registrar Ticket",
          myTickets: "Mis Tickets",
          services: "Servicios y Cobertura",
          billing: "Facturación",
          userManagement: "Gestionar Usuarios",
          companyProfile: "Perfil de Empresa",
          help: "Ayuda y Soporte",
          quotations: "Presupuestos",
          messages: "Mensajes",
          logout: "Cerrar Sesión",
          opportunities: "Oportunidades",
          settings: "Configuración"
        },
        quotations: {
          title: "Presupuestos de Servicio",
          subtitle: "Gestione y realice un seguimiento de las estimaciones de costos del proyecto",
          searchPlaceholder: "Buscar proyectos...",
          requestButton: "Solicitar Presupuesto",
          loading: "Cargando presupuestos...",
          estimatedAmount: "Cantidad Estimada",
          status: {
            draft: "Borrador",
            sent: "Enviado",
            approved: "Aprobado",
            rejected: "Rechazado"
          },
          sendToClient: "Enviar al Cliente",
          approve: "Aprobar",
          reject: "Rechazar",
          approveQuote: "Aprobar Presupuesto",
          noQuotations: "No se encontraron presupuestos",
          noQuotationsDesc: "Intente ajustar su búsqueda o solicite un nuevo presupuesto",
          recent: "Reciente",
          unknownClient: "Cliente Desconocido",
          giveQuote: "Dar Presupuesto",
          quoteAmount: "Monto del Presupuesto",
          firstTwoHours: "Primeras 2 Horas",
          additionalHours: "Horas Adic.",
          travelCost: "Costo de Viaje",
          quoteDescription: "Descripción del Presupuesto",
          submitQuote: "Enviar Presupuesto",
          modal: {
            title: "Solicitar Presupuesto",
            subtitle: "Cuéntenos sobre su proyecto y le proporcionaremos una estimación de costos.",
            projectName: "Nombre del Proyecto",
            projectNamePlaceholder: "ej. Configuración de Red de Oficina",
            description: "Descripción",
            descriptionPlaceholder: "Describa el alcance del trabajo...",
            estimatedBudget: "Presupuesto Estimado (Opcional)",
            estimatedBudgetPlaceholder: "ej. 5,000",
            submit: "Enviar Solicitud"
          },
          notifications: {
            requestSentTitle: "Solicitud Enviada",
            requestSentMessage: "¡Su solicitud de presupuesto se ha enviado con éxito!",
            requestFailedTitle: "Solicitud Fallida",
            requestFailedMessage: "Error al enviar la solicitud de presupuesto.",
            statusUpdatedTitle: "Estado Actualizado",
            statusUpdatedMessage: "Estado del presupuesto actualizado a {status}.",
            updateFailedTitle: "Actualización Fallida",
            updateFailedMessage: "Error al actualizar el estado del presupuesto."
          }
        },
        stats: {
          activeTickets: "Tickets Activos",
          activeTicketsDesc: "Solicitudes abiertas actualmente",
          teamMembers: "Miembros del Equipo",
          teamMembersDesc: "Cuentas gestionadas"
        },
        viewAll: "Ver Todo",
        liveActivity: "Actividad en Vivo",
        noTickets: "No se encontraron tickets",
        cards: {
          quickActions: { name: "Acciones Rápidas", desc: "Acceda a funciones de uso frecuente y atajos para tareas comunes" },
          logTicket: { name: "Registrar Nuevo Ticket", desc: "Cree y envíe un nuevo ticket de soporte o solicitud de servicio" },
          activeTickets: { name: "Tickets Activos", desc: "Vea un resumen de sus tickets actualmente activos y abiertos" },
          awaitingAction: { name: "Esperando Acción", desc: "Tickets que requieren su atención o aprobación" },
          updates: { name: "Actualizaciones y Notificaciones", desc: "Manténgase informado sobre toda la actividad y actualizaciones de la cuenta" },
          startOpportunity: { name: "Iniciar Nueva Oportunidad", desc: "Inicie un nuevo proyecto o solicitud de recursos" },
          coordinator: { name: "Coordinador Desknet Asignado", desc: "Información de contacto y detalles de su coordinador Desknet dedicado" },
          accountStatus: { name: "Estado de la Cuenta", desc: "Resumen del estado de su cuenta, facturación y detalles del servicio" }
        },
        common: {
          back: "Atrás",
          return: "Volver a",
          updating: "Actualizando Contenido",
          updatingDesc: "Esta sección se está actualizando actualmente con los últimos datos y funciones para su cuenta. Por favor, vuelva pronto o contacte con soporte si necesita asistencia inmediata.",
          edit: "Editar",
          submit: "Enviar",
          confirm: "Confirmar",
          cancel: "Cancelar",
          loading: "Cargando...",
          noData: "No se encontraron datos",
          viewAll: "Ver Todo",
          online: "En línea",
          typeMessage: "Escriba su mensaje...",
          noMessages: "Aún no hay mensajes. ¡Inicie una conversación con soporte!"
        },
        logTicket: {
          title: "Registrar un Nuevo Ticket",
          serviceType: "Tipo de Servicio",
          estimatedDuration: "Duración Estimada",
          priority: "Prioridad",
          subject: "Asunto",
          description: "Descripción Detallada",
          country: "País",
          city: "Ciudad",
          location: "Ubicación Completa",
          contactEmail: "Correo de Contacto",
          contactPhone: "Número de Teléfono de Contacto",
          specialInstructions: "Instrucciones Especiales",
          ticketNumber: "Número de Ticket",
          dateTime: "Fecha/Hora Preferida",
          review: "Revisar Ticket",
          edit: "Editar Ticket",
          confirm: "Confirmar y Enviar",
          submitting: "Enviando...",
          steps: {
            service: "Servicio",
            location: "Ubicación",
            contact: "Contacto",
            details: "Detalles",
            review: "Revisión"
          },
          placeholders: {
            estimatedDuration: "ej. 4 horas",
            country: "Seleccionar país",
            city: "Seleccionar ciudad",
            location: "Dirección completa del sitio",
            contactEmail: "ej. contacto@empresa.com",
            contactPhone: "ej. +1 (555) 000-0000",
            ticketNumber: "Su referencia interna",
            subject: "Resumen breve del problema",
            description: "Por favor, proporcione tantos detalles como sea posible...",
            specialInstructions: "Acceso al sitio, reglas de seguridad, etc."
          },
          options: {
            serviceTypes: {
              onDemand: "Despacho Bajo Demanda",
              project: "Basado en Proyectos",
              maintenance: "Mantenimiento",
              hourly: "Por Hora",
              halfDay: "Medio Día",
              fullDay: "Día Completo"
            },
            priorities: {
              low: "Baja",
              medium: "Media",
              high: "Alta",
              critical: "Crítica (SLA)"
            }
          }
        },
        myTickets: {
          title: "Mis Tickets de Servicio",
          filters: {
            search: "Buscar tickets...",
            status: "Filtrar por Estado",
            priority: "Filtrar por Prioridad",
            all: "Todo"
          },
          status: {
            open: "Abierto",
            inProgress: "En Progreso",
            resolved: "Resuelto",
            completed: "Completado",
            waitingForConfirmation: "Esperando Confirmación",
            onSite: "En el Sitio",
            assigned: "Asignado",
            quoteAccepted: "Presupuesto Aceptado",
            confirmCompletion: "Confirmar Finalización",
            rateEngineer: "Calificar Ingeniero",
            ratingSuccess: "¡Gracias por su calificación!"
          },
          table: {
            id: "ID",
            subject: "Asunto",
            type: "Tipo",
            priority: "Prioridad",
            status: "Estado",
            engineer: "Ingeniero",
            date: "Fecha",
            actions: "Acciones",
            seeMore: "Ver Más"
          }
        },
        services: {
          title: "Nuestros Servicios",
          itManagement: {
            title: "Gestión de TI",
            desc: "Soporte y gestión integral de infraestructura de TI.",
            price: "Desde $49/hr"
          },
          infrastructure: {
            title: "Infraestructura",
            desc: "Instalación y mantenimiento de redes y servidores.",
            price: "Desde $199/sitio"
          },
          support: {
            title: "Soporte Técnico",
            desc: "Asistencia técnica 24/7 remota y en sitio.",
            price: "Desde $29/ticket"
          },
          maintenance: {
            title: "Mantenimiento",
            desc: "Mantenimiento preventivo de hardware y software.",
            price: "Planes Mensuales"
          },
          asset: {
            title: "Gestión de Activos",
            desc: "Seguimiento y optimización de activos tecnológicos.",
            price: "Desde $10/activo"
          }
        },
        addUser: {
          title: "Añadir Nuevo Usuario",
          username: "Nombre de Usuario",
          usernamePlaceholder: "ej. jsmith",
          email: "Correo Electrónico",
          emailPlaceholder: "ej. jane@empresa.com",
          role: "Rol",
          roles: {
            admin: "Administrador",
            manager: "Gerente",
            viewer: "Observador"
          },
          submit: "Crear Usuario"
        },
        userManagement: {
          title: "Gestión de Usuarios",
          addUser: "Añadir Usuario",
          noUsers: "No se encontraron otros usuarios."
        },
        companyProfile: {
          generalInfo: "Información General",
          industry: "Industria",
          employees: "Empleados",
          website: "Sitio Web",
          contactDetails: "Detalles de Contacto",
          primaryAddress: "Dirección Principal",
          country: "País",
          city: "Ciudad",
          location: "Ubicación",
          memberSince: "Miembro desde"
        },
        help: {
          title: "Centro de Ayuda",
          supportDesc: "Estamos aquí para ayudarle con cualquier problema técnico.",
          howItWorks: "Cómo Funciona",
          howItWorksItems: [
            { step: "01", title: "Registrar Ticket", desc: "Envíe su solicitud de servicio a través de nuestro portal." },
            { step: "02", title: "Asignación", desc: "Asignamos al ingeniero mejor calificado para su zona." },
            { step: "03", title: "Resolución", desc: "El ingeniero completa el trabajo en sitio o remotamente." },
            { step: "04", title: "Cierre", desc: "Usted confirma la satisfacción y cerramos el ticket." }
          ],
          faqs: "Preguntas Frecuentes",
          faqItems: [
            { q: "¿Cuál es el tiempo de respuesta?", a: "Para tickets críticos, respondemos en menos de 4 horas." },
            { q: "¿Cómo se factura el servicio?", a: "Facturamos mensualmente basándonos en el trabajo aprobado." },
            { q: "¿Puedo solicitar un ingeniero específico?", a: "Sí, puede solicitar ingenieros con los que haya trabajado antes." },
            { q: "¿Qué cobertura geográfica tienen?", a: "Tenemos presencia en más de 50 países globalmente." }
          ],
          supportCenter: "Servicio de Atención al Cliente",
          startChat: "Iniciar Chat",
          accountManager: "Gerente de Cuenta",
          managerName: "David Wilson",
          managerRole: "Gerente de Éxito del Cliente Senior"
        }
      },
      billing: {
        title: "Facturación y Facturas",
        balance: "Saldo Actual",
        pending: "Aviso Pendiente",
        nextBilling: "Próxima Fecha de Facturación",
        recentInvoices: "Facturas Recientes"
      },
      subItems: {
        myTickets: {
          list: "Lista de Tickets",
          filters: "Filtros",
          timeline: "Cronología de Estado del Ticket",
          quotation: "Presupuesto y Visibilidad de Costos",
          engineer: "Detalles de Asignación de Ingeniero",
          comments: "Comentarios y Actualizaciones del Ticket",
          completion: "Acciones de Finalización y Comentarios"
        },
        services: {
          catalog: "Catálogo de Servicios",
          models: "Modelos de Compromiso",
          coverage: "Cobertura por País",
          rates: "Directrices de Tarifas Estándar",
          notes: "Notas Comerciales"
        },
        billing: {
          advice: "Aviso de Facturación Mensual",
          approval: "Aprobación de Aviso de Facturación",
          invoices: "Facturas",
          history: "Historial de Facturación"
        },
        userManagement: {
          addRemove: "Añadir/Eliminar Usuarios",
          access: "Control de Acceso"
        },
        opportunities: {
          dispatch: "Despacho Bajo Demanda",
          project: "Basado en Proyectos",
          contract: "Basado en Contratos",
          fte: "Equivalente a Tiempo Completo",
          msp: "Servicios Gestionados",
          tracking: "Seguimiento de Oportunidades"
        },
        companyProfile: {
          details: "Detalles de la Empresa",
          contact: "Detalles de Contacto",
          location: "Ubicación",
          billing: "Información de Facturación",
          operating: "Países de Operación",
          industry: "Industria"
        },
        help: {
          howItWorks: "Cómo Funciona",
          faqs: "Preguntas Frecuentes",
          contact: "Detalles de Contacto de Soporte",
          country: "Soporte por País",
          city: "Soporte por Ciudad",
          guidelines: "Directrices del Portal",
          mapTimeZones: "Mapa y Husos Horarios",
          dispatcherTools: "Herramientas de Despachador",
          trucks: "Camiones"
        }
      },
      services: {
        title: "Servicios y Cobertura",
        itManagement: { title: "Gestión y Despliegue de IT", price: "Presupuesto Personalizado", desc: "Gestionamos sus sistemas IT de principio a fin — incluyendo configuración, actualizaciones y traslado de su infraestructura o software — para mantener su negocio funcionando sin interrupciones." },
        infrastructure: { title: "Construcción y Configuración de Infraestructura", price: "Presupuesto Personalizado", desc: "FIXORE IT Global diseña, construye y mejora los sistemas IT para que coincidan con sus objetivos, asegurando alto rendimiento, crecimiento fácil y cumplimiento total con todos los estándares." },
        support: { title: "Soporte a Usuarios Finales y Redes", price: "Presupuesto Personalizado", desc: "Se proporciona soporte IT multinivel a través de servicios en sitio, remotos y de red, asegurando una respuesta rápida y una operación confiable para cada negocio." },
        maintenance: { title: "Mantenimiento y Servicios IMAC", price: "Presupuesto Personalizado", desc: "Servicios de reparación y IMAC completo (Instalación, Movimiento, Adición, Cambio) que mantienen el trabajo diario de IT funcionando sin problemas y reducen el tiempo de inactividad al mínimo." },
        asset: { title: "Ciclo de Vida de Activos y Reciclaje", price: "Presupuesto Personalizado", desc: "Gestión segura y responsable de activos de IT que cubre la retirada, reutilización, eliminación y reventa — siguiendo estrictos estándares de seguridad de datos y medioambientales." },
        coverage: {
          title: "Cobertura Global",
          desc: "Brindamos servicios en más de 94 países con una red de más de 20,000 ingenieros certificados.",
          cta: "Ver Mapa de Cobertura"
        }
      },
      userManagement: {
        title: "Gestionar Usuarios",
        addUser: "Añadir Usuario",
        noUsers: "No se encontraron sub-usuarios. ¡Añada a su primer miembro del equipo!"
      },
      companyProfile: {
        title: "Perfil de Empresa",
        memberSince: "Miembro desde",
        generalInfo: "Información General",
        industry: "Industria",
        employees: "Empleados",
        website: "Sitio Web",
        contactDetails: "Detalles de Contacto",
        primaryAddress: "Dirección Principal",
        country: "País",
        city: "Ciudad",
        location: "Ubicación Completa",
        description: "Descripción de la Empresa",
        taxId: "RFC / Número de IVA",
        yearFounded: "Año de Fundación",
        linkedin: "Perfil de LinkedIn",
        primaryContact: "Persona de Contacto Principal"
      },
      help: {
        title: "Ayuda y Soporte",
        faqs: "Preguntas Frecuentes",
        faqItems: [
          { q: '¿Cuál es el SLA para tickets críticos?', a: 'Los tickets críticos tienen una garantía de tiempo de respuesta en sitio de 4 horas.' },
          { q: '¿Cómo se evalúa a los ingenieros?', a: 'Todos los ingenieros pasan por evaluaciones técnicas y verificaciones de antecedentes.' },
          { q: '¿Puedo cancelar un despacho programado?', a: 'Sí, pero las cancelaciones dentro de las 24 horas pueden incurrir en una tarifa.' }
        ],
        howItWorksItems: [
          { step: '01', title: 'Registrar Ticket', desc: 'Envíe su solicitud a través del portal.' },
          { step: '02', title: 'Asignación', desc: 'Emparejamos a un ingeniero verificado.' },
          { step: '03', title: 'Ejecución', desc: 'El ingeniero realiza el trabajo en sitio.' },
          { step: '04', title: 'Finalización', desc: 'Revise y apruebe el servicio.' }
        ],
        immediateHelp: "¿Necesita ayuda inmediata?",
        supportCenter: "Centro de Soporte Global",
        accountManager: "Gerente de Cuenta",
        managerName: "Alex Thompson",
        managerRole: "Gerente de Éxito Dedicado",
        supportDesc: "Nuestro equipo de soporte está disponible 24/7 para asistirle con cualquier problema técnico.",
        liveChat: "Chat en Vivo",
        waitTime: "Tiempo de espera promedio: 2 min",
        startChat: "Iniciar Chat"
      },
      messages: {
        title: "Mensajes",
        conversations: "Conversaciones",
        activeChat: "Chat de Soporte Activo"
      },
      addUser: {
        title: "Añadir Nuevo Usuario",
        username: "Nombre de usuario",
        usernamePlaceholder: "Introduzca el nombre de usuario",
        email: "Correo electrónico",
        emailPlaceholder: "usuario@empresa.com",
        role: "Rol",
        roles: {
          admin: "Administrador",
          manager: "Gerente",
          viewer: "Espectador"
        },
        submit: "Crear Usuario"
      }
    },
    settings: {
      title: "Configuración",
      profile: "Perfil",
      security: "Seguridad",
      notifications: "Notificaciones",
      preferences: "Preferencias",
      profileInfo: "Información del Perfil",
      profileDesc: "Actualice sus detalles personales y cómo le ven otros en la plataforma.",
      fullName: "Nombre Completo",
      email: "Correo Electrónico",
      phone: "Número de Teléfono",
      saveChanges: "Guardar Cambios",
      securitySettings: "Configuración de Seguridad",
      securityDesc: "Gestione su contraseña y preferencias de seguridad de la cuenta.",
      passwordReq: "Requisitos de Contraseña",
      passwordReqDesc: "Para mantener su cuenta segura, las contraseñas deben tener al menos 8 caracteres e incluir una mezcla de letras, números y símbolos.",
      newPassword: "Nueva Contraseña",
      confirmPassword: "Confirmar Nueva Contraseña",
      updatePassword: "Actualizar Contraseña",
      notifPrefs: "Preferencias de Notificación",
      notifDesc: "Controle cómo y cuándo recibe actualizaciones de la plataforma Desknet.",
      emailNotif: "Notificaciones por Correo",
      emailNotifDesc: "Reciba actualizaciones sobre tickets, trabajos y facturas por correo electrónico.",
      pushNotif: "Notificaciones Push",
      pushNotifDesc: "Reciba alertas en tiempo real en su navegador o dispositivo móvil.",
      saveNotif: "Guardar Configuración de Notificaciones",
      platformPrefs: "Preferencias de la Plataforma",
      platformDesc: "Personalice su interfaz y configuración de localización.",
      language: "Idioma",
      appearance: "Apariencia",
      light: "Claro",
      dark: "Oscuro",
      timezone: "Huso Horario",
      savePrefs: "Guardar Preferencias",
      dangerZone: "Zona de Peligro",
      deleteAccount: "Eliminar Cuenta",
      deleteDesc: "Elimine permanentemente su cuenta y todos los datos asociados. Esta acción no se puede deshacer.",
      deleteConfirmTitle: "¿Está absolutamente seguro?",
      deleteConfirmDesc: "Esta acción es permanente y no se puede deshacer. Todos sus datos, tickets y mensajes se perderán para siempre.",
      deleteConfirmButton: "Sí, Eliminar mi Cuenta",
      cancel: "Cancelar",
      successProfile: "¡Perfil actualizado con éxito!",
      errorProfile: "Error al actualizar el perfil. Inténtelo de nuevo.",
      successPassword: "¡Contraseña actualizada con éxito!",
      errorPassword: "Error al actualizar la contraseña.",
      successNotif: "¡Preferencias de notificación guardadas!",
      errorNotif: "Error al guardar las notificaciones.",
      successPrefs: "¡Preferencias de la plataforma actualizadas!",
      errorPrefs: "Error al actualizar las preferencias.",
      errorDelete: "Error al eliminar la cuenta."
    },
    messaging: {
      translate: "Traducir mensaje",
      translated: "Traducido",
      showOriginal: "Mostrar original"
    },
    aiChat: {
      title: "Asistente GEN-AI",
      placeholder: "Pregunte cualquier cosa sobre nuestros servicios...",
      welcome: "Bienvenido al futuro de la ingeniería. Soy GEN-AI, su asistente de inteligencia avanzada. ¿Cómo puedo optimizar su experiencia hoy?",
      error: "Lo siento, encontré un error. Por favor, inténtelo de nuevo.",
      clear: "Limpiar chat",
      close: "Cerrar barra lateral"
    },
    news: {
      tag: "Últimas Actualizaciones",
      title: "Noticias IT y",
      titleAccent: "Perspectivas",
      subtitle: "Manténgase al día con las últimas tendencias, avances y perspectivas del mundo de la tecnología y el talento IT global.",
      readMore: "Leer Más",
      backToNews: "Volver a Noticias",
      categories: {
        all: "Todo",
        ai: "IA y ML",
        remote: "Trabajo Remoto",
        security: "Seguridad",
        cloud: "Cloud Computing"
      },
      items: [
        {
          id: 1,
          title: "Avance en IA: Agentes de Código Autónomos",
          excerpt: "Nuevos modelos de IA son ahora capaces de manejar tareas complejas de arquitectura de software, reduciendo el tiempo de desarrollo en un 40%.",
          date: "5 de abril de 2026",
          category: "IA y ML",
          image: "https://picsum.photos/seed/ai-coding/800/600",
          content: "El panorama del desarrollo de software está experimentando un cambio sísmico con la introducción de agentes de código autónomos. Estos modelos avanzados de IA no solo sugieren fragmentos de código; pueden entender arquitecturas de proyectos completas, refactorizar sistemas heredados e incluso depurar condiciones de carrera complejas que los desarrolladores humanos podrían pasar por alto. Los expertos de la industria predicen que para 2027, más del 60% de las tareas de codificación rutinarias serán manejadas por estos asistentes de IA, permitiendo a los ingenieros humanos centrarse en el diseño de alto nivel y la resolución de problemas estratégicos."
        },
        {
          id: 2,
          title: "El Futuro del Trabajo Remoto Global en 2026",
          excerpt: "El trabajo remoto ha evolucionado a un enfoque 'Global First', donde la ubicación del talento es secundaria frente a las habilidades y el encaje cultural.",
          date: "2 de abril de 2026",
          category: "Trabajo Remoto",
          image: "https://picsum.photos/seed/remote-work/800/600",
          content: "A medida que avanzamos en 2026, el concepto de 'trabajo remoto' ha madurado en una sofisticada estrategia 'Global First'. Las empresas ya no solo contratan de forma remota para ahorrar costos; lo hacen para acceder al mejor talento absoluto sin importar las fronteras. Los últimos datos de Desknet muestran un aumento del 45% en los equipos de ingeniería transcontinentales. La clave del éxito en este entorno es la comunicación asíncrona y una infraestructura digital robusta que cierre la brecha entre los husos horarios."
        },
        {
          id: 3,
          title: "La Computación Cuántica llega a la Nube",
          excerpt: "Los principales proveedores de nube ofrecen ahora computación cuántica como servicio, abriendo nuevas puertas para la criptografía y la optimización.",
          date: "28 de marzo de 2026",
          category: "Cloud Computing",
          image: "https://picsum.photos/seed/quantum/800/600",
          content: "La computación cuántica ya no está confinada a los laboratorios de investigación. Este mes, los principales proveedores de nube anunciaron la disponibilidad general de computación cuántica como servicio (QaaS). Esto permite a las empresas ejecutar algoritmos de optimización complejos y simular estructuras moleculares a velocidades que antes se consideraban imposibles. Si bien todavía estamos en las primeras etapas de la 'Era Cuántica', las implicaciones para la criptografía, el modelado financiero y el descubrimiento de fármacos son profundas."
        },
        {
          id: 4,
          title: "Ciberseguridad: El Mandato del Zero-Trust",
          excerpt: "Con el aumento de ataques de phishing sofisticados, la arquitectura Zero-Trust se ha convertido en un requisito para todas las empresas.",
          date: "25 de marzo de 2026",
          category: "Seguridad",
          image: "https://picsum.photos/seed/security/800/600",
          content: "En una era donde la seguridad basada en el perímetro ya no es suficiente, la arquitectura Zero-Trust ha surgido como el estándar de oro. El principio de 'nunca confiar, siempre verificar' se aplica ahora en cada capa del stack empresarial. Desde llaves de hardware biométricas hasta detección de anomalías impulsada por IA, las empresas están invirtiendo fuertemente para proteger sus datos en un entorno digital cada vez más hostil. Desknet asegura que todos sus ingenieros verificados están capacitados en los últimos protocolos de seguridad para mantener este estándar."
        }
      ]
    }
  },
  de: {
    nav: {
      home: "Startseite",
      signUp: "Registrieren",
      platform: "Plattform",
      solutions: "Lösungen",
      pricing: "Preise",
      resources: "Ressourcen",
      login: "Anmelden",
      contact: "Kontakt",
      news: "Neuigkeiten",
      getStarted: "Loslegen"
    },
    hero: {
      title: "Finden Sie das beste",
      titleAccent: "IT-Talent weltweit",
      subtitle: "Vernetzen Sie sich mit verifizierten Ingenieuren aus 94+ Ländern. Bauen Sie Ihr Traumteam in Tagen auf, nicht Monaten.",
      ctaPrimary: "Einstellung starten",
      ctaSecondary: "Demo ansehen"
    },
    trusted: "Vertraut von Branchenführern",
    stats: {
      tag: "In Zahlen",
      title: "Powering",
      titleAccent: "Unternehmensebene",
      subtitle: "Schließen Sie sich den weltweit am schnellsten wachsenden Unternehmen an, die auf Desknet vertrauen, um ihren IT-Talentbedarf zu decken",
      verified: "Verifizierte Ingenieure",
      verifiedSub: "Vorgeprüfte Ingenieure, bereit zur Arbeit",
      partners: "Partnerunternehmen",
      partnersSub: "Vertrauenswürdige Partnerunternehmen",
      matchTime: "durchsch. Match-Zeit",
      matchTimeSub: "KI-gestütztes sofortiges Matching",
      satisfaction: "Kundenzufriedenheit",
      satisfactionSub: "Kundenzufriedenheits-Score"
    },
    metrics: {
      matchTime: "Zeit bis zum ersten Match",
      industryAvg: "vs. Branchendurchsch.",
      faster: "6x schneller",
      tag: "Echte Ergebnisse",
      title: "Metriken",
      titleAccent: "die zählen",
      subtitle: "Unsere Kunden sehen vom ersten Tag an messbare Verbesserungen bei Einstellungsgeschwindigkeit, Kosteneffizienz und Talentqualität.",
      reduction: "Reduzierung der Einstellungskosten",
      productivity: "Schnellere Zeit bis zur Produktivität",
      renewal: "Durchschnittliche Vertragsverlängerungsrate"
    },
    capabilities: {
      tag: "Plattform-Funktionen",
      title: "Gebaut für",
      titleAccent: "Unternehmensebene",
      subtitle: "Eine umfassende Plattform, die für die anspruchsvollsten Organisationen der Welt entwickelt wurde.",
      ai: "KI-gestütztes Matching",
      aiDesc: "Unser proprietärer Algorithmus gleicht Ihre Anforderungen in weniger als 48 Stunden mit vorgeprüften Talenten ab.",
      security: "Unternehmenssicherheit",
      securityDesc: "SOC 2 Typ II zertifiziert. Bankenübliche Verschlüsselung. Volle Compliance mit DSGVO, HIPAA und mehr.",
      network: "Globales Talentnetzwerk",
      networkDesc: "Greifen Sie auf verifizierte Ingenieure in über 94 Ländern zu, 24/7 Support über alle Zeitzonen hinweg.",
      modular: "Modulare Plattform",
      modularDesc: "Wählen Sie die Dienste, die Sie benötigen. Skalieren Sie sofort nach Bedarf auf oder ab."
    },
    cta: {
      title: "Bereit, Ihre",
      titleAccent: "IT-Einstellungen zu transformieren?",
      subtitle: "Schließen Sie sich 35+ Unternehmen an, die Desknet nutzen, um erstklassige Engineering-Teams aufzubauen. Legen Sie in Minuten los.",
      primary: "Kostenlose Testversion starten",
      secondary: "Mit dem Vertrieb sprechen"
    },
    footer: {
      desc: "Globale Plattform, die innovative Unternehmen mit verifizierten IT-Talenten aus 94+ Ländern verbindet.",
      product: "Produkt",
      company: "Unternehmen",
      legal: "Rechtliches",
      rights: "Alle Rechte vorbehalten",
      links: {
        features: "Funktionen",
        postJob: "Job posten",
        findEngineers: "Ingenieure finden",
        getStarted: "Loslegen",
        security: "Sicherheit",
        aboutUs: "Über uns",
        careers: "Karriere",
        contact: "Kontakt"
      },
      tagline: "Aufbau des weltweit besten IT-Talentnetzwerks"
    },
    contact: {
      tag: "Kontaktieren Sie uns",
      title: "Lassen Sie uns die",
      titleAccent: "Zukunft",
      titleSuffix: "gemeinsam gestalten",
      subtitle: "Haben Sie Fragen zu unserer Plattform oder benötigen Sie eine maßgeschneiderte Lösung? Unser Team ist bereit, Ihnen bei der weltweiten Skalierung Ihrer technischen Abläufe zu helfen.",
      form: {
        name: "Vollständiger Name",
        email: "E-Mail-Adresse",
        subject: "Betreff",
        message: "Nachricht",
        submit: "Nachricht senden",
        sending: "Wird gesendet...",
        success: "Nachricht gesendet!",
        successDesc: "Vielen Dank für Ihre Kontaktaufnahme. Unser Team wird Ihre Nachricht prüfen und sich innerhalb von 24 Stunden bei Ihnen melden.",
        sendAnother: "Weitere Nachricht senden"
      },
      info: {
        phone: { title: "Rufen Sie uns an", details: "+1 (888) DESKNET", sub: "Mo-Fr von 8 bis 18 Uhr" },
        email: { title: "E-Mail an uns", details: "hello@desknet.io", sub: "Online-Support 24/7" },
        address: { title: "Besuchen Sie uns", details: "100 Tech Plaza, Suite 500", sub: "San Francisco, CA 94105" }
      }
    },
    about: {
      tag: "Über uns",
      heroTitle: "Verbindung von professionellen Technikern mit großen Unternehmen",
      heroDesc: "Desknet ist die Infrastrukturschicht für globale technische Talente. Wir schlagen die Brücke zwischen den besten Ingenieuren und zukunftsorientierten Unternehmen.",
      missionTag: "Unsere Mission",
      missionTitle: "Transformieren, wie Unternehmen Talente finden und wie Ingenieure Möglichkeiten finden",
      missionDesc: "Desknet ist die Infrastrukturschicht für globale technische Talente. Wir schlagen die Brücke zwischen den besten Ingenieuren und zukunftsorientierten Unternehmen.",
      rigorousVetting: "Strenge Prüfung",
      valuesTag: "Kernwerte",
      valuesTitle: "Was uns antreibt",
      valuesSubtitle: "Unsere Kernprinzipien leiten jede Entscheidung und jede Funktion.",
      values: {
        transparency: {
          title: "Transparenz",
          desc: "Ehrliche Kommunikation und klare Bedingungen für alle Parteien. Keine versteckten Gebühren, keine Überraschungen – nur unkomplizierte Zusammenarbeit."
        },
        quality: {
          title: "Qualität zuerst",
          desc: "Wir arbeiten nur mit verifizierten Ingenieuren und seriösen Unternehmen zusammen, die sich der Exzellenz verpflichten."
        },
        compensation: {
          title: "Faire Vergütung",
          desc: "Ingenieure verdienen wettbewerbsfähige Preise. Wir stellen sicher, dass jede Gelegenheit technisches Fachwissen wertschätzt."
        },
        speed: {
          title: "Schnelligkeit & Effizienz",
          desc: "Zeit spielt in der Technik eine Rolle. Unser Prozess verbindet Talente in Tagen mit Möglichkeiten, nicht in Monaten."
        },
        community: {
          title: "Gemeinschaftsorientiert",
          desc: "Wir bauen nicht nur eine Plattform – wir schaffen eine Gemeinschaft von Technologen und Innovatoren."
        },
        innovation: {
          title: "Kontinuierliche Innovation",
          desc: "Technologie entwickelt sich weiter, und wir entwickeln uns mit ihr. Wir verbessern die Plattform kontinuierlich."
        }
      },
      howItWorksTitle: "So funktioniert Desknet",
      howItWorksSubtitle: "Ein rationalisierter Prozess, der sowohl Ingenieuren als auch Unternehmen zugute kommt.",
      forEngineers: "Für Ingenieure",
      forCompanies: "Für Unternehmen",
      steps: {
        engineers: [
          { title: "Profil erstellen", desc: "Präsentieren Sie Ihre Fähigkeiten, Erfahrung und Ihren erwarteten Preis in Minuten." },
          { title: "Verifiziert werden", desc: "Unser Team verifiziert Ihr Profil, um Qualitätsübereinstimmungen sicherzustellen." },
          { title: "Mit Unternehmen vernetzen", desc: "Erhalten Sie Möglichkeiten, die Ihren Fähigkeiten und Vorlieben entsprechen." }
        ],
        companies: [
          { title: "Anforderungen posten", desc: "Definieren Sie die Fähigkeiten, Erfahrung und Projektdetails, die Sie benötigen." },
          { title: "Passende Ingenieure prüfen", desc: "Prüfen Sie verifizierte Ingenieure, die perfekt zu Ihren Kriterien passen." },
          { title: "Mit dem Aufbau beginnen", desc: "Verbinden Sie sich direkt und beginnen Sie die Zusammenarbeit mit Ihrem neuen Teammitglied." }
        ]
      },
      ctaTitle: "Bereit, dem Netzwerk beizutreten?",
      ctaSubtitle: "Starten Sie noch heute Ihre Reise und vernetzen Sie sich mit den besten Tech-Profis und Unternehmen.",
      getStarted: "Loslegen",
      learnMore: "Mehr erfahren"
    },
    testimonials: {
      tag: "Referenzen",
      title: "Vertraut von",
      titleAccent: "den Besten",
      subtitle: "Hören Sie von den Engineering-Leitern und Entwicklern, die die Zukunft auf Desknet aufbauen.",
      items: [
        {
          quote: "Desknet hat unseren Einstellungsprozess komplett transformiert. Wir haben in 48 Stunden einen Senior Architect gefunden, der für unsere Infrastruktur bahnbrechend war.",
          author: "James Wilson",
          role: "CTO bei TechFlow",
          avatar: "https://picsum.photos/seed/james/100/100"
        },
        {
          quote: "Als Ingenieur gibt mir Desknet die Freiheit, an Weltklasse-Projekten mit fairer Vergütung und voller Transparenz zu arbeiten. Es ist die Plattform, auf die ich gewartet habe.",
          author: "Elena Rodriguez",
          role: "Senior Full Stack Engineer",
          avatar: "https://picsum.photos/seed/elena/100/100"
        },
        {
          quote: "Die Qualität der Talente auf Desknet ist unerreicht. Ihr Prüfungsprozess ist streng und stellt sicher, dass wir nur das Top-1% der globalen Talente interviewen.",
          author: "Marcus Chen",
          role: "VP Engineering bei CloudScale",
          avatar: "https://picsum.photos/seed/marcus/100/100"
        }
      ]
    },
    login: {
      title: "Willkommen zurück",
      subtitle: "Wählen Sie Ihren Kontotyp, um fortzufahren",
      engineer: "Ingenieur",
      engineerDesc: "Finden Sie Ihre nächste große Chance",
      client: "Kunde",
      clientDesc: "Stellen Sie erstklassige Engineering-Talente ein",
      admin: "Administrator",
      adminDesc: "Verwalten Sie die Desknet-Plattform",
      email: "E-Mail-Adresse",
      password: "Passwort",
      signIn: "Anmelden",
      signInAsAdmin: "Als Admin anmelden",
      signInAsEngineer: "Als Ingenieur anmelden",
      signInAsClient: "Als Kunde anmelden",
      forgotPassword: "Passwort vergessen?",
      noAccount: "Sie haben noch kein Konto?",
      signUp: "Registrieren",
      back: "Zurück zur Auswahl"
    },
    signup: {
      title: "Desknet beitreten",
      subtitle: "Wählen Sie Ihren Kontotyp, um loszulegen",
      engineer: "Ingenieur",
      engineerDesc: "Treten Sie unserem Netzwerk von Elite-Ingenieuren bei",
      client: "Kunde",
      clientDesc: "Stellen Sie verifizierte Engineering-Talente ein",
      fullName: "Vollständiger Name",
      email: "E-Mail-Adresse",
      password: "Passwort",
      companyName: "Unternehmensname",
      firstName: "Vorname",
      lastName: "Nachname",
      companyEmail: "Unternehmens-E-Mail",
      companySize: "Anzahl der Personen im Unternehmen",
      createAccount: "Konto erstellen",
      hasAccount: "Sie haben bereits ein Konto?",
      signIn: "Anmelden",
      back: "Zurück zur Auswahl",
      continue: "Weiter",
      complete: "Registrierung abschließen",
      steps: {
        account: "Konto",
        personal: "Persönlich",
        professional: "Beruflich",
        rates: "Preise",
        assets: "Assets"
      },
      fields: {
        dob: "Geburtsdatum",
        day: "Tag",
        month: "Monat",
        year: "Jahr",
        country: "Land",
        city: "Stadt",
        zipCode: "Postleitzahl (Optional)",
        specialization: "Haupt-IT-Spezialisierung",
        experience: "Jahre an Erfahrung",
        skills: "Fähigkeiten (kommagetrennt)",
        hourlyRate: "Stundensatz",
        halfDayRate: "Halbtagessatz",
        fullDayRate: "Ganztagessatz",
        languages: "Sprachen",
        contactInfo: "Kontaktinformationen",
        phoneNumber: "Telefonnummer",
        whatsappNumber: "WhatsApp-Nummer",
        linkedin: "LinkedIn Benutzername (Optional)",
        facebook: "Facebook Benutzername (Optional)",
        cvUpload: "Lebenslauf hochladen (PDF)",
        idUpload: "Ausweis hochladen (JPG/PNG/PDF)",
        profilePic: "Profilbild"
      },
      onboarding: {
        step1: { title: "Grundlegende Informationen", desc: "Beginnen wir mit Ihren grundlegenden Informationen und Ihrem Standort." },
        step2: { title: "Konto", desc: "Wählen Sie ein starkes Passwort für Ihre Sicherheit." },
        step3: { title: "Persönliche Details", desc: "Erzählen Sie uns ein wenig mehr über sich." },
        step4: { title: "Beruflich", desc: "Was ist Ihre primäre Expertise und Ihr Erfahrungsniveau?" },
        step5: { title: "Fähigkeiten", desc: "Listen Sie Ihre wichtigsten technischen Fähigkeiten und Werkzeuge auf." },
        step6: { title: "Preise", desc: "Legen Sie Ihre erwarteten Sätze für verschiedene Engagement-Typen fest." },
        step7: { title: "Sprachen", desc: "Welche Sprachen sprechen Sie und auf welchem Niveau?" },
        step8: { title: "Kontaktinfos", desc: "Wie können Unternehmen Sie direkt erreichen?" },
        step9: { title: "Lebenslauf & Ausweis-Upload", desc: "Laden Sie Ihren neuesten Lebenslauf und eine Kopie Ihres Ausweises hoch." },
        step10: { title: "Profilbild", desc: "Fügen Sie Ihrem Profil ein professionelles Foto hinzu." },
        proficiencyLevels: {
          a1: "A1 - Anfänger",
          a2: "A2 - Grundkenntnisse",
          b1: "B1 - Fortgeschrittene Sprachverwendung",
          b2: "B2 - Selbstständige Sprachverwendung",
          c1: "C1 - Fachkundige Sprachkenntnisse",
          c2: "C2 - Annähernd muttersprachliche Kenntnisse",
          native: "Muttersprache"
        },
        placeholders: {
          searchCountry: "Land suchen...",
          searchCity: "Stadt suchen...",
          zipCode: "Postleitzahl eingeben",
          selectCountryFirst: "Zuerst Land auswählen",
          selectSpecializations: "Spezialisierungen auswählen...",
          searchSkills: "Fähigkeiten suchen und hinzufügen...",
          usdPerHour: "USD pro Stunde",
          usdHalfDay: "USD für 4 Stunden",
          usdFullDay: "USD für 8 Stunden",
          selectLanguage: "Sprache auswählen",
          selectLevel: "Niveau",
          phoneNumber: "Telefonnummer",
          whatsappNumber: "WhatsApp-Nummer",
          linkedin: "z.B. maxmustermann",
          facebook: "z.B. maxmustermann",
          uploadCV: "Lebenslauf hochladen",
          uploadID: "Ausweis hochladen",
          cvFormat: "PDF bevorzugt, max. 5MB",
          idFormat: "JPG, PNG oder PDF, max. 5MB",
          confirmCV: "Lebenslauf bestätigen",
          confirmID: "Ausweis bestätigen",
          cvConfirmed: "Lebenslauf bestätigt",
          idConfirmed: "Ausweis bestätigt",
          yearsExperience: "Jahre Erfahrung",
          countryCode: "Code",
          profilePicTitle: "Profilbild",
          profilePicDesc: "Helfen Sie Unternehmen, Sie wiederzuerkennen. Quadratische Bilder funktionieren am besten.",
          choosePhoto: "Foto auswählen",
          confirmPhoto: "Foto bestätigen",
          photoConfirmed: "Foto bestätigt",
          change: "Ändern",
          cancel: "Abbrechen",
          back: "Zurück",
          completeReg: "Registrierung abschließen",
          continue: "Weiter"
        }
      }
    },
    legal: {
      terms: {
        title: "Nutzungsbedingungen",
        lastUpdated: "Zuletzt aktualisiert: Oktober 2023",
        content: `Willkommen bei Desknet. Durch die Nutzung unserer Plattform stimmen Sie den folgenden Bedingungen zu: ...`
      },
      privacy: {
        title: "Datenschutzrichtlinie",
        lastUpdated: "Zuletzt aktualisiert: Oktober 2023",
        content: `Ihre Privatsphäre ist uns wichtig. Diese Richtlinie erklärt, wie wir Ihre persönlichen Daten sammeln, verwenden und schützen: ...`
      },
      cookies: {
        title: "Cookie-Richtlinie",
        lastUpdated: "Zuletzt aktualisiert: Oktober 2023",
        content: `Diese Cookie-Richtlinie erklärt, wie Desknet Cookies und ähnliche Technologien verwendet...`
      },
      agreeText: "Ich stimme den",
      andText: "und",
      agreeSuffix: "zu"
    },
    why: {
      tag: "Warum Desknet",
      heroTitle: "Warum",
      heroTitleAccent: "Desknet?",
      heroSubtitle: "Alles, was Sie brauchen, um außergewöhnliche Engineering-Teams aufzubauen",
      stats: {
        engineers: "Verifizierte Ingenieure",
        countries: "Länder",
        success: "Erfolgsquote"
      },
      watchDemo: "Sehen Sie, wie es funktioniert",
      benefitsTag: "Vorteile",
      benefitsTitle: "Alles, was Sie brauchen, um",
      benefitsTitleAccent: "erfolgreich zu sein",
      benefitsSubtitle: "Umfassende Funktionen, entwickelt für Ingenieure und Unternehmen",
      benefits: [
        { title: "Geprüfter Talent-Pool", desc: "Jeder Ingenieur auf unserer Plattform wird sorgfältig geprüft und verifiziert." },
        { title: "Faire Vergütung", desc: "Ingenieure legen ihre eigenen Sätze bei voller Transparenz fest." },
        { title: "Sichere Zahlungen", desc: "Unser Treuhandsystem schützt beide Parteien." },
        { title: "24/7 Support", desc: "Unser engagiertes Support-Team ist immer verfügbar." },
        { title: "Schnelles Matching", desc: "Unser intelligenter Algorithmus verbindet Sie schnell." },
        { title: "Globales Netzwerk", desc: "Greifen Sie auf Talente aus der ganzen Welt zu." }
      ],
      verificationTag: "Verifizierungsprozess",
      verificationTitle: "Jeder Ingenieur,",
      verificationTitleAccent: "Gründlich verifiziert",
      verificationSubtitle: "Unser strenger Verifizierungsprozess stellt sicher, dass Sie nur mit erstklassigen Profis zusammenarbeiten. Hintergrundprüfungen, Fähigkeitsbewertungen und Echtzeit-Verifizierung.",
      verificationList: [
        "Technische Fähigkeitsbewertung",
        "Hintergrundüberprüfung",
        "Portfolio-Überprüfung"
      ],
      comparisonTag: "Vergleich",
      comparisonTitle: "Desknet vs.",
      comparisonTitleAccent: "den Rest",
      comparisonSubtitle: "Erfahren Sie, warum führende Unternehmen Desknet gegenüber traditionellen Plattformen wählen",
      comparison: {
        header: ["Funktion", "Desknet", "Andere"],
        rows: [
          ["Talent-Verifizierung", "Check", "Eingeschränkt"],
          ["Transparente Preise", "Check", "Versteckte Gebühren"],
          ["Treuhandschutz", "Check", "Variiert"],
          ["KI-gestütztes Matching", "Check", "Manuell"],
          ["Globale Reichweite", "94+ Länder", "Regional"],
          ["Support-Antwortzeit", "< 2 Stunden", "24-48 Stunden"]
        ]
      },
      networkTitle: "Wirklich",
      networkTitleAccent: "Globales Netzwerk",
      networkSubtitle: "Greifen Sie auf erstklassige IT-Talente aus 94+ Ländern mit Erfahrung in allen wichtigen Tech-Stacks zu.",
      networkStats: [
        { label: "Ingenieure", value: "3,500+" },
        { label: "Unternehmen", value: "35+" },
        { label: "Länder", value: "94+" },
        { label: "Uptime", value: "99.9%" }
      ],
      networkLive: "Live-Ingenieure",
      networkProjects: "Aktive Projekte",
      ctaTitle: "Bereit, etwas zu bewegen?",
      ctaSubtitle: "Schließen Sie sich heute Tausenden von erfolgreichen Ingenieuren und Unternehmen auf Desknet an.",
      ctaEarning: "Verdienen starten",
      ctaHiring: "Einstellung starten",
      ctaBadges: ["SOC 2 zertifiziert", "Keine versteckten Gebühren", "24/7 Support"],
      verificationCards: {
        technical: "Technische Fähigkeiten",
        verified: "Verifiziert",
        background: "Hintergrundprüfung",
        passed: "Bestanden",
        identity: "Identitätsprüfung",
        confirmed: "Bestätigt"
      }
    },
    portal: {
      menu: {
        dashboard: "Dashboard",
        profile: "Profil",
        bankAccountDetails: "Bankverbindung",
        tickets: "Tickets",
        findJobs: "Jobs finden",
        messages: "Nachrichten",
        settings: "Einstellungen",
        logout: "Abmelden"
      },
      adminMenu: {
        dashboard: "Dashboard",
        manageUsers: "Benutzer verwalten",
        tickets: "Tickets",
        completedJobs: "Abgeschlossene Arbeiten",
        billingInvoices: "Rechnungen",
        quotations: "Angebote",
        opportunities: "Gelegenheiten",
        postJob: "Job posten",
        messages: "Nachrichten",
        settings: "Einstellungen"
      },
      adminDashboard: {
        title: "Executive Overview",
        subtitle: "Echtzeit-Betriebsintelligenz für Desknet Global",
        activeTickets: "Aktive Tickets",
        totalRevenue: "Gesamtumsatz",
        pendingInvoices: "Ausstehende Rechnungen",
        activeOpportunities: "Aktive Gelegenheiten",
        revenueOverview: "Umsatzanalyse",
        revenueSubtitle: "Monatliche Leistungsverfolgung",
        ticketDistribution: "Ticket-Status",
        recentActivity: "Kürzliche Aktivität",
        recentTickets: "Kürzliche Serviceanfragen",
        viewAll: "Alle ansehen",
        quickActions: "Schnellaktionen",
        newPost: "Neuer Post",
        last30Days: "Letzte 30 Tage"
      },
      ticketStatuses: {
        pending: "Neu",
        approved: "Genehmigt",
        waitingApproval: "Wartet auf Genehmigung",
        rejected: "Abgelehnt",
        assignEngineer: "Ingenieur zuweisen",
        inProgress: "In Bearbeitung",
        waitingConfirmation: "Wartet auf Bestätigung",
        completed: "Abgeschlossen",
        resolved: "Gelöst",
        onSite: "Vor Ort",
        awaitingAction: "Aktion erforderlich"
      },
      dashboard: {
        title: "Ingenieur-Dashboard",
        welcomeBack: "Willkommen zurück",
        assignedTickets: "Zugewiesene Tickets",
        rating: "Bewertung",
        activeTasks: "Aktive Aufgaben",
        viewAll: "Alle ansehen",
        liveActivity: "Live-Aktivität",
        networkStatus: "Netzwerkstatus",
        recentTickets: "Kürzlich zugewiesene Tickets",
        noAssignedTickets: "Noch keine Tickets zugewiesen.",
        noActiveTasks: "Keine aktiven Aufgaben zugewiesen",
        status: "Status",
        optimal: "Optimal"
      },
      profile: {
        verified: "Verifizierter Profi",
        verifiedEngineer: "Verifizierter Ingenieur",
        edit: "Profil bearbeiten",
        stats: {
          rate: "Stundensatz",
          halfDayRate: "Halbtagessatz",
          fullDayRate: "Ganztagessatz",
          experience: "Erfahrung",
          success: "Erfolg"
        },
        skills: "Technische Fähigkeiten",
        languages: "Sprachen",
        contactInfo: "Kontaktinformationen"
      },
      jobs: {
        searchPlaceholder: "Nach Jobs suchen...",
        searchBtn: "Jobs suchen",
        apply: "Bewerben",
        remote: "Remote",
        posted: "Gepostet"
      },
      messages: {
        recent: "Kürzliche Chats",
        searchPlaceholder: "Nachrichten suchen...",
        empty: "Wählen Sie einen Chat aus"
      },
      settings: {
        account: "Kontoeinstellungen",
        notifications: "E-Mail-Benachrichtigungen",
        notificationsDesc: "Benachrichtigungen über Jobs erhalten",
        twoFactor: "Zwei-Faktor-Authentifizierung",
        delete: "Konto löschen",
        enable: "Aktivieren"
      },
      logoutConfirm: {
        title: "Abmelden bestätigen",
        message: "Sind Sie sicher, dass Sie sich abmelden möchten?",
        confirm: "Abmelden",
        cancel: "Abbrechen"
      },
      cv: {
        view: "CV ansehen",
        download: "CV herunterladen"
      },
      paymentSetup: {
        title: "Zahlung einrichten",
        subtitle: "Bitte geben Sie Ihre Bankverbindung an.",
        method: "Zahlungsmethode",
        bankName: "Bankname",
        accountHolder: "Kontoinhaber",
        accountNumber: "Kontonummer",
        swiftCode: "SWIFT-Code",
        routingNumber: "BLZ (Optional)",
        bankAddress: "Bankadresse",
        accountType: "Kontotyp",
        checking: "Girokonto",
        savings: "Sparkonto",
        currency: "Währung",
        exit: "Verlassen",
        save: "Details speichern",
        saving: "Wird gespeichert...",
        success: "Details gespeichert",
        successDesc: "Ihr Konto wurde aktualisiert.",
        error: "Fehler beim Speichern",
        errorDesc: "Fehler beim Speichern der Zahlungsdetails. Bitte versuchen Sie es erneut."
      },
      reminders: {
        title: "Aufgaben-Erinnerungen",
        add: "Aufgabe hinzufügen",
        placeholder: "Aufgabenbeschreibung eingeben...",
        noTasks: "Keine aktiven Aufgaben-Erinnerungen",
        completed: "Abgeschlossen",
        priority: "Priorität",
        dueDate: "Fälligkeitsdatum",
        priorities: {
          high: "Hoch",
          medium: "Mittel",
          low: "Niedrig"
        },
        pending: "Ausstehend"
      }
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      signUp: "S'inscrire",
      platform: "Plateforme",
      solutions: "Solutions",
      pricing: "Tarifs",
      resources: "Ressources",
      login: "Connexion",
      contact: "Contact",
      news: "Actualités",
      getStarted: "Commencer"
    },
    hero: {
      title: "Trouvez les meilleurs",
      titleAccent: "talents IT mondiaux",
      subtitle: "Connectez-vous avec des ingénieurs vérifiés dans plus de 94 pays. Construisez votre équipe idéale en quelques jours, pas en mois.",
      ctaPrimary: "Commencer l'embauche",
      ctaSecondary: "Voir la démo"
    },
    trusted: "Approuvé par les leaders du secteur",
    stats: {
      tag: "En chiffres",
      title: "Propulsant",
      titleAccent: "l'échelle de l'entreprise",
      subtitle: "Rejoignez les entreprises à la croissance la plus rapide au monde qui font confiance à Desknet pour répondre à leurs besoins en talents IT",
      verified: "Ingénieurs vérifiés",
      verifiedSub: "Ingénieurs pré-évalués prêts à travailler",
      partners: "Entreprises partenaires",
      partnersSub: "Entreprises partenaires de confiance",
      matchTime: "temps de match moyen",
      matchTimeSub: "Mise en relation instantanée assistée par l'IA",
      satisfaction: "Satisfaction client",
      satisfactionSub: "Score de bonheur client"
    },
    metrics: {
      matchTime: "Temps jusqu'au premier match",
      industryAvg: "vs moyenne du secteur",
      faster: "6x plus rapide",
      tag: "Résultats réels",
      title: "Métriques",
      titleAccent: "qui comptent",
      subtitle: "Nos clients constatent des améliorations mesurables de la vitesse d'embauche, de l'efficacité des coûts et de la qualité des talents dès le premier jour.",
      reduction: "Réduction des coûts d'embauche",
      productivity: "Temps de productivité plus rapide",
      renewal: "Taux moyen de renouvellement de contrat"
    },
    capabilities: {
      tag: "Capacités de la plateforme",
      title: "Construit pour",
      titleAccent: "l'échelle de l'entreprise",
      subtitle: "Une plateforme complète conçue pour les organisations les plus exigeantes au monde.",
      ai: "Mise en relation par l'IA",
      aiDesc: "Notre algorithme propriétaire fait correspondre vos besoins avec des talents pré-évalués en moins de 48 heures.",
      security: "Sécurité d'entreprise",
      securityDesc: "Certifié SOC 2 Type II. Chiffrement de niveau bancaire. Conformité totale avec RGPD, HIPAA, et plus encore.",
      network: "Réseau mondial de talents",
      networkDesc: "Accédez à des ingénieurs vérifiés dans plus de 94 pays, couvrant tous les fuseaux horaires, support 24/7.",
      modular: "Plateforme modulaire",
      modularDesc: "Choisissez les services dont vous avez besoin. Adaptez instantanément à la hausse ou à la baisse selon la demande."
    },
    cta: {
      title: "Prêt à transformer",
      titleAccent: "vos recrutements IT ?",
      subtitle: "Rejoignez plus de 35 entreprises qui utilisent Desknet pour constituer des équipes d'ingénierie de classe mondiale. Commencez en quelques minutes.",
      primary: "Essai gratuit",
      secondary: "Parler à un expert"
    },
    footer: {
      desc: "Plateforme mondiale connectant les entreprises innovantes avec des talents IT vérifiés de plus de 94 pays.",
      product: "Produit",
      company: "Entreprise",
      legal: "Légal",
      rights: "Tous droits réservés",
      links: {
        features: "Fonctions",
        postJob: "Publier un job",
        findEngineers: "Trouver des ingénieurs",
        getStarted: "Commencer",
        security: "Sécurité",
        aboutUs: "À propos",
        careers: "Carrières",
        contact: "Contact"
      },
      tagline: "Bâtir le meilleur réseau de talents IT au monde"
    },
    contact: {
      tag: "Contactez-nous",
      title: "Construisons l'avenir",
      titleAccent: "ensemble",
      subtitle: "Vous avez des questions sur notre plateforme ou besoin d'une solution personnalisée ? Notre équipe est prête à vous aider à développer vos activités d'ingénierie à l'échelle mondiale.",
      form: {
        name: "Nom complet",
        email: "Adresse e-mail",
        subject: "Sujet",
        message: "Message",
        submit: "Envoyer le message",
        sending: "Envoi en cours...",
        success: "Message envoyé !",
        successDesc: "Merci de nous avoir contactés. Notre équipe examinera votre message et vous répondra sous 24 heures.",
        sendAnother: "Envoyer un autre message"
      },
      info: {
        phone: { title: "Appelez-nous", details: "+1 (888) DESKNET", sub: "Lun-Ven de 8h à 18h" },
        email: { title: "Écrivez-nous", details: "hello@desknet.io", sub: "Support en ligne 24/7" },
        address: { title: "Visitez-nous", details: "100 Tech Plaza, Suite 500", sub: "San Francisco, CA 94105" }
      }
    },
    about: {
      tag: "À propos",
      heroTitle: "Connecter des techniciens professionnels avec de grandes entreprises",
      heroDesc: "Desknet est la couche d'infrastructure pour les talents tech mondiaux. Nous comblons le fossé entre les meilleurs ingénieurs et les entreprises visionnaires.",
      missionTag: "Notre mission",
      missionTitle: "Transformer la façon dont les entreprises trouvent des talents et les ingénieurs des opportunités",
      missionDesc: "Desknet est la couche d'infrastructure pour les talents tech mondiaux. Nous comblons le fossé entre les meilleurs ingénieurs et les entreprises visionnaires.",
      rigorousVetting: "Sélection rigoureuse",
      valuesTag: "Valeurs fondamentales",
      valuesTitle: "Ce qui nous anime",
      valuesSubtitle: "Nos principes fondamentaux guident chaque décision et chaque fonctionnalité.",
      values: {
        transparency: {
          title: "Transparence",
          desc: "Une communication honnête et des conditions claires pour tous. Pas de frais cachés, pas de surprises — juste une collaboration simple."
        },
        quality: {
          title: "La qualité d'abord",
          desc: "Nous ne travaillons qu'avec des ingénieurs vérifiés et des entreprises sérieuses engagées vers l'excellence."
        },
        compensation: {
          title: "Rémunération équitable",
          desc: "Les ingénieurs méritent des tarifs compétitifs. Nous veillons à ce que chaque opportunité valorise l'expertise technique."
        },
        speed: {
          title: "Vitesse et efficacité",
          desc: "Le temps compte dans la tech. Notre processus connecte les talents aux opportunités en quelques jours, pas en mois."
        },
        community: {
          title: "Axé communauté",
          desc: "Nous ne construisons pas seulement une plateforme — nous créons une communauté de technologues et d'innovateurs."
        },
        innovation: {
          title: "Innovation continue",
          desc: "La technologie évolue, et nous évoluons avec elle. Nous améliorons continuellement la plateforme."
        }
      },
      howItWorksTitle: "Comment fonctionne Desknet",
      howItWorksSubtitle: "Un processus fluide qui profite à la fois aux ingénieurs et aux entreprises.",
      forEngineers: "Pour les ingénieurs",
      forCompanies: "Pour les entreprises",
      steps: {
        engineers: [
          { title: "Créez votre profil", desc: "Présentez vos compétences, votre expérience et votre tarif attendu en quelques minutes." },
          { title: "Faites-vous vérifier", desc: "Notre équipe vérifie votre profil pour garantir des correspondances de qualité." },
          { title: "Connectez-vous aux entreprises", desc: "Obtenez des opportunités qui correspondent à vos compétences et préférences." }
        ],
        companies: [
          { title: "Publiez vos besoins", desc: "Définissez les compétences, l'expérience et les détails du projet dont vous avez besoin." },
          { title: "Examinez les ingénieurs sélectionnés", desc: "Examinez les ingénieurs vérifiés parfaitement adaptés à vos critères." },
          { title: "Commencez à construire", desc: "Connectez-vous directement et commencez à travailler avec votre nouveau membre d'équipe." }
        ]
      },
      ctaTitle: "Prêt à rejoindre le réseau ?",
      ctaSubtitle: "Commencez votre voyage aujourd'hui et connectez-vous aux meilleurs professionnels et entreprises de la tech.",
      getStarted: "Commencer",
      learnMore: "En savoir plus"
    },
    testimonials: {
      tag: "Témoignages",
      title: "Approuvé par",
      titleAccent: "les meilleurs",
      subtitle: "Écoutez les leaders de l'ingénierie et les développeurs qui construisent l'avenir sur Desknet.",
      items: [
        {
          quote: "Desknet a complètement transformé notre processus de recrutement. Nous avons trouvé un architecte senior en 48 heures qui a changé la donne pour notre infrastructure.",
          author: "James Wilson",
          role: "CTO chez TechFlow",
          avatar: "https://picsum.photos/seed/james/100/100"
        },
        {
          quote: "En tant qu'ingénieur, Desknet me donne la liberté de travailler sur des projets de classe mondiale avec une rémunération équitable et une transparence totale. C'est la plateforme que j'attendais.",
          author: "Elena Rodriguez",
          role: "Ingénieure Senior Full Stack",
          avatar: "https://picsum.photos/seed/elena/100/100"
        },
        {
          quote: "La qualité des talents sur Desknet est inégalée. Leur processus de sélection est rigoureux, garantissant que nous n'interviewons que le top 1% des talents mondiaux.",
          author: "Marcus Chen",
          role: "VP Ingénierie chez CloudScale",
          avatar: "https://picsum.photos/seed/marcus/100/100"
        }
      ]
    },
    login: {
      title: "Bon retour",
      subtitle: "Choisissez votre type de compte pour continuer",
      engineer: "Ingénieur",
      engineerDesc: "Trouvez votre prochaine grande opportunité",
      client: "Client",
      clientDesc: "Recrutez des talents d'ingénierie de classe mondiale",
      admin: "Administrateur",
      adminDesc: "Gérer la plateforme Desknet",
      email: "Adresse e-mail",
      password: "Mot de passe",
      signIn: "Se connecter",
      signInAsAdmin: "Se connecter en tant qu'admin",
      signInAsEngineer: "Se connecter en tant qu'ingénieur",
      signInAsClient: "Se connecter en tant que client",
      forgotPassword: "Mot de passe oublié ?",
      noAccount: "Vous n'avez pas de compte ?",
      signUp: "S'inscrire",
      back: "Retour à la sélection"
    },
    signup: {
      title: "Rejoindre Desknet",
      subtitle: "Choisissez votre type de compte pour commencer",
      engineer: "Ingénieur",
      engineerDesc: "Rejoignez notre réseau d'ingénieurs d'élite",
      client: "Client",
      clientDesc: "Recrutez des talents d'ingénierie vérifiés",
      fullName: "Nom complet",
      email: "Adresse e-mail",
      password: "Mot de passe",
      companyName: "Nom de l'entreprise",
      firstName: "Prénom",
      lastName: "Nom",
      companyEmail: "E-mail de l'entreprise",
      companySize: "Nombre de personnes dans l'entreprise",
      createAccount: "Créer un compte",
      hasAccount: "Vous avez déjà un compte ?",
      signIn: "Se connecter",
      back: "Retour à la sélection",
      continue: "Continuer",
      complete: "Terminer l'inscription",
      steps: {
        account: "Compte",
        personal: "Personnel",
        professional: "Professionnel",
        rates: "Tarifs",
        assets: "Atouts"
      },
      fields: {
        dob: "Date de naissance",
        day: "Jour",
        month: "Mois",
        year: "Année",
        country: "Pays",
        city: "Ville",
        zipCode: "Code postal (Optionnel)",
        specialization: "Spécialisation IT principale",
        experience: "Années d'expérience",
        skills: "Compétences (séparées par des virgules)",
        hourlyRate: "Tarif horaire",
        halfDayRate: "Tarif demi-journée",
        fullDayRate: "Tarif journée complète",
        languages: "Langues",
        contactInfo: "Informations de contact",
        phoneNumber: "Numéro de téléphone",
        whatsappNumber: "Numéro WhatsApp",
        linkedin: "Nom d'utilisateur LinkedIn (Optionnel)",
        facebook: "Nom d'utilisateur Facebook (Optionnel)",
        cvUpload: "Télécharger le CV (PDF)",
        idUpload: "Télécharger une pièce d'identité (JPG/PNG/PDF)",
        profilePic: "Photo de profil"
      },
      onboarding: {
        step1: { title: "Informations de base", desc: "Commençons par vos informations de base et votre emplacement." },
        step2: { title: "Compte", desc: "Choisissez un mot de passe fort pour votre sécurité." },
        step3: { title: "Détails personnels", desc: "Dites-nous en un peu plus sur vous." },
        step4: { title: "Professionnel", desc: "Quelle est votre expertise principale et votre niveau d'expérience ?" },
        step5: { title: "Compétences", desc: "Listez vos compétences techniques de base et vos outils." },
        step6: { title: "Tarifs", desc: "Définissez vos tarifs attendus pour différents types d'engagement." },
        step7: { title: "Langues", desc: "Quelles langues parlez-vous et à quel niveau ?" },
        step8: { title: "Infos de contact", desc: "Comment les entreprises peuvent-elles vous contacter directement ?" },
        step9: { title: "Téléchargement CV & ID", desc: "Téléchargez votre dernier CV et une copie de votre pièce d'identité." },
        step10: { title: "Photo de profil", desc: "Ajoutez une photo professionnelle à votre profil." },
        proficiencyLevels: {
          a1: "A1 - Débutant",
          a2: "A2 - Élémentaire",
          b1: "B1 - Intermédiaire",
          b2: "B2 - Intermédiaire supérieur",
          c1: "C1 - Avancé",
          c2: "C2 - Expérimenté",
          native: "Maternel"
        },
        placeholders: {
          searchCountry: "Rechercher un pays...",
          searchCity: "Rechercher une ville...",
          zipCode: "Entrez le code postal",
          selectCountryFirst: "Sélectionnez d'abord le pays",
          selectSpecializations: "Sélectionner des spécialisations...",
          searchSkills: "Rechercher et ajouter des compétences...",
          usdPerHour: "USD par heure",
          usdHalfDay: "USD pour 4 heures",
          usdFullDay: "USD pour 8 heures",
          selectLanguage: "Choisir la langue",
          selectLevel: "Niveau",
          phoneNumber: "Numéro de téléphone",
          whatsappNumber: "Numéro WhatsApp",
          linkedin: "ex. jean-dupont",
          facebook: "ex. jean-dupont",
          uploadCV: "Télécharger le CV",
          uploadID: "Télécharger la pièce d'identité",
          cvFormat: "Format PDF préféré, max 5Mo",
          idFormat: "JPG, PNG ou PDF, max 5Mo",
          confirmCV: "Confirmer le CV",
          confirmID: "Confirmer la pièce d'identité",
          cvConfirmed: "CV confirmé",
          idConfirmed: "ID confirmé",
          yearsExperience: "Années d'expérience",
          countryCode: "Code",
          profilePicTitle: "Photo de profil",
          profilePicDesc: "Aidez les entreprises à vous reconnaître. Les images carrées fonctionnent mieux.",
          choosePhoto: "Choisir une photo",
          confirmPhoto: "Confirmer la photo",
          photoConfirmed: "Photo confirmée",
          change: "Changer",
          cancel: "Annuler",
          back: "Retour",
          completeReg: "Terminer l'inscription",
          continue: "Continuer"
        }
      }
    },
    legal: {
      terms: {
        title: "Conditions d'utilisation",
        lastUpdated: "Dernière mise à jour : Octobre 2023",
        content: `Bienvenue sur Desknet. En utilisant notre plateforme, vous acceptez les conditions suivantes : ...`
      },
      privacy: {
        title: "Politique de confidentialité",
        lastUpdated: "Dernière mise à jour : Octobre 2023",
        content: `Votre vie privée est importante pour nous. Cette politique explique comment nous collectons, utilisons et protégeons vos informations personnelles : ...`
      },
      cookies: {
        title: "Politique relative aux cookies",
        lastUpdated: "Dernière mise à jour : Octobre 2023",
        content: `Cette politique relative aux cookies explique comment Desknet utilise les cookies et technologies similaires...`
      },
      agreeText: "J'accepte les",
      andText: "et la",
      agreeSuffix: ""
    },
    why: {
      tag: "Pourquoi Desknet",
      heroTitle: "Pourquoi",
      heroTitleAccent: "Desknet ?",
      heroSubtitle: "Tout ce dont vous avez besoin pour constituer des équipes d'ingénierie exceptionnelles",
      stats: {
        engineers: "Ingénieurs vérifiés",
        countries: "Pays",
        success: "Taux de réussite"
      },
      watchDemo: "Découvrez comment ça marche",
      benefitsTag: "avantages",
      benefitsTitle: "Tout ce dont vous avez besoin pour",
      benefitsTitleAccent: "réussir",
      benefitsSubtitle: "Des fonctionnalités complètes conçues pour les ingénieurs et les entreprises",
      benefits: [
        { title: "Vivier de talents évalués", desc: "Chaque ingénieur sur notre plateforme est soigneusement évalué et vérifié." },
        { title: "Rémunération équitable", desc: "Les ingénieurs fixent leurs propres tarifs en toute transparence." },
        { title: "Paiements sécurisés", desc: "Notre système de séquestre protège les deux parties." },
        { title: "Support 24/7", desc: "Notre équipe de support dédiée est toujours disponible." },
        { title: "Mise en relation rapide", desc: "Notre algorithme intelligent vous connecte rapidement." },
        { title: "Réseau mondial", desc: "Accédez à des talents du monde entier." }
      ],
      verificationTag: "Processus de vérification",
      verificationTitle: "Chaque ingénieur,",
      verificationTitleAccent: "Minutieusement vérifié",
      verificationSubtitle: "Notre processus de vérification rigoureux garantit que vous ne travaillez qu'avec des professionnels de premier plan. Vérifications d'antécédents, évaluations de compétences et vérification en temps réel.",
      verificationList: [
        "Évaluation des compétences techniques",
        "Vérification des antécédents",
        "Examen du portfolio"
      ],
      comparisonTag: "Comparaison",
      comparisonTitle: "Desknet vs",
      comparisonTitleAccent: "le reste",
      comparisonSubtitle: "Découvrez pourquoi les entreprises leaders choisissent Desknet plutôt que les plateformes traditionnelles",
      comparison: {
        header: ["Fonctionnalité", "Desknet", "Autres"],
        rows: [
          ["Vérification des talents", "Vérifié", "Limitée"],
          ["Tarification transparente", "Vérifié", "Frais cachés"],
          ["Protection séquestre", "Vérifié", "Varie"],
          ["Matching assisté par IA", "Vérifié", "Manuel"],
          ["Portée mondiale", "94+ Pays", "Régionale"],
          ["Réponse du support", "< 2 heures", "24-48 heures"]
        ]
      },
      networkTitle: "Véritablement",
      networkTitleAccent: "Réseau mondial",
      networkSubtitle: "Accédez à des talents IT de premier plan dans plus de 94 pays avec une expérience sur tous les principaux stacks technologiques.",
      networkStats: [
        { label: "Ingénieurs", value: "3,500+" },
        { label: "Entreprises", value: "35+" },
        { label: "Pays", value: "94+" },
        { label: "Uptime", value: "99.9%" }
      ],
      networkLive: "Ingénieurs en ligne",
      networkProjects: "Projets actifs",
      ctaTitle: "Prêt à faire la différence ?",
      ctaSubtitle: "Rejoignez des milliers d'ingénieurs et d'entreprises qui réussissent sur Desknet aujourd'hui.",
      ctaEarning: "Commencer à gagner",
      ctaHiring: "Commencer l'embauche",
      ctaBadges: ["Certifié SOC 2", "Aucun frais caché", "Support 24/7"],
      verificationCards: {
        technical: "Compétences techniques",
        verified: "Vérifier",
        background: "Vérification des antécédents",
        passed: "Réussie",
        identity: "Vérification d'identité",
        confirmed: "Confirmée"
      }
    },
    portal: {
      menu: {
        dashboard: "Tableau de Bord",
        profile: "Mon Profil",
        bankAccountDetails: "Détails Bancaires",
        tickets: "Mes Tickets",
        findJobs: "Trouver du Travail",
        messages: "Messages",
        settings: "Paramètres",
        logout: "Déconnexion"
      },
      adminMenu: {
        dashboard: "Dashboard",
        manageUsers: "Gérer les Utilisateurs",
        tickets: "Tickets",
        completedJobs: "Travaux Complétés",
        billingInvoices: "Facturation & Invoices",
        quotations: "Devis",
        opportunities: "Opportunités",
        postJob: "Publier Job",
        messages: "Messages",
        settings: "Paramètres"
      },
      adminDashboard: {
        title: "Aperçu Exécutif",
        subtitle: "Intelligence opérationnelle en temps réel",
        activeTickets: "Tickets Actifs",
        totalRevenue: "Revenu Total",
        pendingInvoices: "Factures en attente",
        activeOpportunities: "Opportunités Actives",
        revenueOverview: "Analyse des Revenus",
        revenueSubtitle: "Suivi mensuel des performances",
        ticketDistribution: "Statut des Tickets",
        recentActivity: "Activité Récente",
        recentTickets: "Derniers Tickets",
        viewAll: "Tout voir",
        quickActions: "Actions Rapides",
        newPost: "Nouveau Post",
        last30Days: "30 derniers jours"
      },
      ticketStatuses: {
        pending: "Nouveau",
        approved: "Approuvé",
        waitingApproval: "Attente Approbation",
        rejected: "Rejeté",
        assignEngineer: "Assigner Ingénieur",
        inProgress: "En Cours",
        waitingConfirmation: "Attente Confirmation",
        completed: "Terminé",
        resolved: "Résolu",
        onSite: "Sur Site",
        awaitingAction: "Action Requise"
      },
      dashboard: {
        title: "Tableau de Bord Ingénieur",
        welcomeBack: "Bon retour",
        assignedTickets: "Tickets Assignés",
        rating: "Évaluation",
        activeTasks: "Tâches Actives",
        viewAll: "Tout voir",
        liveActivity: "Activité en Direct",
        networkStatus: "Statut Réseau",
        recentTickets: "Derniers Tickets Assignés",
        noAssignedTickets: "Aucun ticket assigné.",
        noActiveTasks: "Aucune tâche active",
        status: "Statut",
        optimal: "Optimal"
      },
      profile: {
        verified: "Professionnel Vérifié",
        verifiedEngineer: "Ingénieur Vérifié",
        edit: "Modifier Profil",
        stats: {
          rate: "Taux Horaire",
          halfDayRate: "Taux Demi-Journée",
          fullDayRate: "Taux Journée",
          experience: "Expérience",
          success: "Succès"
        },
        skills: "Compétences Tech",
        languages: "Langues",
        contactInfo: "Infos Contact"
      },
      jobs: {
        searchPlaceholder: "Chercher un job...",
        searchBtn: "Chercher",
        apply: "Postuler",
        remote: "Remote",
        posted: "Publié"
      },
      messages: {
        recent: "Chats Récents",
        searchPlaceholder: "Chercher...",
        empty: "Sélectionnez un chat"
      },
      settings: {
        account: "Compte",
        notifications: "Notifications Email",
        notificationsDesc: "Recevoir des alertes de travail",
        twoFactor: "Authentification 2FA",
        delete: "Supprimer Compte",
        enable: "Activer"
      },
      logoutConfirm: {
        title: "Confirmer la Déconnexion",
        message: "Êtes-vous sûr?",
        confirm: "Déconnexion",
        cancel: "Annuler"
      },
      cv: {
        view: "Voir CV",
        download: "Télécharger CV"
      },
      paymentSetup: {
        title: "Configuration Paiement",
        subtitle: "Veuillez fournir vos infos bancaires.",
        method: "Méthode",
        bankName: "Nom Banque",
        accountHolder: "Titulaire",
        accountNumber: "Numéro de compte",
        swiftCode: "Code SWIFT",
        routingNumber: "Routing (Optionnel)",
        bankAddress: "Adresse Banque",
        accountType: "Type de compte",
        checking: "Courant",
        savings: "Épargne",
        currency: "Devise",
        exit: "Quitter",
        save: "Sauvegarder",
        saving: "Sauvegarde...",
        success: "Sauvegardé",
        successDesc: "Vos détails ont été mis à jour.",
        error: "Erreur",
        errorDesc: "Veuillez réessayer."
      },
      reminders: {
        title: "Rappels de tâches",
        add: "Ajouter tâche",
        placeholder: "Entrez la description de la tâche...",
        noTasks: "Aucun rappel de tâche actif",
        completed: "Terminé",
        priority: "Priorité",
        dueDate: "Date d'échéance",
        priorities: {
          high: "Haute",
          medium: "Moyenne",
          low: "Basse"
        },
        pending: "En attente"
      }
    },
  }
};
