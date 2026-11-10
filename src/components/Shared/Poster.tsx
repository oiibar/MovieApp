import Image from "next/image";
import { tmdbImage } from "@/api/tmdbClient";

interface Props {
    path: string | null;
    alt: string;
    width: number;
    height: number;
    className?: string;
    priority?: boolean;
}

/** TMDB poster with a neutral placeholder when the poster is missing. */
const Poster: React.FC<Props> = ({ path, alt, width, height, className = "", priority }) => {
    const src = tmdbImage(path, "w500");

    if (!src) {
        return (
            <div
                style={{ width, height }}
                className={`flex items-center justify-center bg-[#1a1a1a] text-[#606060] text-sm text-center p-4 ${className}`}
            >
                No image
            </div>
        );
    }

    return (
        <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className={`object-cover ${className}`}
        />
    );
};

export default Poster;
