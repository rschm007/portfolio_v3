import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../../../icon";

const PHONE_QUERY = "(max-width: 599px)";
// ignore jitter, and keep the pill visible near the top of a page
const SCROLL_STEP_PX = 8;
const SHOW_NEAR_TOP_PX = 80;

/**
 * Persistent "Let's talk" floating action button. Renders on every page
 * except Contact (where it would be redundant). On phones it tucks away while
 * the visitor scrolls down so it never sits on top of the text they are reading.
 */
export const ContactFab = () => {
	const { pathname } = useLocation();
	const onContact = pathname === "/contact";
	// remembers which route the pill was tucked on, so a navigation resets it
	const [tuckedPath, setTuckedPath] = useState<string | null>(null);
	const tucked = tuckedPath === pathname;
	const fabRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const phone = window.matchMedia(PHONE_QUERY);
		const lastTop = new WeakMap<HTMLElement, number>();

		// pages scroll inside their own container (not the window); scroll
		// events don't bubble, so listen in the capture phase
		const onScroll = (event: Event) => {
			const el = event.target;
			if (!phone.matches || !(el instanceof HTMLElement)) return;
			// never hide a control the visitor has keyboard focus on
			if (fabRef.current?.contains(document.activeElement)) return;

			const top = el.scrollTop;
			const delta = top - (lastTop.get(el) ?? 0);
			if (Math.abs(delta) < SCROLL_STEP_PX) return;
			lastTop.set(el, top);
			setTuckedPath(delta > 0 && top > SHOW_NEAR_TOP_PX ? pathname : null);
		};

		document.addEventListener("scroll", onScroll, {
			capture: true,
			passive: true,
		});
		return () =>
			document.removeEventListener("scroll", onScroll, { capture: true });
	}, [pathname]);

	return (
		<AnimatePresence>
			{!onContact && (
				<motion.aside
					ref={fabRef}
					className="contact_fab"
					aria-label="Contact shortcut"
					initial={{ opacity: 0, y: 24 }}
					animate={{ opacity: tucked ? 0 : 1, y: tucked ? 24 : 0 }}
					exit={{ opacity: 0, y: 24 }}
					transition={{ duration: 0.25 }}
					style={{ pointerEvents: tucked ? "none" : "auto" }}>
					<Link
						to="/contact"
						aria-label="Get in touch with Robert"
						tabIndex={tucked ? -1 : undefined}>
						<Icon className="fa-solid fa-paper-plane" />
						<span>{"Let's talk"}</span>
					</Link>
				</motion.aside>
			)}
		</AnimatePresence>
	);
};
