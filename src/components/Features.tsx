import FeatureCard from "./FeatureCard";
export default function features ()
{
    return(
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
            <FeatureCard title="Share Moments" description="Share your daily moments."/>
            <FeatureCard title="Connect Friends" description="Stay connected with friends."/>
            <FeatureCard title="Discover Stories" description="Explore new content ."/>

        </section>
    )
}