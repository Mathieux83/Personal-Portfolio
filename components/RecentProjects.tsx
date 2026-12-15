import Image from "next/image";
import { useTranslations } from "next-intl";
import { FaLocationArrow } from "react-icons/fa6";
import { projects } from "@/data";
// import BG from "@/public/bg.png";
import { CardBody, CardContainer, CardItem } from "./ui/3DCard";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const RecentProjects = () => {
	const t = useTranslations("projects");
	return (
		<div className="py-20" id="projects">
			{/* <h1 className='heading'> */}
			<TextGenerateEffect
				className="text-center text-[40px] md:text-5xl lg:text-6xl"
				words={t("title")}
			/>
			{/* A selection of <span className='text-rose-300 '>Recent Projects</span> */}
			{/* </h1> */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 mt-10 max-w-6xl md:mx-auto px-4">
				{projects.map(({ id, img, iconLists, link }) => (
					<div key={id}>
						<div className="h-full flex w-full ">
							<CardContainer className="inter-var h-full w-full" containerClassName="py-0 h-full w-full">
								<CardBody
									className="relative group/card hover:shadow-2xl hover:shadow-emerald-500/10 bg-[url('/bg.png')] bg-cover
								 border-white/10 w-full h-full rounded-xl p-6 border flex flex-col"
								>
									<CardItem
										translateZ="50"
										className="font-bold text-xl lg:text-2xl line-clamp-2 min-h-16"
									>
										<div>{t(`project${id}.title`)}</div>
									</CardItem>
									<CardItem
										// as='p'
										translateZ="60"
										className="text-base mt-2 lg:text-lg font-light line-clamp-3 min-h-21"
									>
										<div>{t(`project${id}.description`)}</div>
									</CardItem>
									<CardItem translateZ="100" className="w-full mt-4">
										<div className="relative w-full aspect-16/10 overflow-hidden rounded-xl">
											<Image
												src={img}
												fill
												className="object-fill group-hover/card:shadow-xl"
												alt="thumbnail"
											/>
										</div>
									</CardItem>
									<div className="flex justify-between items-center mt-auto pt-4">
										{/* <div className='flex justify-between items-center lg:mt-15 mt-5'> */}
										<CardItem
											translateZ={20}
											className="flex items-center justify-center "
										>
											{iconLists.map((icon, iconIndex) => (
												<div
													key={icon}
													className="border border-white/20 rounded-full bg-black/70 p-2 flex justify-center items-center lg:w-10 lg:h-10 h-8 w-8"
													style={{
														transform: `translateX(-${5 * iconIndex * 2}px)`,
													}}
												>
													<Image
														src={icon}
														alt="icon"
														width={50}
														height={50}
														className=""
													/>
												</div>
											))}
										</CardItem>

										<CardItem
											translateZ={20}
											as="a"
											href={link}
											target="__blank"
											className="lg:text-xl md:text-xs text-sm text-blue-100 flex items-center justify-center "
											// className=' lg:px-5 lg:py-3 lg:rounded-xl bg-white text-black text-xs font-bold w-fit text-center px-2 py-2 rounded-lg flex items-center justify-center'
										>
											{t("check")}
											<FaLocationArrow
												className="ms-2 inline "
												color="#dbeafe"
											/>
											{/* <FaLocationArrow className="ms-3 inline" color="#000"  /> */}
										</CardItem>
									</div>
								</CardBody>
							</CardContainer>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default RecentProjects;
