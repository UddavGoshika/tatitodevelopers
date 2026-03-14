import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, FileText, Lock, Cookie, Info, Users, Bell, LifeBuoy } from 'lucide-react';

interface LegalPageProps {
    title: string;
    icon: React.ReactNode;
    content: React.ReactNode;
}

const LegalPageTemplate: React.FC<LegalPageProps> = ({ title, icon, content }) => {
    return (
        <div className="bg-[#0B0B0D] text-[#F5F5F5] min-h-screen pt-40 pb-20 px-4 md:px-8 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="w-20 h-20 bg-[#C6A75E]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#C6A75E]/20">
                        <div className="text-[#C6A75E]">
                            {icon}
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl text-[#C6A75E] font-serif mb-6">{title}</h1>
                    <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C6A75E] to-transparent mx-auto" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12 lg:p-16 backdrop-blur-3xl"
                >
                    <div className="prose prose-invert prose-lg max-w-none text-[#B5B5B5]">
                        {content}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export const PrivacyPolicy = () => (
    <LegalPageTemplate
        title="Privacy Policy"
        icon={<Lock className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <div className="mb-6">
                    <p className="text-[#C6A75E] mb-2">Last Updated: January 2024 | Version 2.1</p>
                    <p className="text-sm text-gray-500">Effective Date: January 1, 2024</p>
                </div>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. Information We Collect</h2>

                    <h3 className="text-xl font-medium text-white mb-3">1.1 Personal Information You Provide</h3>
                    <p className="mb-4">When you use our real estate platform, we collect information you voluntarily provide:</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
                        <div className="bg-white/5 p-5 rounded-xl">
                            <h4 className="font-semibold text-[#C6A75E] mb-3">Account Information</h4>
                            <ul className="space-y-2 list-disc pl-5">
                                <li>Full name and email address</li>
                                <li>Phone number and mobile number</li>
                                <li>Postal address and property location preferences</li>
                                <li>Password and security details</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-5 rounded-xl">
                            <h4 className="font-semibold text-[#C6A75E] mb-3">Property Related Information</h4>
                            <ul className="space-y-2 list-disc pl-5">
                                <li>Property search history and saved searches</li>
                                <li>Favorite properties and saved listings</li>
                                <li>Property inquiries and messages</li>
                                <li>Schedule property visits</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-5 rounded-xl">
                            <h4 className="font-semibold text-[#C6A75E] mb-3">Financial Information</h4>
                            <ul className="space-y-2 list-disc pl-5">
                                <li>Budget and price range preferences</li>
                                <li>Loan eligibility information</li>
                                <li>Income details (for loan pre-qualification)</li>
                                <li>Payment history for premium services</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-5 rounded-xl">
                            <h4 className="font-semibold text-[#C6A75E] mb-3">Verification Documents</h4>
                            <ul className="space-y-2 list-disc pl-5">
                                <li>Government ID proofs (PAN, Aadhaar, Passport)</li>
                                <li>Property ownership documents (for sellers)</li>
                                <li>RERA registration details (for developers)</li>
                            </ul>
                        </div>
                    </div>

                    <h3 className="text-xl font-medium text-white mb-3">1.2 Automatically Collected Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div className="bg-white/5 p-4 rounded-lg">
                            <h4 className="font-semibold text-[#C6A75E] mb-2">Device Information</h4>
                            <p className="text-sm">IP address, browser type, operating system, device identifiers</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-lg">
                            <h4 className="font-semibold text-[#C6A75E] mb-2">Usage Data</h4>
                            <p className="text-sm">Pages visited, time spent, clicks, property views, search queries</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-lg">
                            <h4 className="font-semibold text-[#C6A75E] mb-2">Location Data</h4>
                            <p className="text-sm">GPS coordinates, IP-based location, preferred property locations</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. How We Use Your Information</h2>

                    <div className="bg-[#C6A75E]/5 p-8 rounded-xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-[#C6A75E]">Service Delivery</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Provide property listings and matching services</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Connect buyers with sellers and agents</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Process property inquiries and requests</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-[#C6A75E]">Personalization</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Recommend properties based on preferences</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Save search filters and favorite listings</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Customize property alerts and notifications</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-[#C6A75E]">Communication</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Send property updates and new listings</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Respond to inquiries and support requests</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Share market insights and real estate news</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-[#C6A75E]">Improvement</h3>
                                <ul className="space-y-2">
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Analyze user behavior to improve platform</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Develop new features and services</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-[#C6A75E] mr-2">✓</span>
                                        <span>Enhance property matching algorithms</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. Information Sharing</h2>

                    <div className="space-y-4">
                        <div className="flex items-start p-6 bg-white/5 rounded-lg">
                            <div className="flex-shrink-0 w-10 h-10 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mr-4">
                                <span className="text-[#C6A75E] font-bold">1</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">With Property Owners & Agents</h4>
                                <p className="text-gray-400">When you express interest in a property, we share your contact information with the listing owner/agent to facilitate communication.</p>
                            </div>
                        </div>

                        <div className="flex items-start p-6 bg-white/5 rounded-lg">
                            <div className="flex-shrink-0 w-10 h-10 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mr-4">
                                <span className="text-[#C6A75E] font-bold">2</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">With Service Providers</h4>
                                <p className="text-gray-400">We share necessary information with banks, legal advisors, and home loan providers to assist with your property transaction.</p>
                            </div>
                        </div>

                        <div className="flex items-start p-6 bg-white/5 rounded-lg">
                            <div className="flex-shrink-0 w-10 h-10 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mr-4">
                                <span className="text-[#C6A75E] font-bold">3</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Legal Compliance</h4>
                                <p className="text-gray-400">When required by law, court order, or government authorities, we may disclose information to comply with legal obligations.</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 p-6 bg-yellow-500/10 border-l-4 border-yellow-500 rounded">
                        <p className="text-yellow-200">
                            <strong className="text-yellow-500">Important:</strong> We never sell your personal information to third parties for marketing purposes without your explicit consent.
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">4. Data Security</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-green-500/10 p-6 rounded-lg">
                            <h3 className="font-semibold text-lg mb-3 text-green-400">Security Measures</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center">
                                    <span className="text-green-400 mr-2">🔒</span>
                                    256-bit SSL encryption
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-400 mr-2">🔒</span>
                                    Two-factor authentication
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-400 mr-2">🔒</span>
                                    Regular security audits
                                </li>
                                <li className="flex items-center">
                                    <span className="text-green-400 mr-2">🔒</span>
                                    Secure data centers
                                </li>
                            </ul>
                        </div>

                        <div className="bg-orange-500/10 p-6 rounded-lg">
                            <h3 className="font-semibold text-lg mb-3 text-orange-400">Your Responsibility</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center">
                                    <span className="text-orange-400 mr-2">⚠️</span>
                                    Keep login credentials secure
                                </li>
                                <li className="flex items-center">
                                    <span className="text-orange-400 mr-2">⚠️</span>
                                    Use strong passwords
                                </li>
                                <li className="flex items-center">
                                    <span className="text-orange-400 mr-2">⚠️</span>
                                    Log out from shared devices
                                </li>
                                <li className="flex items-center">
                                    <span className="text-orange-400 mr-2">⚠️</span>
                                    Report suspicious activity
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">5. Your Privacy Rights</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">👁️</span>
                            </div>
                            <h4 className="font-semibold text-white">Right to Access</h4>
                            <p className="text-sm text-gray-400">View all personal data we hold</p>
                        </div>

                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">✏️</span>
                            </div>
                            <h4 className="font-semibold text-white">Right to Rectify</h4>
                            <p className="text-sm text-gray-400">Correct inaccurate information</p>
                        </div>

                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">🗑️</span>
                            </div>
                            <h4 className="font-semibold text-white">Right to Delete</h4>
                            <p className="text-sm text-gray-400">Request data deletion</p>
                        </div>

                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">⏸️</span>
                            </div>
                            <h4 className="font-semibold text-white">Right to Restrict</h4>
                            <p className="text-sm text-gray-400">Limit data processing</p>
                        </div>

                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">📤</span>
                            </div>
                            <h4 className="font-semibold text-white">Data Portability</h4>
                            <p className="text-sm text-gray-400">Receive data in common format</p>
                        </div>

                        <div className="text-center p-6 bg-white/5 rounded-lg">
                            <div className="w-14 h-14 bg-[#C6A75E]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-[#C6A75E] text-2xl">🚫</span>
                            </div>
                            <h4 className="font-semibold text-white">Right to Object</h4>
                            <p className="text-sm text-gray-400">Opt-out of marketing</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">6. Contact Us</h2>

                    <div className="bg-[#C6A75E]/10 p-8 rounded-lg border border-[#C6A75E]/20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold mb-4 text-[#C6A75E]">Privacy Grievance Officer</h3>
                                <div className="space-y-2">
                                    <p><strong className="text-white">Name:</strong> Manoj Kumar Vanam</p>
                                    <p><strong className="text-white">Designation:</strong> Founder and Ceo of Tatito Projects</p>
                                    <p><strong className="text-white">Email:</strong> Tatitodevelopersandpromoters@gmail.com</p>
                                    <p><strong className="text-white">Phone:</strong> +91 70937 04706</p>
                                    <p><strong className="text-white">Response Time:</strong> Estimated 48-72 hours.</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-4 text-[#C6A75E]">Office Address</h3>
                                <address className="not-italic space-y-2">
                                    <p>Tatito Projects</p>
                                    <p>19-3-2/G11, Kanika Siddiah Colony</p>
                                    <p>Tirupati, Andhra Pradesh - 517501</p>
                                    <p>Andhra Pradesh, India</p>
                                </address>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="text-sm text-gray-500 border-t border-white/10 pt-6">
                    <p>By using our platform, you acknowledge that you have read and understood this privacy policy. We may update this policy periodically, and we will notify you of any material changes via email or website notice.</p>
                </div>
            </div>
        }
    />
);

export const CookiePolicy = () => (
    <LegalPageTemplate
        title="Cookie Policy"
        icon={<Cookie className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <div className="mb-6">
                    <p className="text-[#C6A75E] mb-2">Last Updated: March 2026 | Version 1.3</p>
                </div>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. What Are Cookies?</h2>
                    <p className="mb-4">Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide useful information to the website owners.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                        <div className="bg-white/5 p-6 rounded text-center">
                            <span className="text-4xl mb-2 block">📝</span>
                            <h3 className="font-semibold text-[#C6A75E]">Session Cookies</h3>
                            <p className="text-sm">Temporary cookies that expire when you close your browser</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded text-center">
                            <span className="text-4xl mb-2 block">📦</span>
                            <h3 className="font-semibold text-[#C6A75E]">Persistent Cookies</h3>
                            <p className="text-sm">Stay on your device until they expire or you delete them</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded text-center">
                            <span className="text-4xl mb-2 block">👥</span>
                            <h3 className="font-semibold text-[#C6A75E]">Third-Party Cookies</h3>
                            <p className="text-sm">Set by domains other than the one you're visiting</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Types of Cookies We Use</h2>

                    <div className="space-y-6">
                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-green-500">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-semibold text-green-400">Essential Cookies</h3>
                                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">Always Active</span>
                            </div>
                            <p className="mb-3">These cookies are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you such as setting your privacy preferences, logging in, or filling in forms.</p>
                            <div className="bg-black/30 p-4 rounded">
                                <h4 className="font-semibold mb-2 text-[#C6A75E]">Examples:</h4>
                                <ul className="list-disc pl-5 text-sm grid grid-cols-1 md:grid-cols-2 gap-1">
                                    <li>Session management and login authentication</li>
                                    <li>Security and fraud prevention</li>
                                    <li>Remembering your cookie preferences</li>
                                    <li>Property search session data</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-blue-500">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-semibold text-blue-400">Functional Cookies</h3>
                            </div>
                            <p className="mb-3">These cookies enable enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.</p>
                            <div className="bg-black/30 p-4 rounded">
                                <h4 className="font-semibold mb-2 text-[#C6A75E]">Examples:</h4>
                                <ul className="list-disc pl-5 text-sm grid grid-cols-1 md:grid-cols-2 gap-1">
                                    <li>Remembering your preferred locations</li>
                                    <li>Saving your property filters</li>
                                    <li>Storing recently viewed properties</li>
                                    <li>Remembering your language preference</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-yellow-500">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-semibold text-yellow-400">Analytics Cookies</h3>
                            </div>
                            <p className="mb-3">These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-black/30 p-4 rounded">
                                    <h4 className="font-semibold mb-2 text-[#C6A75E]">Tools Used:</h4>
                                    <ul className="list-disc pl-5 text-sm">
                                        <li>Google Analytics</li>
                                        <li>Mixpanel</li>
                                        <li>Hotjar</li>
                                    </ul>
                                </div>
                                <div className="bg-black/30 p-4 rounded">
                                    <h4 className="font-semibold mb-2 text-[#C6A75E]">Data Collected:</h4>
                                    <ul className="list-disc pl-5 text-sm">
                                        <li>Page views and clicks</li>
                                        <li>Time spent on site</li>
                                        <li>Search behavior</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-purple-500">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xl font-semibold text-purple-400">Marketing Cookies</h3>
                            </div>
                            <p className="mb-3">These cookies may be set through our site by our advertising partners to build a profile of your interests and show you relevant ads on other sites.</p>
                            <div className="bg-black/30 p-4 rounded">
                                <h4 className="font-semibold mb-2 text-[#C6A75E]">Advertising Partners:</h4>
                                <ul className="list-disc pl-5 text-sm">
                                    <li>Google Ads</li>
                                    <li>Facebook Pixel</li>
                                    <li>LinkedIn Insight Tag</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. How to Manage Cookies</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold flex items-center gap-2 mb-3 text-[#C6A75E]">
                                <span className="w-7 h-7 bg-[#C6A75E]/20 rounded-full flex items-center justify-center text-[#C6A75E]">1</span>
                                Google Chrome
                            </h3>
                            <ol className="list-decimal pl-5 text-sm space-y-1">
                                <li>Click the three dots menu</li>
                                <li>Go to Settings</li>
                                <li>Click "Privacy and security"</li>
                                <li>Select "Cookies and other site data"</li>
                                <li>Choose your preferences</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold flex items-center gap-2 mb-3 text-[#C6A75E]">
                                <span className="w-7 h-7 bg-[#C6A75E]/20 rounded-full flex items-center justify-center text-[#C6A75E]">2</span>
                                Mozilla Firefox
                            </h3>
                            <ol className="list-decimal pl-5 text-sm space-y-1">
                                <li>Click the menu button</li>
                                <li>Select "Options"</li>
                                <li>Go to "Privacy & Security"</li>
                                <li>Find "Cookies and Site Data"</li>
                                <li>Adjust your settings</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold flex items-center gap-2 mb-3 text-[#C6A75E]">
                                <span className="w-7 h-7 bg-[#C6A75E]/20 rounded-full flex items-center justify-center text-[#C6A75E]">3</span>
                                Safari
                            </h3>
                            <ol className="list-decimal pl-5 text-sm space-y-1">
                                <li>Click "Safari" in menu bar</li>
                                <li>Select "Preferences"</li>
                                <li>Click "Privacy" tab</li>
                                <li>Manage cookie settings</li>
                            </ol>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold flex items-center gap-2 mb-3 text-[#C6A75E]">
                                <span className="w-7 h-7 bg-[#C6A75E]/20 rounded-full flex items-center justify-center text-[#C6A75E]">4</span>
                                Microsoft Edge
                            </h3>
                            <ol className="list-decimal pl-5 text-sm space-y-1">
                                <li>Click the three dots menu</li>
                                <li>Go to Settings</li>
                                <li>Click "Cookies and site permissions"</li>
                                <li>Manage and delete cookies</li>
                            </ol>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">4. Contact Us</h2>
                    <div className="bg-[#C6A75E]/10 p-8 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p><strong className="text-white">Email:</strong> tatitodevelopersandpromoters@gmail.com, support@tatitodevelopersandpromoters.com</p>
                                <p><strong className="text-white">Phone:</strong> +91 70937 04706</p>
                            </div>
                            <div>
                                <p><strong className="text-white">Address:</strong> 19-3-2/G11, Kanika Siddiah Colony, Tirupati, Andhra Pradesh - 517501</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        }
    />
);

export const FraudAlert = () => (
    <LegalPageTemplate
        title="Fraud Alert"
        icon={<ShieldAlert className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <div className="bg-red-500/20 p-6 rounded-lg text-center mb-6">
                    <p className="text-red-400 font-semibold text-xl">⚠️ URGENT: PROTECT YOURSELF FROM REAL ESTATE FRAUD</p>
                </div>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">Common Real Estate Frauds</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-red-500">
                            <h3 className="text-xl font-semibold text-red-400 mb-3">🏠 Fake Property Listings</h3>
                            <p className="mb-3">Fraudsters post fake properties with attractive prices to collect advance payments</p>
                            <p className="text-sm text-yellow-400 mb-2">⚠️ WARNING: Never pay without verifying the property physically</p>
                            <ul className="list-disc pl-5 text-sm">
                                <li>Properties priced significantly below market rate</li>
                                <li>Same property listed by multiple 'owners'</li>
                                <li>Refusal to show property in person</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-red-500">
                            <h3 className="text-xl font-semibold text-red-400 mb-3">💰 Advance Fee Fraud</h3>
                            <p className="mb-3">Request for advance payment for booking, token amount, or processing fee</p>
                            <p className="text-sm text-yellow-400 mb-2">⚠️ WARNING: Never pay any amount before verifying property ownership</p>
                            <ul className="list-disc pl-5 text-sm">
                                <li>Request for token amount via UPI/cash</li>
                                <li>Processing fee for loan assistance</li>
                                <li>Security deposit before site visit</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-red-500">
                            <h3 className="text-xl font-semibold text-red-400 mb-3">👤 Fake Agents/Impersonation</h3>
                            <p className="mb-3">Fraudsters posing as registered agents or property owners</p>
                            <p className="text-sm text-yellow-400 mb-2">⚠️ WARNING: Verify agent credentials and RERA registration</p>
                            <ul className="list-disc pl-5 text-sm">
                                <li>Fake ID cards and visiting cards</li>
                                <li>Impersonating reputed builders</li>
                                <li>Fake RERA registration numbers</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg border-l-4 border-red-500">
                            <h3 className="text-xl font-semibold text-red-400 mb-3">📄 Document Forgery</h3>
                            <p className="mb-3">Fake property documents and ownership papers</p>
                            <p className="text-sm text-yellow-400 mb-2">⚠️ WARNING: Verify all documents with relevant authorities</p>
                            <ul className="list-disc pl-5 text-sm">
                                <li>Fake sale deeds and title documents</li>
                                <li>Forged NOCs from authorities</li>
                                <li>Tampered property tax receipts</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">🚩 Red Flags to Watch Out For</h2>

                    <div className="bg-yellow-500/10 p-8 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                "Price is too good to be true",
                                "Owner is always out of town/country",
                                "Pressure to pay quickly",
                                "Only willing to communicate via email/text",
                                "Refuses to show original documents",
                                "Requests payment in cash or to personal account",
                                "Property details keep changing",
                                "Multiple owners with conflicting stories",
                                "No proper signage or office",
                                "Unwilling to provide RERA details"
                            ].map((flag, index) => (
                                <div key={index} className="flex items-start space-x-3">
                                    <span className="text-red-500 text-xl">🚩</span>
                                    <span>{flag}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">🛡️ Safety Tips</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { num: "01", title: "Verify Property Ownership", desc: "Check original documents with sub-registrar", icon: "🔍" },
                            { num: "02", title: "Physical Site Visit", desc: "Never finalize without visiting in person", icon: "👁️" },
                            { num: "03", title: "Check RERA Registration", desc: "Verify on official RERA website", icon: "✓" },
                            { num: "04", title: "Meet in Person", desc: "Meet at registered office, never public places", icon: "🤝" },
                            { num: "05", title: "Secure Payments Only", desc: "Use bank transfers with documentation", icon: "💳" },
                            { num: "06", title: "Verify Agent Credentials", desc: "Check registration and past deals", icon: "📋" }
                        ].map((tip, index) => (
                            <div key={index} className="bg-white/5 p-6 rounded-lg text-center">
                                <div className="text-4xl font-bold text-[#C6A75E]/30 mb-2">{tip.num}</div>
                                <div className="text-4xl mb-3">{tip.icon}</div>
                                <h3 className="font-semibold text-[#C6A75E] mb-2">{tip.title}</h3>
                                <p className="text-sm text-gray-400">{tip.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">📞 Report a Scam</h2>

                    <div className="bg-red-500/10 p-8 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold mb-4 text-[#C6A75E]">Contact Authorities</h3>
                                <p><strong className="text-white">National Cyber Crime Helpline:</strong> 1930</p>
                                <p><strong className="text-white">Cyber Crime Portal:</strong> www.cybercrime.gov.in</p>
                                <p><strong className="text-white">Our Fraud Reporting Email:</strong> support@tatitodevelopersandpromoters.com</p>
                            </div>

                            <div className="bg-black/30 p-6 rounded-lg">
                                <h3 className="font-semibold mb-3 text-[#C6A75E]">Information to Provide</h3>
                                <ul className="list-disc pl-5 text-sm space-y-1">
                                    <li>Property details and listing URL</li>
                                    <li>Name and contact of suspected fraudster</li>
                                    <li>Bank transaction details if money paid</li>
                                    <li>Communication records (calls, emails)</li>
                                    <li>Any documents received</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        }
    />
);

export const TermsConditions = () => (
    <LegalPageTemplate
        title="Terms & Conditions"
        icon={<FileText className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <div className="mb-6">
                    <p className="text-[#C6A75E] mb-2">Last Updated: January 2024 | Version 3.2</p>
                </div>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. Acceptance of Terms</h2>
                    <p>By accessing or using our real estate platform, you agree to be bound by these Terms and Conditions. If you do not agree to all terms, please do not use our services.</p>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">1.1 Eligibility</h3>
                            <p>You must be at least 18 years old and legally capable of entering into contracts to use our services. By using our platform, you represent that you meet these requirements.</p>
                        </div>

                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">1.2 Updates to Terms</h3>
                            <p>We may update these terms periodically. Continued use of the platform after changes constitutes acceptance of the modified terms.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Our Services</h2>
                    <p className="mb-4">Our platform provides an online marketplace connecting property buyers, sellers, renters, and real estate professionals.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">2.1 Property Listings</h3>
                            <p>We provide a platform for listing properties, but we are not a party to any transaction. We do not guarantee the accuracy of listings or the conduct of users.</p>
                        </div>

                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">2.2 User Accounts</h3>
                            <p>You may need to create an account to access certain features. You are responsible for maintaining account security and all activities under your account.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. User Obligations</h2>

                    <div className="space-y-4">
                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="text-xl font-medium text-[#C6A75E] mb-2">3.1 Accurate Information</h3>
                            <p>You agree to provide accurate, current, and complete information when using our services.</p>
                        </div>

                        <div className="bg-white/5 p-5 rounded-lg">
                            <h3 className="text-xl font-medium text-[#C6A75E] mb-2">3.2 Prohibited Conduct</h3>
                            <p>You agree not to:</p>
                            <ul className="list-disc pl-5 mt-2 grid grid-cols-1 md:grid-cols-2 gap-1">
                                <li>Post false or misleading property listings</li>
                                <li>Harass, threaten, or harm other users</li>
                                <li>Use the platform for illegal purposes</li>
                                <li>Attempt to gain unauthorized access to our systems</li>
                                <li>Copy or reproduce our content without permission</li>
                                <li>Engage in any fraudulent activity</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">4. Property Listings</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">4.1 Listing Requirements</h3>
                            <p className="mb-2">When listing a property, you confirm that:</p>
                            <ul className="list-disc pl-5">
                                <li>You have the legal right to list the property</li>
                                <li>All information provided is accurate and complete</li>
                                <li>You have the authority to share property images</li>
                                <li>The property complies with all applicable laws</li>
                                <li>You will promptly update the listing if status changes</li>
                            </ul>
                        </div>

                        <div className="bg-white/5 p-6 rounded-lg">
                            <h3 className="font-semibold text-[#C6A75E] mb-2">4.2 Listing Removal</h3>
                            <p>We reserve the right to remove any listing that violates our terms or policies, including but not limited to:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>False or misleading information</li>
                                <li>Duplicate or spam listings</li>
                                <li>Copyright or trademark violations</li>
                                <li>Multiple user complaints</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">5. Disclaimers and Limitation of Liability</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-yellow-500/10 p-6 rounded-lg">
                            <h3 className="font-semibold text-yellow-400 mb-2">5.1 No Warranty</h3>
                            <p>Our services are provided 'as is' without warranties of any kind. We do not guarantee that:</p>
                            <ul className="list-disc pl-5 mt-2">
                                <li>The platform will be uninterrupted or error-free</li>
                                <li>Listings are accurate, complete, or reliable</li>
                                <li>Users will act lawfully or appropriately</li>
                                <li>Property values or market conditions</li>
                            </ul>
                        </div>

                        <div className="bg-yellow-500/10 p-6 rounded-lg">
                            <h3 className="font-semibold text-yellow-400 mb-2">5.2 Limitation of Liability</h3>
                            <p>To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.</p>
                            <p className="mt-3"><strong>Maximum Liability:</strong> Our total liability to you shall not exceed the amount you paid to us in the past 12 months.</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">6. RERA Compliance</h2>
                    <div className="bg-[#C6A75E]/10 p-6 rounded-lg">
                        <p>Our platform complies with the Real Estate (Regulation and Development) Act, 2016. All registered projects on our platform display their RERA registration numbers. Users are advised to verify project details with the respective RERA authority before making any purchase decisions.</p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">7. Contact Information</h2>
                    <div className="bg-[#C6A75E]/10 p-8 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p><strong className="text-white">Email:</strong> support@tatitodevelopersandpromoters.com</p>
                                <p><strong className="text-white">Phone:</strong> +91 70937 04706</p>
                            </div>
                            <div>
                                <p><strong className="text-white">Address:</strong> 19-3-2/G11, Kanika Siddiah Colony, Tirupati, Andhra Pradesh - 517501</p>
                                <p><strong className="text-white">Hours:</strong> Monday to Friday, 9:00 AM to 6:00 PM IST</p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="mt-8 p-6 border border-[#C6A75E]/30 rounded-lg text-center">
                    <p className="text-sm">By using our platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.</p>
                </div>
            </div>
        }
    />
);

export const ThirdPartyTerms = () => (
    <LegalPageTemplate
        title="Third Party Terms & Conditions"
        icon={<Users className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. Introduction</h2>
                    <p>TATITO Developers and Promoters ("TATITO") uses various third-party services and products to enhance your experience. These services come with their own dedicated terms and conditions which apply directly to your interaction with them.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Payment Gateways</h2>
                    <p>Financial transactions are processed through authorized third-party payment gateways. By making a payment, you agree to comply with the respective security policies and transaction terms of these providers.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. Map Services</h2>
                    <p>Our property mapping features use Google Maps/Google Earth. Your use is subject to Google's Additional Terms of Service and Privacy Policy.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">4. Advertising & Analytics</h2>
                    <p>Interactions with third-party advertising partners and analytics providers are governed by their respective privacy charters and usage terms.</p>
                </section>
            </div>
        }
    />
);

export const Disclaimer = () => (
    <LegalPageTemplate
        title="Disclaimer"
        icon={<Info className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. General Information</h2>
                    <p>The information provided on this website is for general informational purposes only. While we strive for accuracy, TATITO makes no warranties of any kind regarding the completeness, reliability, or availability of project data.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Visual Representations</h2>
                    <p>All images, artistic renderings, and virtual tours are for illustrative purposes and intended to represent a creative perspective. Actual project outcomes may vary from these conceptual designs.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. Investment Risks</h2>
                    <p>Real estate investments involve inherent market risks. Prospective buyers are encouraged to conduct independent due diligence and consult legal/financial advisors before entering into any binding agreements.</p>
                </section>
            </div>
        }
    />
);

export const SummonsNotices = () => (
    <LegalPageTemplate
        title="Summons/Notices"
        icon={<Bell className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. Legal Communication</h2>
                    <p>All legal summons, notices, or judicial communications must be directed to our registered corporate office or through the authorized legal counsel of TATITO Developers and Promoters.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Process Service</h2>
                    <p>Valid service of process is only acknowledged when served according to the statutory requirements of the jurisdiction in which our headquarters is located.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. Electronic Notices</h2>
                    <p>Formal legal notices sent via email are not considered legally served unless explicitly agreed upon in a written contract signed by an authorized signatory of TATITO.</p>
                </section>
            </div>
        }
    />
);

export const Grievances = () => (
    <LegalPageTemplate
        title="Grievances"
        icon={<LifeBuoy className="w-10 h-10" />}
        content={
            <div className="space-y-8">
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">1. Redressal Mechanism</h2>
                    <p>We are committed to resolving your concerns promptly. If you have any grievances regarding our services, properties, or platform, please use the formal reporting channels listed below.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">2. Grievance Officer</h2>
                    <div className="p-6 bg-white/5 rounded-xl border border-white/10">
                        <p><strong>Officer Name:</strong> Grievance Redressal Department</p>
                        <p><strong>Email:</strong> support@tatitodevelopersandpromoters.com</p>
                        <p><strong>Office Hours:</strong> 10:00 AM - 6:00 PM (Mon-Fri)</p>
                    </div>
                </section>
                <section>
                    <h2 className="text-2xl font-serif text-[#C6A75E] mb-4">3. Resolution Timeline</h2>
                    <p>Acknowledged grievances will be processed within 48 hours, and we aim to provide a final resolution or status update within 15 business days.</p>
                </section>
            </div>
        }
    />
);
