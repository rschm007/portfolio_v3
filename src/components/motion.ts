// Entrances are short ease-outs from a small offset: the content is readable
// almost immediately instead of waiting on a long default spring.
export const ENTRANCE_OFFSET_Y = -16;
export const ENTRANCE_TRANSITION = {
	duration: 0.3,
	ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};
