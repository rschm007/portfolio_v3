import { motion } from "framer-motion";
import { ButtonProps } from "@types";
import { Icon } from "../../../icon";
import { ENTRANCE_OFFSET_Y, ENTRANCE_TRANSITION } from "../../../motion";

export const DownloadButton = ({
	className = "",
	id,
	href = "#",
	iconClassName = "",
	content,
	children,
	initialOpacity = 0,
	animateOpacity = 1,
	exitOpacity = 0,
	initialY = ENTRANCE_OFFSET_Y,
	animateY = 0,
	exitY = ENTRANCE_OFFSET_Y,
}: ButtonProps) => {
	const downloadFile = () => {
		window.open(href, "_blank");
	};

	return (
		<motion.button
			className={`download_button ${className}`}
			id={id}
			initial={{ opacity: initialOpacity, y: initialY }}
			animate={{ opacity: animateOpacity, y: animateY }}
			exit={{ opacity: exitOpacity, y: exitY }}
			transition={ENTRANCE_TRANSITION}
			onClick={downloadFile}
		>
			{iconClassName && <Icon className={iconClassName} />}

			<span className="btn_label">{content}</span>

			{children}
		</motion.button>
	);
};
