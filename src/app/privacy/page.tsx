export default function PrivacyPolicy() {
    return (
        <div className="container mx-auto max-w-4xl px-6 py-24">
            <h1 className="mb-8 text-4xl font-bold tracking-tighter">Privacy Policy</h1>
            <div className="prose prose-invert prose-lg max-w-none text-white/80">
                <p className="lead text-xl text-white">
                    Effective Date: December 26, 2025
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">1. Introduction</h2>
                <p>
                    Welcome to Artelligence Limited (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;).
                    We are committed to protecting your privacy. This Privacy Policy explains how our application,
                    <strong>Sleep Totem</strong>, collects, uses, and safeguards your information.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">2. Data Collection</h2>
                <p>
                    We operate with a privacy-first philosophy.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                    <li><strong>Personal Information:</strong> We do not collect names, emails, or phone numbers unless you explicitly contact support.</li>
                    <li><strong>Usage Data:</strong> We may collect anonymous analytical data to improve app performance (e.g., crash reports).</li>
                    <li><strong>Generated Content:</strong> Stories and sounds generated within the app are processed securely.</li>
                </ul>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">3. Data Usage</h2>
                <p>
                    Any data collected is used solely for:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                    <li>Providing and maintaining the Service.</li>
                    <li>Detecting, preventing, and addressing technical issues.</li>
                    <li>Improving user experience.</li>
                </ul>
                <p className="mt-4 font-semibold text-accent">
                    We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">4. Third-Party Services</h2>
                <p>
                    We may employ third-party companies (such as Apple App Store and Google Play Services) to facilitate our Service.
                    These third parties have access to your data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">5. Children&apos;s Privacy</h2>
                <p>
                    Our Service generates bedtime stories but is intended to be used by parents or under parental supervision.
                    We do not knowingly collect personally identifiable information from anyone under the age of 13.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4 text-white">6. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at:
                    <br />
                    <a href="mailto:support@artelligence.ltd" className="text-accent hover:underline">support@artelligence.ltd</a>
                </p>
            </div>
        </div>
    );
}
