"use client";
import { motion, stagger, useAnimate } from "motion/react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
	words,
	className,
	filter = true,
	duration = 0.5,
}: {
	words: string;
	className?: string;
	filter?: boolean;
	duration?: number;
}) => {
	const [scope, animate] = useAnimate();
	const wordsArray = words.split(" ");
	useEffect(() => {
		animate(
			"span",
			{
				opacity: 1,
				filter: filter ? "blur(0px)" : "none",
			},
			{
				duration: duration ? duration : 1,
				delay: stagger(0.2),
			},
		);
	}, [animate, filter, duration]);

	const renderWords = () => {
		// Clé stable par occurrence du mot (le texte est statique, jamais réordonné)
		const occurrences = new Map<string, number>();
		const wordsWithKeys = wordsArray.map((word) => {
			const occurrence = occurrences.get(word) ?? 0;
			occurrences.set(word, occurrence + 1);
			return { word, key: `${word}-${occurrence}` };
		});
		return (
			<motion.div ref={scope}>
				{wordsWithKeys.map(({ word, key }, idx) => {
					return (
						<motion.span
							key={key}
							className={`${idx > 3 ? "text-rose-300" : "text-white"}  opacity-0`}
							style={{
								filter: filter ? "blur(10px)" : "none",
							}}
						>
							{word}{" "}
						</motion.span>
					);
				})}
			</motion.div>
		);
	};

	return (
		<div className={cn("font-bold", className)}>
			<div className="my-4">
				<div className=" dark:text-white text-black  leading-snug tracking-wide">
					{renderWords()}
				</div>
			</div>
		</div>
	);
};
