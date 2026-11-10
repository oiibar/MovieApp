import Link from "next/link";

type ButtonVariant = "glowing" | "default";

const base =
  "inline-block border-2 rounded-full px-6 py-1 text-primary transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed";

const buttonVariants: Record<ButtonVariant, string> = {
  glowing: `${base} border-orange bg-orange hover:brightness-110`,
  default: `${base} border-primary enabled:hover:bg-primary enabled:hover:text-orange`,
};

interface ButtonProps {
  text?: string;
  variant?: ButtonVariant;
  onClick?: () => void;
  disabled?: boolean;
  /** Render as a link instead of a button. */
  href?: string;
  "aria-label"?: string;
}

const Button: React.FC<ButtonProps> = ({
  text = "Click",
  variant = "default",
  disabled = false,
  onClick,
  href,
  "aria-label": ariaLabel,
}) => {
  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className={
          variant === "default"
            ? `${buttonVariants.default} hover:bg-primary hover:text-orange`
            : buttonVariants[variant]
        }
      >
        {text}
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      className={buttonVariants[variant]}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;
