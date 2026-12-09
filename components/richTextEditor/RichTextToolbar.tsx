"use client";

import { Editor, useEditorState } from "@tiptap/react";
import {
  MdFormatListBulleted,
  MdOutlineStrikethroughS,
  MdFormatListNumbered,
} from "react-icons/md";
import { FaLink, FaItalic } from "react-icons/fa6";
import { HiBold } from "react-icons/hi2";
import { LuHeading2 } from "react-icons/lu";
import { BiSolidQuoteAltRight } from "react-icons/bi";
import clsx from "clsx";

interface RichTextToolbarProps {
  editor: Editor | null;
}

const RichTextToolbar = ({ editor }: RichTextToolbarProps) => {
  const {
    isBold,
    isItalic,
    isStrike,
    isLink,
    isHeading,
    isBlockquote,
    isBulletList,
    isOrderedList,
  } = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor?.isActive("bold"),
      isItalic: editor?.isActive("italic"),
      isStrike: editor?.isActive("strike"),
      isLink: editor?.isActive("link"),
      isHeading: editor?.isActive("heading", { level: 2 }),
      isBlockquote: editor?.isActive("blockquote"),
      isBulletList: editor?.isActive("bulletList"),
      isOrderedList: editor?.isActive("orderedList"),
    }),
  }) ?? {
    isBold: false,
    isItalic: false,
    isStrike: false,
    isLink: false,
    isHeading: false,
    isBlockquote: false,
    isBulletList: false,
    isOrderedList: false,
  };

  if (!editor) return null;

  const buttonClass = (active: boolean) =>
    `px-2 py-1 rounded font-bold text-lg text-gray-600
    ${active ? "bg-white" : "bg-gray-200"}
    hover:bg-gray-300`;

  const setLink = () => {
    const previouseUrl = editor.getAttributes("link").href as
      | string
      | undefined;
    const url = window.prompt("Enter the URL", previouseUrl);
    if (url === null) return;
    if (!url.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };


  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-gray-300 bg-gray-200 p-3">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={buttonClass(editor.isActive("bold"))}
      >
        <HiBold className={clsx("text-lg size-5")} />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={buttonClass(editor.isActive("italic"))}
      >
        <FaItalic />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={buttonClass(editor.isActive("strike"))}
      >
        <MdOutlineStrikethroughS className={clsx("size-5")} />
      </button>

      <button
        type="button"
        onClick={setLink}
        className={buttonClass(editor.isActive("link"))}
      >
        <FaLink className={"text-lg size-5"} />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={buttonClass(editor.isActive("heading", { level: 2 }))}
      >
        <LuHeading2 className={"text-lg size-5"} />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={buttonClass(editor.isActive("blockquote"))}
      >
        <BiSolidQuoteAltRight className={"text-lg size-5"} />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={buttonClass(editor.isActive("bulletList"))}
      >
        <MdFormatListBulleted className={"text-lg size-5"} />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={buttonClass(editor.isActive("orderedList"))}
      >
        <MdFormatListNumbered className={"text-lg size-5"} />
      </button>
    </div>
  );
};

export default RichTextToolbar;
