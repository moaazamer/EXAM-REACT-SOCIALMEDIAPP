interface FeatureCardProps{
    title: string;
    description : string;
}
export default function FeatureCard({
    title, description 
}: FeatureCardProps){
    return(
        <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold text-blue-600">
                {title}
            </h3>
            <p className="mt-3 text-gray-600">
                {description}

            </p>

        </div>
    );
}