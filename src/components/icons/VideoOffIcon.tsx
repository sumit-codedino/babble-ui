import React from "react";

interface VideoOffIconProps {
    stroke?: string;
    className?: string;
}

export const VideoOffIcon: React.FC<VideoOffIconProps> = ({
    stroke = "#141414",
    className,
}) => {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M3 3L21 21"
                stroke={stroke}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M15 11.0001V10.0001L19.553 7.72412C19.8629 7.56926 20.2309 7.58583 20.5256 7.76792C20.8203 7.95002 20.9998 8.27168 21 8.61812V15.3821C21.0001 15.8092 20.7289 16.1893 20.325 16.3281"
                stroke={stroke}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M10 5.125C9.51675 5.125 9.125 5.51675 9.125 6C9.125 6.48325 9.51675 6.875 10 6.875V6V5.125ZM14.125 11C14.125 11.4832 14.5168 11.875 15 11.875C15.4832 11.875 15.875 11.4832 15.875 11H15H14.125ZM15.875 15C15.875 14.5168 15.4832 14.125 15 14.125C14.5168 14.125 14.125 14.5168 14.125 15H15H15.875ZM6 6.875C6.48325 6.875 6.875 6.48325 6.875 6C6.875 5.51675 6.48325 5.125 6 5.125V6V6.875ZM10 6V6.875H13V6V5.125H10V6ZM13 6V6.875C13.6213 6.875 14.125 7.37868 14.125 8H15H15.875C15.875 6.41218 14.5878 5.125 13 5.125V6ZM15 8H14.125V11H15H15.875V8H15ZM15 15H14.125V16H15H15.875V15H15ZM15 16H14.125C14.125 16.6213 13.6213 17.125 13 17.125V18V18.875C14.5878 18.875 15.875 17.5878 15.875 16H15ZM13 18V17.125H5V18V18.875H13V18ZM5 18V17.125C4.37868 17.125 3.875 16.6213 3.875 16H3H2.125C2.125 17.5878 3.41218 18.875 5 18.875V18ZM3 16H3.875V8H3H2.125V16H3ZM3 8H3.875C3.875 7.37868 4.37868 6.875 5 6.875V6V5.125C3.41218 5.125 2.125 6.41218 2.125 8H3ZM5 6V6.875H6V6V5.125H5V6Z"
                fill={stroke}
            />
        </svg>
    );
};

export default VideoOffIcon;

