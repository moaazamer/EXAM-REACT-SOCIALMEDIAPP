import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] bg-blue-50 px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
        Connect with the people
        <br />
        <span className="text-blue-600">who matter most.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-gray-600">
        {" "}
        Share your moments, discover new stories, and stay connected with your
        friends.
      </p>
      <Button className="mt-8" size="lg" onPress={() => navigate("/register")}>
        Creat Account
      </Button>
    </section>
  );
}
