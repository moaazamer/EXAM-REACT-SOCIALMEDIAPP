import { Button } from "@heroui/react";
import { useState, useRef, useEffect } from "react";
interface CreatePostProps {
  onAddPost: (body: string) => void;
}
export default function CreatePost({ onAddPost }: CreatePostProps) {
  const [body, setBody] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  function handleImagePreview() {
    const file = imageInput.current?.files?.[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setImagePreview(imageUrl);
  }
  function handleRemoveImage() {
    setImagePreview(null);
    if (imageInput.current) {
      imageInput.current.value = "";
    }
  }
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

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
      {imagePreview && (
        <div className="relative mt-4">
          <img
            src={imagePreview}
            alt="Post preview"
            className="w-full max-h-80 object-contain rounded-xl"
          />

          <button
            type="button"
            onClick={handleRemoveImage}
            aria-label="Remove image"
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        ref={imageInput}
        onChange={handleImagePreview}
        hidden
      />

      <Button
        type="button"
        variant="outline"
        className="mt-4"
        onPress={() => imageInput.current?.click()}
      >
        📷 Add Photo
      </Button>

      <div className="flex justify-end mt-4">
        <Button onPress={handleAddPost} isDisabled={!body.trim()}>
          Post
        </Button>
      </div>
    </div>
  );
}
