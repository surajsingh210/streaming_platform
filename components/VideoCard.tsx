import Link from "next/link"
import Image from "next/image"

const VideoCard = ({
    id,
    title,
    thumbnail,
    userImg,
    createdAt,
    views,
    visibility,
    duration
}: VideoCardProps) => {
  return (
    <Link href={`/video/${id}`} className="video-card">
        <Image src={"/assets/samples/thumbnail (1).png"}
        alt="thumbanil"
        width={290}
        height={160}
        className="thumbnail"/>

        <article>
            <div>
                <figure>
                    <Image src={userImg}
                    alt="avtar"
                    width={34}
                    height={34}
                    className="rounded-full aspect-square"/>
                </figure>
            </div>
        </article>
    </Link>
  )
}

export default VideoCard