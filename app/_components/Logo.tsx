import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/images/logo.jpeg"
      alt="Yash3 Events & Exhibitions"
      width={240}
      height={160}
      loading="eager"
    />
  );
}
