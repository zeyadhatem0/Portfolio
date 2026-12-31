import type { Project } from "@/data/projects";
import VideoPlayer from "@/shared/components/projects/VideoPlayer";

interface Props {
  project: Project;
}

function getEmbedUrl(url: string) {
  const youtube = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/
  );

  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;

  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);

  if (drive) {
    return `https://drive.google.com/file/d/${drive[1]}/preview`;
  }

  const vimeo = url.match(/vimeo\.com\/(\d+)/);

  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return url;
}

export default function ProjectMedia({ project }: Props) {
  const { videoLink, title, poster } = project;

  if (!videoLink) return null;

  const isVideoFile =
    /\.(mp4|webm|ogg)(\?.*)?$|res\.cloudinary\.com\/.+\/video\/upload\//i.test(
      videoLink
    );

  return (
    <div className="pd-left min-w-0 lg:col-span-3">
      {isVideoFile ? (
        <VideoPlayer
          src={videoLink}
          title={`${title} video`}
          poster={poster}
        />
      ) : (
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
          <iframe
            src={getEmbedUrl(videoLink)}
            title={`${title} video`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      )}
    </div>
  );
}