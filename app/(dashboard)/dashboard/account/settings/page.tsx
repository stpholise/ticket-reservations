"use client";

import { useState } from "react";
import clsx from "clsx";

const notificationOptions = [
  {
    value: "daily",
    label: "Daily",
    description: "A summary of all orders from the day.",
  },
  {
    value: "weekly",
    label: "Weekly",
    description: "A summary of all orders from the week.",
  },
  {
    value: "never",
    label: "Never",
    description: "Turn off these notifications.",
  },
] as const;

type NotificationMethod = (typeof notificationOptions)[number]["value"];

const Page = () => {
  const [selectedMethod, setSelectedMethod] =
    useState<NotificationMethod>("never");

  return (
    <div className="flex flex-col gap-3 text-gray-600">
      <h2 className="text-xl font-semibold text-black">
        Email order notifications
      </h2>

      <p className="mb-4">Choose how often you want to receive order updates.</p>

      <div className="flex flex-col gap-4 text-gray-800">
        {notificationOptions.map((option) => {
          const isSelected = selectedMethod === option.value;

          return (
            <label
              key={option.value}
              htmlFor={option.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                id={option.value}
                name="notification"
                value={option.value}
                checked={isSelected}
                onChange={() => setSelectedMethod(option.value)}
                className="sr-only"
              />

              <span
                className={clsx(
                  "size-6 shrink-0 rounded-full flex items-center justify-center",
                  isSelected
                    ? "bg-primary"
                    : "bg-white border border-gray-300"
                )}
              >
                {isSelected && (
                  <span className="size-1.5 rounded-full bg-white" />
                )}
              </span>

              <span>
                <span className="font-medium">{option.label}:</span>{" "}
                {option.description}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default Page;