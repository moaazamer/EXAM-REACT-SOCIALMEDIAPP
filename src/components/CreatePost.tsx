import { Button } from "@heroui/react";
import { useState } from "react";
interface CreatePostProps {
  onAddPost: (body: string) => void;
}
export default function CreatePost({ onAddPost }: CreatePostProps) {
  const [body, setBody] = useState("");

  function handleAddPost() {
    if (body.trim() === "") return;

    onAddPost(body.trim());
    setBody("");
  }
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">
      <h2 className="text-lg font-bold mb-4">Create Post</h2>

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What's on your mind?"
        className="w-full border border-gray-300 rounded-xl p-4 resize-none outline-none focus:border-blue-500"
        rows={4}
      />

      <div className="flex justify-end mt-4">
        <Button onPress={handleAddPost} isDisabled={!body.trim()}>
          Post
        </Button>
      </div>
    </div>
  );
}
