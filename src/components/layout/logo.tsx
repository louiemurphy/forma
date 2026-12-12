import Image from "next/image";
import Link from "next/link";

export function Logo({ id = "forma-home" }: { id?: string }) {
  return (
    <Link href="/" className="brand-logo" aria-label="Forma home" id={id}>
      <Image
        src="/brand/forma-mark.svg"
        alt=""
        width={28}
        height={28}
        priority
      />
      <span>forma</span>
    </Link>
  );
}
