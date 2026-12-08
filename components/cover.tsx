import Image from "next/image"
import cover from "../public/images/bg.gif"

export default function Cover() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-20 sm:px-6">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-secondary sm:h-48 lg:h-60">
        <Image src={cover} alt="" fill priority unoptimized sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
      </div>
    </div>
  )
}
