"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import React from "react";
import { TextGenerateEffect } from "@/components/ui/TextGenerateEffect";
import { companies, testimonials } from "@/data";

const Clients = () => {
	const t = useTranslations("testimonials");
	return (
		<section id="testimonials" className="py-20">
			<TextGenerateEffect
				className="text-center text-[40px] md:text-5xl lg:text-6xl"
				words={t("title")}
			/>

			<div className="flex flex-col items-center max-lg:mt-10">
				{testimonials.map((item) => (
					<div
						key={item.id}
						className="w-[90vw] max-w-2xl relative rounded-2xl border border-slate-800 p-8 md:p-12 mt-10"
						style={{
							background: "rgb(4,7,29)",
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
						}}
					>
						<blockquote>
							<div className="relative z-20 flex flex-row items-center mb-5">
								<div className="me-3">
									<Image
										width={50}
										height={50}
										src={item.img}
										alt={item.name}
									/>
								</div>
								<span className="flex flex-col gap-1">
									<span className="text-xl font-bold leading-[1.6] text-white">
										{t(`testimonial${item.id}.name`)}
									</span>
									<span className="text-sm leading-[1.6] text-white-200 font-normal">
										{t(`testimonial${item.id}.title`)}
									</span>
								</span>
							</div>
							<span className="relative z-20 text-sm md:text-lg leading-[1.6] text-white font-normal">
								{t(`testimonial${item.id}.quote`)}
							</span>
						</blockquote>
					</div>
				))}

				<h3 className="text-center text-xl md:text-2xl font-bold text-white mt-16 mb-2">
					{t("toolsTitle")}
				</h3>
				<div className="flex flex-wrap items-center justify-center gap-4 md:gap-16 max-lg:mt-10">
					{companies.map((company) => (
						<React.Fragment key={company.id}>
							<div className="flex md:max-w-60 max-w-32 gap-2">
								<Image
									width={100}
									height={100}
									src={company.img}
									alt={company.name}
									className="md:w-10 w-5"
								/>
								<Image
									height={100}
									src={company.nameImg}
									alt={company.name}
									width={company.id === 4 || company.id === 5 ? 100 : 150}
									className="md:w-24 w-20"
								/>
							</div>
						</React.Fragment>
					))}
				</div>
			</div>
		</section>
	);
};

export default Clients;
