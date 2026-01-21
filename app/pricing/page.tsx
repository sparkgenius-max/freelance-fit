import { PricingTable } from '@clerk/nextjs'

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
                        Pricing Plans
                    </h1>
                    <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
                        Choose the plan that fits your needs. Simple pricing for powerful features.
                    </p>
                </div>
                <div className="flex justify-center">
                    <PricingTable />
                </div>
            </div>
        </div>
    )
}