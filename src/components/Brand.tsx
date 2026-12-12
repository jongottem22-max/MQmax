import Image from "next/image";

export function Brand({ descriptor }: { descriptor: string }) {
  return (
    <a className="brand" href="#overview">
      <Image src="/island.svg" width={70} height={58} unoptimized alt="" />
      <span className="brand-type">
        <span className="brand-name">Réunion</span>
        <span className="brand-description">{descriptor}</span>
      </span>
    </a>
  );
}
