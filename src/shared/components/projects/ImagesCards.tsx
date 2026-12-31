import OrbitImages from "@/components/OrbitImages";
const images = [
  "https://picsum.photos/300/300?grayscale&random=1",
  "https://picsum.photos/300/300?grayscale&random=2",
  "https://picsum.photos/300/300?grayscale&random=3",
  "https://picsum.photos/300/300?grayscale&random=4",
  "https://picsum.photos/300/300?grayscale&random=5",
  "https://picsum.photos/300/300?grayscale&random=6",
];
export default function ImagesCards() {
  return (
    <div className="w-full ">
      <OrbitImages
        images={images}
        customPath={undefined}
        onItemClick={undefined}
        shape="ellipse"
        radiusX={340}
        radiusY={80}
        rotation={-8}
        duration={35}
        itemSize={90}
        depth={0.6}
        showPath
        pathColor="rgba(99, 102, 241, 0.35)"
        pathWidth={2}
        centerContent={
          <div className="text-center lg:block hidden">
            <p className="text-xl font-semibold opacity-60 bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Images from the app
            </p>
          </div>
        }
        radius={160}
        itemRadius={16}
        shadow={0.4}
        hoverScale={1.15}
        hoverSpeed={0.3}
        pathDash={6}
        direction="normal"
        easing="linear"
        fill
        alignToPath={false}
        draggable
        clickToFront
        paused={false}
        intro
      />
    </div>
  );
}
