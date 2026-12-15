"use client";

import React, {
	createContext,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { cn } from "@/lib/utils";

const isMobile = () => {
	const userAgent =
		typeof window.navigator === "undefined" ? "" : navigator.userAgent;
	return /iPhone|iPad|iPod|Android/i.test(userAgent);
};

const MouseEnterContext = createContext<
	[boolean, React.Dispatch<React.SetStateAction<boolean>>] | undefined
>(undefined);

export const CardContainer = ({
	children,
	className,
	containerClassName,
}: {
	children?: React.ReactNode;
	className?: string;
	containerClassName?: string;
}) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const [isMouseEntered, setIsMouseEntered] = useState(false);

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		if (!containerRef.current) return;
		if (!isMobile()) {
			const { left, top, width, height } =
				containerRef.current.getBoundingClientRect();
			const x = (e.clientX - left - width / 2) / 25;
			const y = (e.clientY - top - height / 2) / 25;
			containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
		}
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const handleMouseEnter = (_e: React.MouseEvent<HTMLDivElement>) => {
		if (!isMobile()) {
			setIsMouseEntered(true);
		}
		if (!containerRef.current) return;
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const handleMouseLeave = (_e: React.MouseEvent<HTMLDivElement>) => {
		if (!containerRef.current) return;
		if (!isMobile()) {
			setIsMouseEntered(false);
			containerRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
		}
	};
	return (
		<MouseEnterContext.Provider value={[isMouseEntered, setIsMouseEntered]}>
			<div
				className={cn(
					"py-20 flex items-center justify-center",
					containerClassName,
				)}
				style={{
					perspective: "1000px",
				}}
			>
				{/* biome-ignore lint/a11y/noStaticElementInteractions: effet 3D décoratif au survol (tilt), aucun contenu interactif — les enfants restent accessibles normalement */}
				<div
					ref={containerRef}
					onMouseEnter={handleMouseEnter}
					onMouseMove={handleMouseMove}
					onMouseLeave={handleMouseLeave}
					className={cn(
						"flex items-center justify-center relative transition-all duration-200 ease-linear",
						className,
					)}
					style={{
						transformStyle: "preserve-3d",
					}}
				>
					{children}
				</div>
			</div>
		</MouseEnterContext.Provider>
	);
};

export const CardBody = ({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) => {
	return (
		<div
			className={cn(
				"h-96 w-96 [transform-style:preserve-3d]  [&>*]:[transform-style:preserve-3d]",
				className,
			)}
		>
			{children}
		</div>
	);
};

export const CardItem = React.forwardRef<
	HTMLElement,
	{
		as?: React.ElementType;
		children: React.ReactNode;
		className?: string;
		translateX?: number | string;
		translateY?: number | string;
		translateZ?: number | string;
		rotateX?: number | string;
		rotateY?: number | string;
		rotateZ?: number | string;
	} & Omit<
		React.AnchorHTMLAttributes<HTMLAnchorElement>,
		"className" | "children"
	>
>(
	(
		{
			as: Tag = "div",
			children,
			className,
			translateX = 0,
			translateY = 0,
			translateZ = 0,
			rotateX = 0,
			rotateY = 0,
			rotateZ = 0,
			...rest
		},
		forwardedRef,
	) => {
		const internalRef = useRef<HTMLElement>(null);
		const [isMouseEntered] = useMouseEnter();

		// Combine internal ref with forwarded ref
		const ref = forwardedRef || internalRef;

		useEffect(() => {
			const handleAnimations = () => {
				const element = typeof ref === "function" ? null : ref?.current;
				if (!element) return;

				if (isMouseEntered) {
					element.style.transform = `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
				} else {
					element.style.transform = `translateX(0px) translateY(0px) translateZ(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)`;
				}
			};
			handleAnimations();
		}, [
			isMouseEntered,
			rotateX,
			rotateY,
			rotateZ,
			translateX,
			translateY,
			translateZ,
			ref,
		]);

		return (
			<Tag
				ref={ref}
				className={cn("w-fit transition duration-200 ease-linear", className)}
				{...rest}
			>
				{children}
			</Tag>
		);
	},
);

CardItem.displayName = "CardItem";

// Create a hook to use the context
export const useMouseEnter = () => {
	const context = useContext(MouseEnterContext);
	if (context === undefined) {
		throw new Error("useMouseEnter must be used within a MouseEnterProvider");
	}
	return context;
};
