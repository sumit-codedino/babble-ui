"use client";

import React, { useState } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  InputFieldProps,
  TextareaFieldProps,
  SelectFieldProps,
} from "@/components/types";
import {
  PasswordToggleIcon,
  EmailIcon,
  PasswordIcon,
  UserIcon,
  DocumentIcon,
} from "@/components/icons";

export function InputField({
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  onBlur,
  icon,
  showPasswordToggle = false,
  disabled = false,
  className = "",
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [inputType, setInputType] = useState(type);

  const togglePassword = () => {
    setShowPassword(!showPassword);
    setInputType(showPassword ? "password" : "text");
  };

  const PasswordToggleButton = () => (
    <button
      type="button"
      onClick={togglePassword}
      className="text-foreground cursor-pointer hover:text-primary-hover transition-colors"
    >
      <PasswordToggleIcon stroke="currentColor" />
    </button>
  );

  return (
    <div className={`relative ${className}`}>
      <div
        className={`flex items-center gap-2 px-3 py-3 border border-border rounded-2xl bg-card-bg ${
          disabled ? "opacity-60 cursor-not-allowed" : "hover:border-foreground focus-within:border-foreground focus-within:ring-2 focus-within:ring-foreground/20"
        } transition-all duration-200 shadow-modern-sm`}
      >
        {icon && icon}
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className="flex-1 bg-transparent outline-none font-sf-pro text-sm text-foreground placeholder:text-text-secondary disabled:cursor-not-allowed font-semibold"
        />
        {type === "password" && showPasswordToggle && !disabled && (
          <PasswordToggleButton />
        )}
      </div>
    </div>
  );
}

export function TextareaField({
  placeholder,
  value,
  onChange,
  rows = 6,
  className = "",
}: TextareaFieldProps) {
  return (
    <div
      className={`px-3 py-3 border border-border rounded-2xl bg-card-bg hover:border-foreground focus-within:border-foreground focus-within:ring-2 focus-within:ring-foreground/20 transition-all duration-200 shadow-modern-sm ${className}`}
    >
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        className="w-full bg-transparent outline-none font-sf-pro text-sm text-foreground placeholder:text-text-secondary resize-none font-semibold"
      />
    </div>
  );
}

export function SelectField({
  placeholder,
  value,
  onChange,
  options,
  icon,
  className = "",
  disabled = false,
}: SelectFieldProps & { disabled?: boolean }) {
  const isLoading = disabled && placeholder?.toLowerCase().includes("loading");
  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption ? selectedOption.label : "";

  const DropdownIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-300 ease-in-out group-data-[state=open]:rotate-180"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-foreground"
      />
    </svg>
  );

  const handleValueChange = (newValue: string) => {
    if (onChange) {
      // Create a synthetic event to match the expected onChange signature
      const syntheticEvent = {
        target: { value: newValue },
      } as React.ChangeEvent<HTMLSelectElement>;
      onChange(syntheticEvent);
    }
  };

  return (
    <SelectPrimitive.Root
      value={value}
      onValueChange={handleValueChange}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        className={`group flex items-center justify-between gap-2.5 px-3.5 py-3 border rounded-2xl bg-card-bg transition-all duration-200 w-full min-h-[48px] shadow-modern-sm ${
          disabled
            ? "opacity-60 cursor-not-allowed border-border"
            : "border-border hover:border-foreground hover:bg-surface hover:shadow-modern-md data-[state=open]:border-foreground data-[state=open]:shadow-modern-md data-[state=open]:bg-surface data-[state=open]:ring-1 data-[state=open]:ring-foreground/20"
        } ${className}`}
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          {icon && (
            <div
              className={`flex-shrink-0 flex items-center transition-colors duration-200 ${
                disabled
                  ? "opacity-50 text-text-secondary"
                  : "text-foreground group-data-[state=open]:text-foreground"
              }`}
            >
              {icon}
            </div>
          )}
          <SelectPrimitive.Value
            placeholder={placeholder}
            className={`flex-1 text-left font-sf-pro text-sm min-w-0 font-semibold ${
              displayValue ? "text-foreground" : "text-text-secondary"
            }`}
          />
        </div>
        <SelectPrimitive.Icon className="flex-shrink-0 flex items-center justify-center text-foreground">
          {isLoading ? (
            <svg
              className="animate-spin h-4 w-4 text-foreground"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : (
            <DropdownIcon />
          )}
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-2xl border border-border bg-card-bg shadow-modern-lg"
          position="popper"
          sideOffset={8}
        >
          <SelectPrimitive.Viewport className="p-2">
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                className="relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2.5 text-sm font-sf-pro text-foreground outline-none transition-colors hover:bg-surface focus:bg-surface data-[highlighted]:bg-surface data-[state=checked]:bg-surface data-[state=checked]:text-foreground font-semibold"
              >
                <SelectPrimitive.ItemText>
                  {option.label}
                </SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator className="absolute right-3 flex items-center text-foreground">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.3333 4L6 11.3333L2.66667 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

// Common icons for form fields
export const FormIcons = {
  Email: () => <EmailIcon />,
  Password: () => <PasswordIcon />,
  User: () => <UserIcon />,
  Document: () => <DocumentIcon />,
};
