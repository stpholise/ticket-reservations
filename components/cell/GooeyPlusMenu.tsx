"use client";

import { useState } from "react";
import { FaPlus, FaCamera, FaPen, FaShareAlt } from "react-icons/fa";
import { FaC, FaCanadianMapleLeaf, FaCar } from "react-icons/fa6";

export default function GooeyPlusMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      id: 1,
      icon: <FaCamera size={16} />,
      label: "Camera",
      openTransform: "-translate-y-20 translate-x-0",
    },
    {
      id: 2,
      icon: <FaPen size={16} />,
      label: "Edit",
      openTransform: "-translate-y-14 translate-x-14",
    },
    {
      id: 3,
      icon: <FaShareAlt size={16} />,
      label: "Share",
      openTransform: "translate-y-0 translate-x-20",
    },
    {
      id: 4,
      icon: <FaCamera size={16} />,
      label: "Share",
      openTransform: "translate-y-15 translate-x-15",
    },
    {
      id: 5,
      icon: <FaCar size={16} />,
      label: "Share",
      openTransform: "translate-y-20 translate-x-0",
    },
  ];

  return (
    <div className="relative flex items-center justify-center p-24">
      {/* Gooey wrapper using Tailwind's arbitrary filter property */}
      <div className="relative h-14 w-14 [filter:url(#goo)]">
        {/* Action items */}
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            aria-label={action.label}
            onClick={() => setIsOpen(false)}
            className={`absolute inset-0 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:bg-blue-500 ${
              isOpen ? action.openTransform : "translate-x-0 translate-y-0"
            }`}
          >
            {action.icon}
          </button>
        ))}

        {/* Main Plus Trigger */}
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle actions"
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-300 hover:bg-blue-500"
        >
          <FaPlus
            size={18}
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-45" : "rotate-0"
            }`}
          />
        </button>
      </div>

      {/* Hidden SVG Filter Definition */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="goo">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="10"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  
                      0 1 0 0 0  
                      0 0 1 0 0  
                      0 0 0 19 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}