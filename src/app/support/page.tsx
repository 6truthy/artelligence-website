export default function SupportPage() {
    return (
        <div className="container mx-auto max-w-4xl px-6 py-24">
            <h1 className="mb-8 text-4xl font-bold tracking-tighter">Support & FAQ</h1>

            <div className="grid gap-12 md:grid-cols-2">
                <div className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">Contact Us</h2>
                        <p className="text-white/80 mb-4">
                            Having trouble with Sleep Totem? We&apos;re here to help.
                        </p>
                        <a
                            href="mailto:support@artelligence.ltd"
                            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
                        >
                            Email Support
                        </a>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white">Account & Data</h2>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-6 space-y-4">
                            <h3 className="font-semibold text-lg text-accent">How do I delete my account?</h3>
                            <p className="text-sm text-white/70">
                                If you wish to remove all data associated with your usage of Sleep Totem, please email us at
                                <span className="text-white mx-1">support@artelligence.ltd</span>
                                with the subject line &quot;Account Deletion Request&quot;. We will process your request within 48 hours.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>

                    <div className="space-y-4">
                        <details className="group rounded-xl border border-white/10 bg-white/5 p-4 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white">
                                <h3 className="font-medium">How do I restore purchases?</h3>
                                <span className="shrink-0 rounded-full bg-white/10 p-1.5 text-white group-open:-rotate-180 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </span>
                            </summary>
                            <p className="mt-4 leading-relaxed text-white/70">
                                Go to the Settings menu within the Sleep Totem app and tap on &quot;Restore Purchases&quot;. Ensure you are logged in with the same Apple ID or Google Account used for the original purchase.
                            </p>
                        </details>

                        <details className="group rounded-xl border border-white/10 bg-white/5 p-4 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white">
                                <h3 className="font-medium">Is the app suitable for children?</h3>
                                <span className="shrink-0 rounded-full bg-white/10 p-1.5 text-white group-open:-rotate-180 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </span>
                            </summary>
                            <p className="mt-4 leading-relaxed text-white/70">
                                Yes, our stories are designed to be family-friendly. However, we recommend parental supervision for younger children as the stories are AI-generated.
                            </p>
                        </details>
                    </div>
                </div>
            </div>
        </div>
    );
}
