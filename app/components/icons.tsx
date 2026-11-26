import type { ServiceArea, Value } from "@/lib/data";

type IconProps = { className?: string };

function base(props: IconProps) {
	return {
		className: props.className ?? "h-6 w-6",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.5,
		strokeLinecap: "round" as const,
		strokeLinejoin: "round" as const,
		viewBox: "0 0 24 24",
		"aria-hidden": true,
	};
}

export function PhoneIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
		</svg>
	);
}

export function MailIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<rect width="20" height="16" x="2" y="4" rx="2" />
			<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
		</svg>
	);
}

export function WhatsAppIcon(props: IconProps) {
	return (
		<svg
			className={props.className ?? "h-6 w-6"}
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden
		>
			<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.83 14.15c-.25.7-1.45 1.34-2 1.39-.54.05-1.04.25-3.5-.73-3.14-1.25-5.12-4.51-5.28-4.72-.15-.21-1.27-1.69-1.27-3.22 0-1.53.8-2.28 1.09-2.6.28-.31.62-.39.82-.39h.59c.19 0 .45-.03.7.54.25.57.86 1.96.94 2.1.08.14.13.31.03.5-.1.19-.15.31-.3.48-.15.17-.32.38-.45.5-.15.14-.31.29-.13.57.18.28.79 1.31 1.7 2.12 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.77.84 2.07.99.3.15.5.22.58.35.07.13.07.73-.18 1.43z" />
		</svg>
	);
}

export function MapPinIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
			<circle cx="12" cy="10" r="3" />
		</svg>
	);
}

export function HeadphonesIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M4 14v-2a8 8 0 0 1 16 0v2" />
			<rect x="2" y="13" width="4" height="7" rx="2" />
			<rect x="18" y="13" width="4" height="7" rx="2" />
			<path d="M4 20c0 1.5 1.2 2.5 2.7 2.5H9" />
			<rect x="8" y="20" width="4" height="3" rx="1.5" />
		</svg>
	);
}

export function ArrowIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M5 12h14" />
			<path d="m13 6 6 6-6 6" />
		</svg>
	);
}

export function DownloadIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M12 3v12" />
			<path d="m7 11 5 5 5-5" />
			<path d="M5 21h14" />
		</svg>
	);
}

export function SendIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<path d="M22 2 11 13" />
			<path d="M22 2 15 22l-4-9-9-4 20-7z" />
		</svg>
	);
}

export function CheckIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="9" />
			<path d="m8.5 12 2.5 2.5 4.5-5" />
		</svg>
	);
}

export function AlertIcon(props: IconProps) {
	return (
		<svg {...base(props)}>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 8v4" />
			<path d="M12 16h.01" />
		</svg>
	);
}

export function Spinner(props: IconProps) {
	return (
		<svg
			className={props.className ?? "h-6 w-6"}
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden
		>
			<circle
				className="opacity-25"
				cx="12"
				cy="12"
				r="9"
				stroke="currentColor"
				strokeWidth="3"
			/>
			<path
				className="opacity-75"
				d="M21 12a9 9 0 0 0-9-9"
				stroke="currentColor"
				strokeWidth="3"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export function serviceIcon(key: ServiceArea["icon"], props: IconProps) {
	switch (key) {
		case "camera":
			return (
				<svg {...base(props)}>
					<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
					<circle cx="12" cy="13" r="3" />
				</svg>
			);
		case "van":
			return (
				<svg {...base(props)}>
					<path d="M5 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
					<path d="M19 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
					<path d="M5 15h10V6H3" />
					<path d="M15 9h4l2 3v3h-2" />
				</svg>
			);
		case "leaf":
			return (
				<svg {...base(props)}>
					<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
					<path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
				</svg>
			);
		case "wrench":
			return (
				<svg {...base(props)}>
					<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
				</svg>
			);
		case "tag":
			return (
				<svg {...base(props)}>
					<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
					<circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
				</svg>
			);
		case "shield":
			return (
				<svg {...base(props)}>
					<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
					<path d="m9 12 2 2 4-4" />
				</svg>
			);
		case "grid":
			return (
				<svg {...base(props)}>
					<rect width="7" height="7" x="3" y="3" rx="1" />
					<rect width="7" height="7" x="14" y="3" rx="1" />
					<rect width="7" height="7" x="14" y="14" rx="1" />
					<rect width="7" height="7" x="3" y="14" rx="1" />
				</svg>
			);
		case "code":
			return (
				<svg {...base(props)}>
					<path d="m8 8-4 4 4 4" />
					<path d="m16 8 4 4-4 4" />
					<path d="m13 5-2 14" />
				</svg>
			);
	}
}

export function valueIcon(key: Value["icon"], props: IconProps) {
	switch (key) {
		case "star":
			return (
				<svg {...base(props)}>
					<path d="M12 2l2.9 6.26 6.86.63-5.2 4.52 1.55 6.73L12 16.86l-6.11 3.28 1.55-6.73-5.2-4.52 6.86-.63L12 2z" />
				</svg>
			);
		case "check":
			return (
				<svg {...base(props)}>
					<circle cx="12" cy="12" r="9" />
					<path d="m8.5 12 2.5 2.5 4.5-5" />
				</svg>
			);
		case "scales":
			return (
				<svg {...base(props)}>
					<path d="M12 3v18" />
					<path d="M6 7h12" />
					<path d="M6 7 3 13a3 3 0 0 0 6 0L6 7z" />
					<path d="m18 7-3 6a3 3 0 0 0 6 0l-3-6z" />
					<path d="M9 21h6" />
				</svg>
			);
		case "zap":
			return (
				<svg {...base(props)}>
					<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z" />
				</svg>
			);
		case "bulb":
			return (
				<svg {...base(props)}>
					<path d="M9 18h6" />
					<path d="M10 21h4" />
					<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" />
				</svg>
			);
		case "shield":
			return (
				<svg {...base(props)}>
					<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
					<path d="m9 12 2 2 4-4" />
				</svg>
			);
	}
}
