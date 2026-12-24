export default function Footer(){
    const currentYear = new Date().getFullYear();
    return(
        <footer className="bg-gray-900 text-white py-6 text-center">
            <h2 className="text-2xl font-bold text-blue-400">
                Connectly
            </h2>
            <p className="mt-2 text-gray-400">&copy;
                {currentYear}{" "}
                Connectly. All rights reserved.

            </p>

        </footer>
    )

}