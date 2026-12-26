import { Button } from "@heroui/react";
import { useState } from "react";

interface PostCardProps {
  name: string;
  body: string;
  image?: string;
  createdAt: string;
  onDelete: () => Promise<void>;
  onEdit: (newBody: string) => Promise<void>;
  onView: () => void;
  isDetails: boolean;
}
export default function PostCard({
  name,
  body,
  image,
  createdAt,
  onDelete,
  onEdit,
  onView,
  isDetails,
}: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editedBody, setEditedBody] = useState(body);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editedComment, setEditedComment] = useState("");
  async function handleSaveEdit() {
    if (!editedBody.trim() || isSaving) return;

    setIsSaving(true);

    try {
      await onEdit(editedBody.trim());

      setIsEditing(false);
    } catch {
      alert("Failed to update post");
    } finally {
      setIsSaving(false);
    }
  }
  async function handleDeletePost() {
    if (isDeleting) return;

    setIsDeleting(true);

    try {
      await onDelete();
    } finally {
      setIsDeleting(false);
    }
  }

  function addComment() {
    if (comment.trim() === "") return;

    setComments((prevComments) => [...prevComments, comment.trim()]);

    setComment("");
  }
  function deleteComment(index: number) {
    setComments((prev) => prev.filter((_, i) => i !== index));

    setEditingIndex(null);
  }
  function saveComment(index: number) {
    if (!editedComment.trim()) return;

    setComments((prev) =>
      prev.map((item, i) => (i === index ? editedComment.trim() : item)),
    );

    setEditingIndex(null);
  }
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="font-bold text-gray-800">{name}</h3>

          <p className="text-sm text-gray-400">{createdAt}</p>
        </div>
      </div>

      {isEditing ? (
        <div className="my-5">
          <textarea
            value={editedBody}
            onChange={(e) => setEditedBody(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3"
            rows={3}
          />

          <div className="flex gap-2 mt-3">
            <Button
              isDisabled={!editedBody.trim() || isSaving}
              onPress={handleSaveEdit}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>

            <Button
              variant="outline"
              isDisabled={isSaving}
              onPress={() => {
                setEditedBody(body);
                setIsEditing(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <p className="my-5 text-gray-700 whitespace-pre-wrap">{body}</p>
      )}
      {image && (
        <img
          src={image}
          alt="Post image"
          className="w-full max-h-[500px] object-contain rounded-xl mb-4"
          loading="lazy"
        />
      )}

      <div className="flex justify-around border-t border-gray-200 pt-3">
        <Button variant="ghost">Like</Button>
        <Button variant="ghost" onPress={() => setShowComments(!showComments)}>
          Comment ({comments.length})
        </Button>
        {!isDetails && (
          <Button variant="ghost" onPress={onView}>
            View Post
          </Button>
        )}
        <Button
          variant="outline"
          onPress={() => {
            setEditedBody(body);
            setIsEditing(true);
          }}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onPress={handleDeletePost}
          isDisabled={isDeleting || isSaving}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
        {(showComments || isDetails) && (
          <div className="mt-5">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-3"
              />

              <Button onPress={addComment} isDisabled={!comment.trim()}>
                Send
              </Button>
            </div>
            {comments.map((item, index) => (
              <div key={index} className="bg-gray-100 rounded-2xl p-4 mt-3">
                <h4 className="font-bold text-sm text-blue-600">Moaz Amer</h4>

                {editingIndex === index ? (
                  <div className="mt-2">
                    <input
                      value={editedComment}
                      onChange={(e) => setEditedComment(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl p-2"
                    />

                    <div className="flex gap-2 mt-2">
                      <Button size="sm" onPress={() => saveComment(index)}>
                        Save
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onPress={() => setEditingIndex(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-700 mt-1 break-words">{item}</p>

                    <div className="flex flex-wrap items-center justfiy-center gap-2 border-2 border-gray-200 pt-3">
                      <button
                        className="text-sm text-blue-600 cursor-pointer hover:underline"
                        onClick={() => {
                          setEditingIndex(index);
                          setEditedComment(item);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="text-sm text-red-500 cursor-pointer hover:underline"
                        onClick={() => deleteComment(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
