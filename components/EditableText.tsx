"use client";

import React, { useState, useEffect } from "react";
import { useSiteContent } from "./site-content-provider";

interface EditableTextProps {
  contentKey: string;
  defaultText: string;
  textarea?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export function EditableText({
  contentKey,
  defaultText,
  textarea = false,
  className = "",
  as = "span",
}: EditableTextProps) {
  const { content, pendingChanges, isEditMode, setPendingValue } = useSiteContent();
  const valueFromContext = pendingChanges[contentKey] !== undefined ? pendingChanges[contentKey] : (content[contentKey] ?? defaultText);

  // Local state for editing to prevent lags and sync on blur
  const [localVal, setLocalVal] = useState(valueFromContext);

  // Sync local value when context shifts
  useEffect(() => {
    setLocalVal(valueFromContext);
  }, [valueFromContext]);

  const handleSave = () => {
    if (localVal === valueFromContext) return; // Skip if no edits made
    setPendingValue(contentKey, localVal);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!textarea && e.key === "Enter") {
      e.currentTarget.dispatchEvent(new Event("blur"));
    }
  };

  if (isEditMode) {
    const inputClasses = `bg-transparent border border-dashed border-[#C9A84C]/50 rounded px-1.5 w-full text-inherit font-inherit focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C]/40 outline-none transition duration-150 py-0.5 ${className}`;

    if (textarea) {
      return (
        <textarea
          value={localVal}
          onChange={(e) => setLocalVal(e.target.value)}
          onBlur={handleSave}
          className={`${inputClasses} resize-y min-h-[80px]`}
          placeholder={defaultText}
        />
      );
    } else {
      return (
        <input
          type="text"
          value={localVal}
          onChange={(e) => setLocalVal(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className={inputClasses}
          placeholder={defaultText}
        />
      );
    }
  }

  // Read-only public rendering
  const Tag = as;
  return <Tag className={className}>{valueFromContext}</Tag>;
}
