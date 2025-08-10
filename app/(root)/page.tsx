import Header from "@/components/Header"
import VideoCard from "@/components/VideoCard"



const Page = () => {
  return (
    <main className="wrapper -page">
      <Header title="All videos" subHeader="Public Library"/>
      <h1 className="text-2xl font-karla">
        Welcome to SnapCast
      </h1>
      <VideoCard
      id="1"
      title="SnapChat Message - 30-June 2025"
      thumbnail="assets\samples\thumbnail (1).png"
      createdAt ="2025-05-01 06:25:54.437"
      userImg="/assets/images/jason.png"
      userName="jason"
      views={10}
      visibility="public"
      duration={156}
      />
    </main>
  )
}

export default Page