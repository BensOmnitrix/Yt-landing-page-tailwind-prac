import { Card } from "./Card";
import { VIDEOS } from "./VIDEOS";

export const VideoCardGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 m-5">
      {VIDEOS.map(({ title, channel, views, time }) => {
        return (
          <Card title={title} channel={channel} views={views} time={time} />
        );
      })}
    </div>
  );
};
