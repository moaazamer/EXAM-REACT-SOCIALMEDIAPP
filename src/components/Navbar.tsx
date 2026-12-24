import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
export default function Navbar()
{
    const navigate=useNavigate();
    return(
        <nav className="flex items-center justify-between px-8 py-4 shadow-sm">
            <h1 className="text-2xl font-bold text-blue-600">
                Connectly
            </h1>
            <div className="flex gap-3">
                <Button variant="outline" onPress={() => navigate("/login")}>Login</Button>
                <Button>Sign Up</Button>

            </div>

        </nav>
    )

}