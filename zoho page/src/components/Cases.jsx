import caseImage from "../assets/case1.png";

const iconRender = (val) => {
    const iconProps = {
        xmlns: "http://www.w3.org/2000/svg",
        fill: "none",
        viewBox: "0 0 24 24",
        strokeWidth: "1.5",
        stroke: "currentColor",
        className: "w-6 h-6"
    };

    switch (val) {
        case "task":
            return (
                <svg {...iconProps} aria-label="Task management icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0118 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75" />
                </svg>
            );
        case "euro-circle":
            return (
                <svg {...iconProps} aria-label="Financial approval icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case "fire":
            return (
                <svg {...iconProps} aria-label="Real-time integration icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
                </svg>
            );
        case "dashboard":
            return (
                <svg {...iconProps} aria-label="Dashboard icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
            );
        case "shield":
            return (
                <svg {...iconProps} aria-label="Security and compliance icon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.623 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
            );
        default:
            return <span aria-label="No icon available">No Icon</span>;
    }
};

// eslint-disable-next-line react/prop-types
const FeatureItem = ({ title, icon, description }) => {
    return (
        <div className="group flex gap-5 sm:gap-6 items-start hover:bg-red-50 p-4 rounded-lg transition-all duration-300 hover:shadow-sm">
            <div className="min-w-max flex">
                <span className="p-3 rounded-md bg-blue-50 text-red-600 group-hover:bg-blue-100 transition-colors duration-300 group-hover:scale-115 transform">
                    {iconRender(icon)}
                </span>
            </div>
            <div className="space-y-1">
                <h3 className="text-base font-semibold text-gray-800 group-hover:text-red-600 transition-colors duration-300">
                    {title}
                </h3>
                {description && (
                    <p className="text-sm text-gray-600 leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
};

const features = [
    {
        id: 1,
        title: "Automated Invoice Sync",
        icon: "task",
        description: "Streamline your accounts payable with intelligent invoice processing and automated data entry."
    },
    {
        id: 2,
        title: "Custom Approval Workflows",
        icon: "euro-circle",
        description: "Design flexible approval chains that match your business hierarchy and spending policies."
    },
    {
        id: 3,
        title: "Real-time 3PL Integration",
        icon: "fire",
        description: "Connect seamlessly with third-party logistics providers for instant inventory and shipping updates."
    },
    {
        id: 4,
        title: "Role-Specific Dashboards",
        icon: "dashboard",
        description: "Personalized views that show relevant KPIs and metrics for each user role and department."
    },
    {
        id: 5,
        title: "Automated Tax Compliance",
        icon: "shield",
        description: "Stay compliant with automated tax calculations, reporting, and regulatory updates."
    }
];

const Cases = () => {
    return (
        <section id="netsuiteproven" className="py-20 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5 space-y-16">
                {/* Centered Header Section */}
                <div className="space-y-6 max-w-3xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-3">
                        {/* <span className="px-4 py-2 bg-blue-100 text-red-700 rounded-full text-sm font-medium">
                            📈 Use Cases We Have Delivered
                        </span> */}
                    </div>
                    <h1 className="font-medium text-gray-900 text-xl lg:text-4xl leading-tight">
                        Proven NetSuite Solutions That 
                        <span className="text-red-600"> Drive Results</span>
                    </h1>
                    <p className="text-lg text-gray-800 font-medium leading-relaxed">
                        Transform your business operations with our battle-tested NetSuite implementations, 
                        designed to scale with your growth and optimize your workflows.
                    </p>
                </div>
                
                <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
                    {/* Left side - Features */}
                    <div className="lg:w-1/2 flex flex-col space-y-6">
                        {features.map(feature => (
                            <FeatureItem key={feature.id} {...feature} />
                        ))}
                        
                        <div className="pt-6">
                            {/* Button commented out as in original code */}
                        </div>
                    </div>
                    
                    {/* Right side - Image */}
                    <div className="lg:w-1/2 lg:sticky lg:top-8">
                        <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 p-4 rounded-2xl shadow-2xl">
                            <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden">
                                <img 
                                    src={caseImage}
                                    alt="Professional team collaborating on NetSuite implementation and customization projects in a modern office environment" 
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                            
                            {/* Floating stats card */}
                            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900">98%</p>
                                        <p className="text-sm text-gray-600">Client Satisfaction</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cases;
