"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import RichTextToolbar from "./RichTextToolbar";
import { useEffect } from "react"; 

interface TiptapProps {
  value: string;
  onChange: (value: string) => void;
}

 


const Tiptap = ({ value, onChange }: TiptapProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false, autolink: true, linkOnPaste: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      BulletList.configure({
        HTMLAttributes: { class: "list-disc pl-4 list-item  list-inside  " },
      }),
      OrderedList.configure({
        HTMLAttributes: { class: "list-decimal pl-4  list-item list-inside " },
      }),
    ],

    content: value,
    immediatelyRender: false,

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor || editor.getHTML() === value) return;

    editor.commands.setContent(value || "");
  }, [editor, value]);

  if (!editor) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 bg-white">
      <RichTextToolbar editor={editor} />

      <EditorContent
        editor={editor}
        className="rich-text-editor md:min-h-60 p-4  h-40  *:outline-0"
      />
    </div>
  );
};

export default Tiptap;



