import { useState } from "react";
import "../App.css";

function MainContent() {
  const videos = [
    {
      id: "1zdpACfFQEA",
      title: "Video 1 Title",
      channel: "Channel 1",
      subscribers: "125k subscribers",
      views: "4.8k views",
      time: "1 year ago",
    },
    {
      id: "2LZ9YOOHfAg",
      title: "Video 2 Title",
      channel: "Channel 2",
      subscribers: "540k subscribers",
      views: "1.1M views",
      time: "2 years ago",
    },
    {
      id: "NtO8t-eT5nw",
      title: "Video 3 Title",
      channel: "Channel 3",
      subscribers: "200k subscribers",
      views: "300k views",
      time: "6 months ago",
    },
    {
      id: "b2roOhoBjcc",
      title: "Video 4 Title",
      channel: "Channel 4",
      subscribers: "150k subscribers",
      views: "250k views",
      time: "4 months ago",
    },
  ];

  const [currentVideo, setCurrentVideo] = useState(videos[0]);

  return (
    <div className="min-h-screen bg-gray-200 text-black">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 p-4">
        <div className="flex-1 min-w-0">
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-4">
            <h1 className="text-xl font-bold">{currentVideo.title}</h1>

            <div className="flex flex-wrap items-center justify-between mt-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-purple-600 rounded-full"></div>
                <div>
                  <p className="font-semibold">{currentVideo.channel}</p>
                  <p className="text-xs text-gray-700">
                    {currentVideo.subscribers}
                  </p>
                </div>
                <button className="bg-black text-white font-semibold py-2 px-4 rounded-full hover:bg-gray-800">
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button className="bg-gray-300 py-2 px-4 rounded-full hover:bg-gray-400">
                  Like
                </button>
                <button className="bg-gray-300 py-2 px-4 rounded-full hover:bg-gray-400">
                  Share
                </button>
                <button className="bg-gray-300 py-2 px-4 rounded-full hover:bg-gray-400">
                  Ask
                </button>
              </div>
            </div>

            <div className="bg-gray-300 p-3 mt-4 rounded-lg">
              <p className="text-sm">
                {currentVideo.views} • {currentVideo.time}
              </p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[360px] shrink-0 min-w-0">
          <h2 className="text-lg font-semibold mb-3">Related Videos</h2>
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => setCurrentVideo(video)}
              className="flex gap-3 mb-4 cursor-pointer hover:bg-gray-300 p-2 rounded-lg"
            >
              <img
                className="w-40 aspect-video rounded-lg object-cover shrink-0"
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
              />
              <div>
                <p className="text-sm font-semibold line-clamp-2">
                  {video.title}
                </p>
                <p className="text-xs text-gray-700">{video.channel}</p>
                <p className="text-xs text-gray-700">
                  {video.views} • {video.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainContent;
