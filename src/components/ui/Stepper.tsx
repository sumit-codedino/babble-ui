"use client";

import React from "react";
import { StepperProps } from "@/components/types";

export function Stepper({
    steps,
    currentStep,
    onStepChange,
    className = "",
}: StepperProps) {
    return (
        <div
            className={`max-w-[800px] mx-auto rounded-[36px] border border-border p-6 md:p-8 bg-card-bg shadow-modern-lg ${className}`}
        >
            {/* Stepper */}
            <div className="flex items-center gap-4 md:gap-6 justify-center">
                {steps.map((step, i) => (
                    <div
                        key={step.id}
                        className="flex items-center gap-4 md:gap-5"
                    >
                        <button
                            className={
                                (i === currentStep
                                    ? "bg-foreground text-background shadow-modern-md"
                                    : "bg-surface text-foreground border border-border") +
                                " rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center font-bricolage text-[20px] md:text-[32px] font-bold cursor-pointer transition-all duration-200 hover:scale-105"
                            }
                            onClick={() => onStepChange(i)}
                            aria-current={i === currentStep}
                        >
                            {step.id}
                        </button>

                        {i < steps.length - 1 && (
                            <div
                                className={
                                    "h-2 rounded-[50px] w-[90px] md:w-[126px] transition-colors duration-200 " +
                                    (i < currentStep
                                        ? "bg-foreground"
                                        : "bg-border")
                                }
                            />
                        )}
                    </div>
                ))}
            </div>

            {/* Dynamic content */}
            <div className="mt-8 md:mt-10 text-center space-y-3">
                <h3 className="text-heading2 font-bricolage text-foreground font-bold">
                    {steps[currentStep].label}
                </h3>
                <p className="text-body2 font-sf-pro text-foreground max-w-[640px] mx-auto font-semibold">
                    {steps[currentStep].description}
                </p>
            </div>
        </div>
    );
}
